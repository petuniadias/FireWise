import app from './app.js';
import { connectMongo, mongoose } from './database/connect.js';
import { seed } from './database/seed.js';
import { logger } from './middlewares/logger.js';
import { startServer } from '../../../shared/server/index.js';

await connectMongo(logger);
await seed(logger);

startServer({
  app,
  port: Number(process.env.PORT || 3005),
  logger,
  onShutdown: () => mongoose.disconnect(),
});
