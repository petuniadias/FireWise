import { Event } from '../database/models/Event.js';

const notFound = () => {
  const error = new Error('Event not found');
  error.statusCode = 404;
  return error;
};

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
      new: true,
      runValidators: true,
    });
    if (!event) throw notFound();
    return event;
  }

  static async deleteEvent(id) {
    const event = await Event.findByIdAndDelete(id);
    if (!event) throw notFound();
    return true;
  }
}

export default EventsService;