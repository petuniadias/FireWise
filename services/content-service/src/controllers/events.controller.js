import { sendError } from "../middlewares/errors.js";
import EventsService from "../services/events.service.js";
import { eventSerializer } from "../serializers/index.js";
import { deletedBody, errorBody } from "../../../../shared/serializers/index.js";

class EventsController {
  static async getEvents(req, res) {
    try {
      const events = await EventsService.getEvents(req.query);
      return res.status(200).json(eventSerializer.serializeMany(events));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getEventById(req, res) {
    try {
      const event = await EventsService.getEventById(req.params.id);
      return res.status(200).json(eventSerializer.serialize(event));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async createEvent(req, res) {
    try {
      const payload = eventSerializer.parseCreate(req.body);
      if (!payload.description) {
        return res
          .status(400)
          .json(errorBody("Event description is required."));
      }

      const event = await EventsService.createEvent(payload);
      return res.status(201).json(eventSerializer.serialize(event));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async updateEvent(req, res) {
    try {
      const updated = await EventsService.updateEvent(
        req.params.id,
        eventSerializer.parseUpdate(req.body)
      );
      return res.status(200).json(eventSerializer.serialize(updated));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async deleteEvent(req, res) {
    try {
      await EventsService.deleteEvent(req.params.id);
      return res.status(200).json(deletedBody(req.params.id));
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default EventsController;
