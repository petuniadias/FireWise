import express from 'express';
import { createYoga } from 'graphql-yoga';
import { schema } from './graphql/schema.js';
import routes from './routes/index.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

const yoga = createYoga({
  schema,
  graphqlEndpoint: '/graphql',
});

app.use(yoga.graphqlEndpoint, yoga);
app.use('/api', routes);

export default app;