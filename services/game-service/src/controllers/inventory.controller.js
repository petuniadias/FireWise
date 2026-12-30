import { logger } from "../middlewares/logger.js";
import InventoryService from "../services/inventory.service.js";
import { inventoryItemSerializer } from "../serializers/index.js";
import { errorBody } from "../../../../shared/serializers/index.js";
import { ROLES } from "../../../../shared/auth/index.js";

class InventoryController {
  static async getInventory(req, res) {
    try {
      const found = await InventoryService.getInventory(req.user.id, req.user.role === ROLES.ADMIN);
      return res.status(200).json(inventoryItemSerializer.serializeMany(found));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async getInventoryById(req, res) {
    try {
      const found = await InventoryService.getInventoryById(req.user.id, req.params.id, req.user.role === ROLES.ADMIN);
      return res.status(200).json(inventoryItemSerializer.serialize(found));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async createInventory(req, res) {
    try {
      const created = await InventoryService.createInventory(inventoryItemSerializer.parseCreate(req.body));
      return res.status(201).json(inventoryItemSerializer.serialize(created));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async updateInventory(req, res) {
    try {
      const updated = await InventoryService.updateInventory(req.params.id, inventoryItemSerializer.parseUpdate(req.body));
      return res.status(200).json(inventoryItemSerializer.serialize(updated));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async deleteInventory(req, res) {
    try {
      await InventoryService.deleteInventory(req.params.id);
      return res.status(204).send();
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }
}

export default InventoryController;
