import { logger } from "../middlewares/logger.js";
import BadgesService from "../services/badges.service.js";

function handleError(req, res, error) {
  logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Badges error");
  const status = error.status || (error.name?.startsWith("Sequelize") ? 400 : 500);
  return res.status(status).json({ description: status === 500 ? "Internal server error" : error.message });
}

class BadgesController {
  static async getBadges(req, res) {
    try {
      return res.status(200).json(await BadgesService.getBadges());
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async getBadgeById(req, res) {
    try {
      return res.status(200).json(await BadgesService.getBadgeById(req.params.id));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async createBadge(req, res) {
    try {
      return res.status(201).json(await BadgesService.createBadge(req.body));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async updateBadge(req, res) {
    try {
      return res.status(200).json(await BadgesService.updateBadge(req.params.id, req.body));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async deleteBadge(req, res) {
    try {
      await BadgesService.deleteBadge(req.params.id);
      return res.status(204).send();
    } catch (error) {
      return handleError(req, res, error);
    }
  }
}

export default BadgesController;
