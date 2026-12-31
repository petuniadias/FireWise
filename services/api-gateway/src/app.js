import express from "express";
import { requestContext } from "./middlewares/requestContext.js";
import proxyRoutes from "./routes/proxy.routes.js";

const app = express();

const allowedOrigins = (
  process.env.CORS_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173"
)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET,POST,PUT,PATCH,DELETE,OPTIONS"
    );
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization"
    );
  }

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  next();
});

app.use(requestContext);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "api-gateway" });
});

// Índice da API: ponto de partida para a demonstração.
app.get("/", (_req, res) => {
  res.status(200).json({
    service: "api-gateway",
    docs: ["auth", "catalog", "game", "progress", "content"].map((name) => `/api/${name}/api-docs/`),
    graphql: "/api/catalog/graphql",
  });
});

app.use(proxyRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found.", requestId: req.requestId });
});

export default app;