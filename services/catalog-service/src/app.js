import express from 'express';
import { yoga } from './graphql/server.js';
import routes from './routes/index.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger.js';
import { requestLogger } from "./middlewares/logger.js";
import { errorHandler, notFound } from "./middlewares/errors.js";

const app = express();

app.use(requestLogger);
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

app.use(['/api-docs', '/api/api-docs'], swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/openapi.json', (_req, res) => res.json(swaggerSpec));

app.use(yoga.graphqlEndpoint, yoga);
app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
