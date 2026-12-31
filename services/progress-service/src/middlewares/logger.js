import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  base: { service: "progress-service" },
});

export function requestLogger(req, res, next) {
  // Os healthchecks correm a cada 10 s em cada réplica e encheriam os logs.
  if (req.path === "/health") return next();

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
