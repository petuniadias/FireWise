import { sendError } from "../middlewares/errors.js";
import BadgesService from "../services/badges.service.js";
import { badgeSerializer } from "../serializers/index.js";

class BadgesController {
  static async getBadges(req, res) {
    try {
      return res.status(200).json(badgeSerializer.serializeMany(await BadgesService.getBadges()));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getBadgeById(req, res) {
    try {
      return res.status(200).json(badgeSerializer.serialize(await BadgesService.getBadgeById(req.params.id)));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async createBadge(req, res) {
    try {
      const created = await BadgesService.createBadge(badgeSerializer.parseCreate(req.body));
      return res.status(201).json(badgeSerializer.serialize(created));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async updateBadge(req, res) {
    try {
      const updated = await BadgesService.updateBadge(req.params.id, badgeSerializer.parseUpdate(req.body));
      return res.status(200).json(badgeSerializer.serialize(updated));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async deleteBadge(req, res) {
    try {
      await BadgesService.deleteBadge(req.params.id);
      return res.status(204).send();
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default BadgesController;
