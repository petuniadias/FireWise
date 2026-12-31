import { Event } from '../database/models/Event.js';
import { httpError } from '../../../../shared/errors/index.js';

const notFound = () => httpError(404, 'Event not found.');

class EventsService {
  static async getEvents() {
    return Event.find();
  }

  static async getEventById(id) {
    const event = await Event.findById(id);
    if (!event) throw notFound();
    return event;
  }

  static async createEvent(data) {
    return Event.create(data);
  }

  static async updateEvent(id, data) {
    const event = await Event.findByIdAndUpdate(id, data, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!event) throw notFound();
    return event;
  }

  static async deleteEvent(id) {
    const event = await Event.findByIdAndDelete(id);
    if (!event) throw notFound();
  }
}

export default EventsService;
