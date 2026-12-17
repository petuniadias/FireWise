import { mongoose } from '../connect.js';
import { questionOptionSchema } from './QuestionOption.js';

const questionSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    topic: { type: String, required: true },
    explanation: { type: String },
    options: { type: [questionOptionSchema], default: [] },
  },
  { timestamps: true }
);

export const Question = mongoose.model('Question', questionSchema);