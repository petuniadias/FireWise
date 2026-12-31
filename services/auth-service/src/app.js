import { createRequire } from 'node:module';
import express from 'express';
import routes from './routes/index.js';
import swaggerUi from 'swagger-ui-express';
import { requestLogger } from "./middlewares/logger.js";

const require = createRequire(import.meta.url);
const swaggerSpec = require('./docs/openapi.json');

const app = express();

app.use(requestLogger);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

app.use(['/api-docs', '/api/api-docs', '/api/auth/api-docs'], swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/openapi.json', (_req, res) => res.json(swaggerSpec));

app.use('/api', routes);

export default app;