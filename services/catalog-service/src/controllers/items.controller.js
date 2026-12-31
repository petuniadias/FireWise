import { sendError } from "../middlewares/errors.js";
import ItemsService from "../services/items.service.js";
import { itemSerializer } from "../serializers/index.js";
import { deletedBody, errorBody } from "../../../../shared/serializers/index.js";

class ItemsController {
  static async getItems(req, res) {
    try {
      const items = await ItemsService.getItems(req.query);
      return res.status(200).json(itemSerializer.serializeMany(items));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getItemById(req, res) {
    try {
      const item = await ItemsService.getItemById(req.params.id);
      return res.status(200).json(itemSerializer.serialize(item));
    } catch (error) {
      return sendError(req, res, error);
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
      return sendError(req, res, error);
    }
  }

  static async updateItem(req, res) {
    try {
      const item = await ItemsService.updateItem(req.params.id, itemSerializer.parseUpdate(req.body));
      return res.status(200).json(itemSerializer.serialize(item));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async deleteItem(req, res) {
    try {
      await ItemsService.deleteItem(req.params.id);
      return res.status(200).json(deletedBody(req.params.id));
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default ItemsController;
