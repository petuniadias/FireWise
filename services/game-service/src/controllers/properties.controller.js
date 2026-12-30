import { logger } from "../middlewares/logger.js";
import PropertiesService from "../services/properties.service.js";
import { ROLES } from "../../../../shared/auth/index.js";

class PropertiesController {
  static async getProperties(req, res) {
    try {
      return res.status(200).json(await PropertiesService.getProperties(req.user.id, req.user.role === ROLES.ADMIN));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async getPropertyById(req, res) {
    try {
      return res.status(200).json(await PropertiesService.getPropertyById(req.user.id, req.params.id, req.user.role === ROLES.ADMIN));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async createProperty(req, res) {
    try {
      return res.status(201).json(await PropertiesService.createProperty(req.body));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async updateProperty(req, res) {
    try {
      return res.status(200).json(await PropertiesService.updateProperty(req.params.id, req.body));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async deleteProperty(req, res) {
    try {
      await PropertiesService.deleteProperty(req.params.id);
      return res.status(204).send();
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }
}

export default PropertiesController;
