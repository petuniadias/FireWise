import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { env } from "../config/env.js";
import { logger } from "../middlewares/requestContext.js";

const router = Router();

function serviceProxy(target, pathRewrite) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    proxyTimeout: env.proxyTimeoutMs,
    ...(pathRewrite ? { pathRewrite } : {}),
    on: {
      error(err, req, res) {
        logger.error(
          { requestId: req.requestId, target, err: err.message },
          "Upstream proxy error"
        );
        if (!res.headersSent) {
          res.status(502).json({
            error: "Upstream service unavailable",
            requestId: req.requestId,
          });
        }
      },
    },
  });
}

const routeMappings = [
  { path: "/api/auth", target: env.services.auth },
  { path: "/api/catalog", target: env.services.catalog, rewrite: { "^/api/catalog": "" } },
  { path: "/api/game", target: env.services.game, rewrite: { "^/api/game": "" } },
  { path: "/api/progress", target: env.services.progress, rewrite: { "^/api/progress": "" } },
  { path: "/api/content", target: env.services.content, rewrite: { "^/api/content": "/api" } },
];

for (const { path, target, rewrite } of routeMappings) {
  if (target) {
    router.use(path, serviceProxy(target, rewrite));
  }
}

export default router;