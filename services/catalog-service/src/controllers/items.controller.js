import { logger } from "../middlewares/logger.js";
import ItemsService from "../services/items.service.js";
import { itemSerializer } from "../serializers/index.js";
import { deletedBody, errorBody } from "../../../../shared/serializers/index.js";

function getErrorStatus(error) {
  return error?.statusCode || error?.status || 500;
}

class ItemsController {
  static async getItems(req, res) {
    try {
      const items = await ItemsService.getItems(req.query);
      return res.status(200).json(itemSerializer.serializeMany(items));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(getErrorStatus(error))
        .json(errorBody(error.message || "Failed to fetch items."));
    }
  }

  static async getItemById(req, res) {
    try {
      const { id } = req.params;
      const item = await ItemsService.getItemById(id);

      if (!item) {
        return res.status(404).json(errorBody("Item not found."));
      }

      return res.status(200).json(itemSerializer.serialize(item));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(getErrorStatus(error))
        .json(errorBody(error.message || "Failed to fetch item."));
    }
  }

  static async createItem(req, res) {
    try {
      const data = itemSerializer.parseCreate(req.body);
      const { name, description, type, price } = data;
      if (!name || !description || !type || price === undefined) {
        return res.status(400).json(errorBody("name, description, type and price are required."));
      }
      const item = await ItemsService.createItem(data);
      return res.status(201).json(itemSerializer.serialize(item));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Create item error");
      return res.status(getErrorStatus(error)).json(errorBody("Failed to create item."));
    }
  }

  static async updateItem(req, res) {
    try {
      const updated = await ItemsService.updateItem(req.params.id, itemSerializer.parseUpdate(req.body));
      return res.status(200).json(itemSerializer.serialize(updated));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Update item error");
      return res.status(getErrorStatus(error)).json(errorBody("Failed to update item."));
    }
  }

  static async deleteItem(req, res) {
    try {
      const { id } = req.params;
      const deleted = await ItemsService.deleteItem(id);

      if (!deleted) {
        return res.status(404).json(errorBody("Item not found."));
      }

      return res.status(200).json(deletedBody(id));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(getErrorStatus(error))
        .json(errorBody(error.message || "Failed to delete item."));
    }
  }
}

export default ItemsController;