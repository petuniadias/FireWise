import { logger } from "../middlewares/logger.js";
import ItemsService from "../services/items.service.js";

function getErrorStatus(error) {
  return error?.statusCode || error?.status || 500;
}

class ItemsController {
  static async getItems(req, res) {
    try {
      const items = await ItemsService.getItems(req.query);
      return res.status(200).json(items);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(getErrorStatus(error))
        .json({ description: error.message || "Failed to fetch items." });
    }
  }

  static async getItemById(req, res) {
    try {
      const { id } = req.params;
      const item = await ItemsService.getItemById(id);

      if (!item) {
        return res.status(404).json({ description: "Item not found." });
      }

      return res.status(200).json(item);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(getErrorStatus(error))
        .json({ description: error.message || "Failed to fetch item." });
    }
  }

  static async createItem(req, res) {
    try {
      const { name, description, type, price } = req.body ?? {};
      if (!name || !description || !type || price === undefined) {
        return res.status(400).json({ description: "name, description, type and price are required." });
      }
      const item = await ItemsService.createItem(req.body);
      return res.status(201).json(item);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Create item error");
      return res.status(getErrorStatus(error)).json({ description: "Failed to create item." });
    }
  }

  static async updateItem(req, res) {
    try {
      const updated = await ItemsService.updateItem(req.params.id, req.body ?? {});
      return res.status(200).json(updated);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Update item error");
      return res.status(getErrorStatus(error)).json({ description: "Failed to update item." });
    }
  }

  static async deleteItem(req, res) {
    try {
      const { id } = req.params;
      const deleted = await ItemsService.deleteItem(id);

      if (!deleted) {
        return res.status(404).json({ description: "Item not found." });
      }

      return res.status(200).json({ deleted: true, id });
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(getErrorStatus(error))
        .json({ description: error.message || "Failed to delete item." });
    }
  }
}

export default ItemsController;