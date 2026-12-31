import { sendError } from "../middlewares/errors.js";
import TerrainBlocksService from "../services/terrainBlocks.service.js";
import { terrainBlockSerializer } from "../serializers/index.js";
import { ROLES } from "../../../../shared/auth/index.js";

class TerrainBlocksController {
  static async getTerrainBlocks(req, res) {
    try {
      const found = await TerrainBlocksService.getTerrainBlocks(req.user.id, req.user.role === ROLES.ADMIN);
      return res.status(200).json(terrainBlockSerializer.serializeMany(found));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getTerrainBlockById(req, res) {
    try {
      const found = await TerrainBlocksService.getTerrainBlockById(req.user.id, req.params.id, req.user.role === ROLES.ADMIN);
      return res.status(200).json(terrainBlockSerializer.serialize(found));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async createTerrainBlock(req, res) {
    try {
      const created = await TerrainBlocksService.createTerrainBlock(terrainBlockSerializer.parseCreate(req.body), req.headers["x-request-id"]);
      return res.status(201).json(terrainBlockSerializer.serialize(created));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async updateTerrainBlock(req, res) {
    try {
      const updated = await TerrainBlocksService.updateTerrainBlock(req.params.id, terrainBlockSerializer.parseUpdate(req.body), req.headers["x-request-id"]);
      return res.status(200).json(terrainBlockSerializer.serialize(updated));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async deleteTerrainBlock(req, res) {
    try {
      await TerrainBlocksService.deleteTerrainBlock(req.params.id);
      return res.status(204).send();
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default TerrainBlocksController;
