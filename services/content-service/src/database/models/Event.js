import { mongoose } from '../connect.js';
import { eventOptionSchema } from './EventOption.js';

const eventSchema = new mongoose.Schema(
  {
    description: { type: String, required: true },
    options: { type: [eventOptionSchema], default: [] },
  },
  { timestamps: true }
);

export const Event = mongoose.model('Event', eventSchema);