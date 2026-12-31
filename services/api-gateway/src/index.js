import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./middlewares/requestContext.js";
import { startServer } from "../../../shared/server/index.js";

startServer({ app, port: env.port, logger });
