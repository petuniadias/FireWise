import express from 'express';
import routes from './routes/index.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

app.use('/api', routes);

export default app;