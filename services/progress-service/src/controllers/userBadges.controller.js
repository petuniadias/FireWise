import { logger } from "../middlewares/logger.js";
import UserBadgesService from "../services/userBadges.service.js";
import { userBadgeSerializer } from "../serializers/index.js";
import { errorBody } from "../../../../shared/serializers/index.js";

function handleError(req, res, error) {
  logger.error({ err: error, requestId: req.headers["x-request-id"] }, "UserBadges error");
  const status = error.status || (error.name?.startsWith("Sequelize") ? 400 : 500);
  return res.status(status).json(errorBody(status === 500 ? "Internal server error" : error.message));
}

class UserBadgesController {
  static async getUserBadges(req, res) {
    try {
      return res.status(200).json(userBadgeSerializer.serializeMany(await UserBadgesService.getUserBadges()));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async getUserBadgeById(req, res) {
    try {
      return res.status(200).json(userBadgeSerializer.serialize(await UserBadgesService.getUserBadgeById(req.params.id)));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async createUserBadge(req, res) {
    try {
      const created = await UserBadgesService.createUserBadge(userBadgeSerializer.parseCreate(req.body));
      return res.status(201).json(userBadgeSerializer.serialize(created));
    } catch (error) {
      return handleError(req, res, error);
    }
  }

  static async updateUserBadge(req, res) {
    try {
      const updated = await UserBadgesService.updateUserBadge(req.params.id, userBadgeSerializer.parseUpdate(req.body));
      return res.status(200).json(userBadgeSerializer.serialize(updated));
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
