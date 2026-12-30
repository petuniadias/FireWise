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
    ...(pathRewrite
      ? {
          pathRewrite:
            typeof pathRewrite === "function"
              ? (path, req) => pathRewrite(path, req)
              : pathRewrite,
        }
      : {}),
    on: {
      error(err, req, res) {
        logger.error(
          { requestId: req.requestId, target, err: err.message },
          "Upstream proxy error"
        );
        if (!res.headersSent) {
          res.status(502).json({
            error: "Upstream service unavailable",
            message: "Upstream service unavailable",
            requestId: req.requestId,
          });
        }
      },
    },
  });
}

const routeMappings = [
  {
    path: "/api/auth",
    target: env.services.auth,
    rewrite: (path) => (path.startsWith("/api/") ? path : `/api/auth${path.startsWith("/") ? "" : "/"}${path}`),
  },
  {
    path: "/api/catalog",
    target: env.services.catalog,
    rewrite: (path) => (path.startsWith("/api/") ? path : `/api${path.startsWith("/") ? "" : "/"}${path}`),
  },
  {
    path: "/api/game",
    target: env.services.game,
    rewrite: (path) => (path.startsWith("/api/") ? path : `/api${path.startsWith("/") ? "" : "/"}${path}`),
  },
  {
    path: "/api/progress",
    target: env.services.progress,
    rewrite: (path) => (path.startsWith("/api/") ? path : `/api${path.startsWith("/") ? "" : "/"}${path}`),
  },
  {
    path: "/api/content",
    target: env.services.content,
    rewrite: (path) => (path.startsWith("/api/") ? path : `/api${path.startsWith("/") ? "" : "/"}${path}`),
  },
];

for (const { path, target, rewrite } of routeMappings) {
  if (target) {
    router.use(path, serviceProxy(target, rewrite));
  }
}

export default router;