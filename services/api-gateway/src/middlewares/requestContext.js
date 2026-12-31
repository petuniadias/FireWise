import crypto from "node:crypto";
import pino from "pino";
import { env } from "../config/env.js";

export const logger = pino({
  level: env.logLevel,
  base: { service: "api-gateway" },
  redact: {
    paths: ["req.headers.authorization", "req.headers.cookie"],
    remove: true,
  },
});

export function requestContext(req, res, next) {
  const requestId = req.headers["x-request-id"] || crypto.randomUUID();
  req.requestId = requestId;
  req.headers["x-request-id"] = requestId;
  res.setHeader("x-request-id", requestId);

  // Os healthchecks correm a cada 10 s em cada réplica e encheriam os logs.
  if (req.path === "/health") return next();

  const start = Date.now();
  res.on("finish", () => {
    const payload = {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - start,
    };

    if (res.statusCode >= 500) logger.error(payload, "Request failed");
    else if (res.statusCode >= 400) logger.warn(payload, "Client error");
    else logger.info(payload, "Request completed");
  });

  next();
}