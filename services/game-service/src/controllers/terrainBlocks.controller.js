import { logger } from "../middlewares/logger.js";
import TerrainBlocksService from "../services/terrainBlocks.service.js";
import { ROLES } from "../../../../shared/auth/index.js";

class TerrainBlocksController {
  static async getTerrainBlocks(req, res) {
    try {
      return res.status(200).json(await TerrainBlocksService.getTerrainBlocks(req.user.id, req.user.role === ROLES.ADMIN));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Terrain blocks error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async getTerrainBlockById(req, res) {
    try {
      return res.status(200).json(await TerrainBlocksService.getTerrainBlockById(req.user.id, req.params.id, req.user.role === ROLES.ADMIN));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Terrain blocks error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async createTerrainBlock(req, res) {
    try {
      return res.status(201).json(await TerrainBlocksService.createTerrainBlock(req.body));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Terrain blocks error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async updateTerrainBlock(req, res) {
    try {
      return res.status(200).json(await TerrainBlocksService.updateTerrainBlock(req.params.id, req.body));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Terrain blocks error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }

  static async deleteTerrainBlock(req, res) {
    try {
      await TerrainBlocksService.deleteTerrainBlock(req.params.id);
      return res.status(204).send();
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Terrain blocks error");
      return res.status(error.status || 500).json({ description: error.status ? error.message : "Internal server error" });
    }
  }
}

export default TerrainBlocksController;
