import { logger } from "../middlewares/logger.js";
import TagsService from "../services/tags.service.js";
import { errorBody } from "../../../../shared/serializers/index.js";

function handleError(res, error, fallbackMessage) {
  const status = error?.statusCode || error?.status || 500;
  return res
    .status(status)
    .json(errorBody(error?.message || fallbackMessage));
}

class TagsController {
  static async getTags(req, res) {
    try {
      const tags = await TagsService.getTags(req.query);
      return res.status(200).json(tags);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to fetch tags.");
    }
  }

  static async getTagById(req, res) {
    try {
      const tag = await TagsService.getTagById(req.params.id);
      if (!tag) {
        return res.status(404).json(errorBody("Tag not found."));
      }
      return res.status(200).json(tag);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to fetch tag.");
    }
  }

  static async createTag(req, res) {
    try {
      const name = req.body?.name?.trim();
      if (!name) {
        return res.status(400).json(errorBody("Tag name is required."));
      }

      const tag = await TagsService.createTag({ name });
      return res.status(201).json(tag);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to create tag.");
    }
  }

  static async updateTag(req, res) {
    try {
      const name = req.body?.name?.trim();
      if (!name) {
        return res.status(400).json(errorBody("Tag name is required."));
      }

      const tag = await TagsService.updateTag(req.params.id, { name });
      if (!tag) {
        return res.status(404).json(errorBody("Tag not found."));
      }
      return res.status(200).json(tag);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Update tag error");
      return handleError(res, error, "Failed to update tag.");
    }
  }

  static async deleteTag(req, res) {
    try {
      const deleted = await TagsService.deleteTag(req.params.id);
      if (!deleted) {
        return res.status(404).json(errorBody("Tag not found."));
      }
      return res.status(200).json({ deleted: true, id: req.params.id });
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return handleError(res, error, "Failed to delete tag.");
    }
  }
}

export default TagsController;