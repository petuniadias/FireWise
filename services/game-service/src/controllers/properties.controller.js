import { logger } from "../middlewares/logger.js";
import PropertiesService from "../services/properties.service.js";
import { propertySerializer } from "../serializers/index.js";
import { errorBody } from "../../../../shared/serializers/index.js";
import { ROLES } from "../../../../shared/auth/index.js";

class PropertiesController {
  static async getProperties(req, res) {
    try {
      const found = await PropertiesService.getProperties(req.user.id, req.user.role === ROLES.ADMIN);
      return res.status(200).json(propertySerializer.serializeMany(found));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async getPropertyById(req, res) {
    try {
      const found = await PropertiesService.getPropertyById(req.user.id, req.params.id, req.user.role === ROLES.ADMIN);
      return res.status(200).json(propertySerializer.serialize(found));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async createProperty(req, res) {
    try {
      const created = await PropertiesService.createProperty(propertySerializer.parseCreate(req.body));
      return res.status(201).json(propertySerializer.serialize(created));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async updateProperty(req, res) {
    try {
      const updated = await PropertiesService.updateProperty(req.params.id, propertySerializer.parseUpdate(req.body));
      return res.status(200).json(propertySerializer.serialize(updated));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }

  static async deleteProperty(req, res) {
    try {
      await PropertiesService.deleteProperty(req.params.id);
      return res.status(204).send();
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Properties error");
      return res.status(error.status || 500).json(errorBody(error.status ? error.message : "Internal server error"));
    }
  }
}

export default PropertiesController;
