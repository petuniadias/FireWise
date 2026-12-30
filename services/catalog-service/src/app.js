import express from 'express';
import { createYoga } from 'graphql-yoga';
import { schema } from './graphql/schema.js';
import routes from './routes/index.js';
import swaggerUi from 'swagger-ui-express';
import { createSwaggerSpec } from './docs/swagger.js';
import { requestLogger } from "./middlewares/logger.js";

const app = express();

app.use(express.json());
app.use(requestLogger);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

const swaggerSpec = createSwaggerSpec({
  title: 'Catalog Service API',
  description: 'Documentação OpenAPI do catalog-service',
  serverUrl: process.env.PUBLIC_URL || 'http://localhost:3000/api/catalog',
});

app.use(['/api-docs', '/api/api-docs', '/api/auth/api-docs'], swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/openapi.json', (_req, res) => res.json(swaggerSpec));

const yoga = createYoga({
  schema,
  graphqlEndpoint: '/api/graphql',
});

app.use(yoga.graphqlEndpoint, yoga);
app.use('/api', routes);

export default app;