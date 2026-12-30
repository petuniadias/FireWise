import express from "express";
import cors from "cors";
import { requestContext } from "./middlewares/requestContext.js";
import proxyRoutes from "./routes/proxy.routes.js";

const app = express();

app.use(requestContext);
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "api-gateway" });
});

app.use(proxyRoutes);

export default app;