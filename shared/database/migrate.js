import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { retry } from "./retry.js";

const LOCK_ID = 727001;

async function ensureDatabase(Sequelize, url) {
  const target = new URL(url);
  const name = decodeURIComponent(target.pathname.slice(1));
  target.pathname = "/postgres";

  const admin = new Sequelize(target.href, { dialect: "postgres", logging: false });
  try {
    const [rows] = await admin.query("SELECT 1 FROM pg_database WHERE datname = $name", { bind: { name } });
    if (rows.length === 0) {
      await admin.query(`CREATE DATABASE "${name.replaceAll('"', '""')}"`);
    }
  } catch (error) {
    // Outra réplica criou a base de dados ao mesmo tempo.
    if (!["42P04", "23505"].includes(error.original?.code)) throw error;
  } finally {
    await admin.close();
  }
}

async function runPending({ sequelize, Sequelize, dir, table, logger }) {
  if (!fs.existsSync(dir)) return;

  await sequelize.query(`CREATE TABLE IF NOT EXISTS "${table}" (name VARCHAR(255) PRIMARY KEY)`);
  const [rows] = await sequelize.query(`SELECT name FROM "${table}"`);
  const done = new Set(rows.map((row) => row.name));

  const files = fs.readdirSync(dir).filter((file) => file.endsWith(".js")).sort();
  for (const file of files) {
    if (done.has(file)) continue;
    const { default: step } = await import(pathToFileURL(path.join(dir, file)).href);
    await step.up(sequelize.getQueryInterface(), Sequelize);
    await sequelize.query(`INSERT INTO "${table}" (name) VALUES ($file)`, { bind: { file } });
    logger.info({ file }, "Database step applied");
  }
}

/**
 * Cria a base de dados se faltar e aplica as migrações e os seeds pendentes.
 *
 * Todas as réplicas chamam esta função ao arrancar. A pool tem uma única ligação, para
 * que tudo corra na mesma transação: o advisory lock deixa passar uma réplica de cada
 * vez e uma falha a meio não deixa alterações parciais.
 *
 * As tabelas de controlo são as do sequelize-cli (SequelizeMeta e SequelizeData).
 */
export async function migrate({ Sequelize, url, dir, logger, seed = process.env.SEED_DATA !== "false" }) {
  if (!url) throw new Error("DATABASE_URL is not defined");

  await retry(() => ensureDatabase(Sequelize, url), { logger });

  const sequelize = new Sequelize(url, {
    dialect: "postgres",
    logging: false,
    pool: { min: 1, max: 1, idle: 600000 },
  });

  try {
    await sequelize.query("BEGIN");
    await sequelize.query(`SELECT pg_advisory_xact_lock(${LOCK_ID})`);
    const common = { sequelize, Sequelize, logger };
    await runPending({ ...common, dir: path.join(dir, "migrations"), table: "SequelizeMeta" });
    if (seed) {
      await runPending({ ...common, dir: path.join(dir, "seeders"), table: "SequelizeData" });
    }
    await sequelize.query("COMMIT");
  } catch (error) {
    await sequelize.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    await sequelize.close();
  }
}
