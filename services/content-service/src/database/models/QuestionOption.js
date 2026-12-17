import { mongoose } from '../connect.js';

export const questionOptionSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    is_correct: { type: Boolean, required: true },
  },
  { _id: false }
);