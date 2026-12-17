export const env = {
  port: Number(process.env.PORT || 3000),
  logLevel: process.env.LOG_LEVEL || "info",
  proxyTimeoutMs: Number(process.env.PROXY_TIMEOUT_MS || 5000),
  services: {
    auth: process.env.AUTH_SERVICE_URL,
    catalog: process.env.CATALOG_SERVICE_URL,
    game: process.env.GAME_SERVICE_URL,
    progress: process.env.PROGRESS_SERVICE_URL,
    content: process.env.CONTENT_SERVICE_URL,
  },
};