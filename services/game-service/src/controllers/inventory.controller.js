import { logger } from "../middlewares/logger.js";
import InventoryService from "../services/inventory.service.js";
import { ROLES } from "../../../../shared/auth/index.js";

class InventoryController {
  static async getInventory(req, res) {
    try {
      return res.status(200).json(await InventoryService.getInventory(req.user.id, req.user.role === ROLES.ADMIN));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async getInventoryById(req, res) {
    try {
      return res.status(200).json(await InventoryService.getInventoryById(req.user.id, req.params.id, req.user.role === ROLES.ADMIN));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async createInventory(req, res) {
    try {
      return res.status(201).json(await InventoryService.createInventory(req.body));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async updateInventory(req, res) {
    try {
      return res.status(200).json(await InventoryService.updateInventory(req.params.id, req.body));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async deleteInventory(req, res) {
    try {
      await InventoryService.deleteInventory(req.params.id);
      return res.status(204).send();
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Inventory error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }
}

export default InventoryController;
