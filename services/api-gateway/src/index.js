import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./middlewares/requestContext.js";

const server = app.listen(env.port, () => {
  logger.info({ port: env.port }, "API Gateway started");
});

function shutdown(signal) {
  logger.info({ signal }, "Shutting down API Gateway");
  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));