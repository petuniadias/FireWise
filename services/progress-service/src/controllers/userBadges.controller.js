import { logger } from "../middlewares/logger.js";
import UserBadgesService from "../services/userBadges.service.js";

function handleError(req, res, error) {
  logger.error({ err: error, requestId: req.headers["x-request-id"] }, "UserBadges error");
  const status = error.status || (error.name?.startsWith("Sequelize") ? 400 : 500);
  return res.status(status).json({ description: status === 500 ? "Internal server error" : error.message });
}

class UserBadgesController {
  static async getUserBadges(req, res) {
    try {
      return res.status(200).json(await UserBadgesService.getUserBadges());
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async getUserBadgeById(req, res) {
    try {
      return res.status(200).json(await UserBadgesService.getUserBadgeById(req.params.id));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async createUserBadge(req, res) {
    try {
      return res.status(201).json(await UserBadgesService.createUserBadge(req.body));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async updateUserBadge(req, res) {
    try {
      return res.status(200).json(await UserBadgesService.updateUserBadge(req.params.id, req.body));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async deleteUserBadge(req, res) {
    try {
      await UserBadgesService.deleteUserBadge(req.params.id);
      return res.status(204).send();
    } catch (error) {
      return handleError(req, res, error);
    }
  }
}

export default UserBadgesController;
