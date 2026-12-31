import { fileURLToPath } from "node:url";
import Sequelize from "sequelize";
import app from "./app.js";
import { sequelize } from "./database/models/index.js";
import { logger } from "./middlewares/logger.js";
import { migrate } from "../../../shared/database/migrate.js";
import { startServer } from "../../../shared/server/index.js";

await migrate({
  Sequelize,
  url: process.env.DATABASE_URL,
  dir: fileURLToPath(new URL("./database", import.meta.url)),
  logger,
});

startServer({
  app,
  port: Number(process.env.PORT || 3002),
  logger,
  onShutdown: () => sequelize.close(),
});
