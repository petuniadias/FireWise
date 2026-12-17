import { mongoose } from '../connect.js';

export const eventOptionSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    outcome: { type: String, required: true },
    message: { type: String, required: true },
    consequence: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);