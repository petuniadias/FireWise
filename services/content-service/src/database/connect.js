import mongoose from 'mongoose';
import { retry } from '../../../../shared/database/retry.js';

export async function connectMongo(logger) {
  const uri = process.env.MONGO_URL;
  if (!uri) throw new Error('MONGO_URL is not defined');

  await retry(() => mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }), { logger, attempts: 30 });
  logger.info('MongoDB connected');
}

export { mongoose };
