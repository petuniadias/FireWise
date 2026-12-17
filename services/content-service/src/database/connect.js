import mongoose from 'mongoose';

export async function connectMongo() {
  const uri = process.env.MONGO_URL;

  if (!uri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected successfully.');
}

export { mongoose };