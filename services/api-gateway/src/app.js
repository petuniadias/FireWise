import express from "express";
import { requestContext } from "./middlewares/requestContext.js";
import proxyRoutes from "./routes/proxy.routes.js";

const app = express();

app.use(requestContext);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "api-gateway" });
});

app.use(proxyRoutes);

export default app;