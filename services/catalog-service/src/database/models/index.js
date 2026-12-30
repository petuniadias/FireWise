import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { createRequire } from "module";
import Sequelize from "sequelize";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";

const configModule = await import(
  pathToFileURL(path.join(__dirname, "..", "config", "config.js")).href
);
const configMap = configModule.default || {};
const cfg = configMap[env] || configMap.development || {};

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: cfg.dialect || "postgres",
      logging: false,
    })
  : new Sequelize(
      process.env.POSTGRES_DB || cfg.database,
      process.env.POSTGRES_USER || cfg.username,
      process.env.POSTGRES_PASSWORD || cfg.password,
      {
        host: process.env.DB_HOST || cfg.host || "localhost",
        port: Number(process.env.DB_PORT || cfg.port || 5432),
        dialect: cfg.dialect || "postgres",
        logging: false,
      }
    );

const db = {};

for (const file of fs.readdirSync(__dirname)) {
  if (
    file.startsWith(".") ||
    file === basename ||
    !file.endsWith(".js") ||
    file.endsWith(".test.js")
  ) {
    continue;
  }

  const mod = await import(pathToFileURL(path.join(__dirname, file)).href);
  const defineModel = mod?.default ?? mod;
  if (typeof defineModel !== "function") {
    continue;
  }

  const model = defineModel(sequelize, Sequelize.DataTypes);
  if (model?.name) {
    db[model.name] = model;
  }
}

for (const model of Object.values(db)) {
  if (typeof model.associate === "function") {
    model.associate(db);
  }
}

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export const Item = db.Item;
export { sequelize, Sequelize };
export default db;