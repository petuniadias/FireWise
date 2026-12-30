import { logger } from "../middlewares/logger.js";
import EventsService from "../services/events.service.js";
import { handleError } from "../utils/error.js";

class EventsController {
  static async getEvents(req, res) {
    try {
      const events = await EventsService.getEvents(req.query);
      return res.status(200).json(events);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to fetch events.");
    }
  }

  static async getEventById(req, res) {
    try {
      const event = await EventsService.getEventById(req.params.id);
      if (!event) {
        return res.status(404).json({ description: "Event not found." });
      }
      return res.status(200).json(event);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to fetch event.");
    }
  }

  static async createEvent(req, res) {
    try {
      const payload = req.body ?? {};
      if (!payload.title && !payload.name) {
        return res
          .status(400)
          .json({ description: "Event title is required." });
      }

      const event = await EventsService.createEvent(payload);
      return res.status(201).json(event);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to create event.");
    }
  }

  static async updateEvent(req, res) {
    try {
      const updated = await EventsService.updateEvent(
        req.params.id,
        req.body ?? {}
      );
      if (!updated) {
        return res.status(404).json({ description: "Event not found." });
      }
      return res.status(200).json(updated);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to update event.");
    }
  }

  static async deleteEvent(req, res) {
    try {
      const deleted = await EventsService.deleteEvent(req.params.id);
      if (!deleted) {
        return res.status(404).json({ description: "Event not found." });
      }
      return res.status(200).json({ deleted: true, id: req.params.id });
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to delete event.");
    }
  }
}

export default EventsController;