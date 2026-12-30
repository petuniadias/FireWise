import pino from "pino";

export const logger = pino({ base: { service: "progress-service" } });

export function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const data = {
      requestId: req.headers["x-request-id"],
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - start,
    };
    const level = res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info";
    logger[level](data, "request");
  });
  next();
}
