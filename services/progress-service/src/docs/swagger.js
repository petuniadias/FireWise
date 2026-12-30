import { createRequire } from "node:module";
import { createSwaggerSpec } from "../../../../shared/serializers/index.js";
import { schemas } from "../serializers/index.js";

const require = createRequire(import.meta.url);

export const swaggerSpec = createSwaggerSpec({
  document: require("./openapi.json"),
  schemas,
  serverUrl: process.env.PUBLIC_URL || "http://localhost:3000/api/progress",
});
