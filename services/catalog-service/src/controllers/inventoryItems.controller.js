import { logger } from "../middlewares/logger.js";
import InventoryItemsService from "../services/inventoryItems.service.js"

class InventoryItemsController {
  static async getItems(req, res, next) {
    try {
      const userId = req.user?.id;
      const { type, search } = req.query;

      const items = await InventoryItemsService.getItems({
        userId,
        type,
        search,
      });

      return res.json(items);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      if (next) return next(error);

      return res
        .status(error.statusCode || 500)
        .json({ description: error.message || "Internal server error" });
    }
  }
}

export default InventoryItemsController;