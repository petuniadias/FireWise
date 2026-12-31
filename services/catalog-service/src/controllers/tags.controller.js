import { sendError } from "../middlewares/errors.js";
import TagsService from "../services/tags.service.js";
import { tagSerializer } from "../serializers/index.js";
import { deletedBody, errorBody } from "../../../../shared/serializers/index.js";

class TagsController {
  static async getTags(req, res) {
    try {
      const tags = await TagsService.getTags();
      return res.status(200).json(tagSerializer.serializeMany(tags));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getTagById(req, res) {
    try {
      const tag = await TagsService.getTagById(req.params.id);
      return res.status(200).json(tagSerializer.serialize(tag));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async createTag(req, res) {
    try {
      const name = tagSerializer.parseCreate(req.body).name?.trim?.();
      if (!name) {
        return res.status(400).json(errorBody("Tag name is required."));
      }

      const tag = await TagsService.createTag({ name });
      return res.status(201).json(tagSerializer.serialize(tag));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async updateTag(req, res) {
    try {
      const name = tagSerializer.parseUpdate(req.body).name?.trim?.();
      if (!name) {
        return res.status(400).json(errorBody("Tag name is required."));
      }

      const tag = await TagsService.updateTag(req.params.id, { name });
      return res.status(200).json(tagSerializer.serialize(tag));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async deleteTag(req, res) {
    try {
      await TagsService.deleteTag(req.params.id);
      return res.status(200).json(deletedBody(req.params.id));
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default TagsController;
