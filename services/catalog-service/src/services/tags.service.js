import { Tag } from "../database/models/index.js";
import { httpError } from "../../../../shared/errors/index.js";

class TagsService {
  static async getTags() {
    return Tag.findAll({ order: [["name", "ASC"]] });
  }

  static async getTagById(tagId) {
    const tag = await Tag.findByPk(tagId);
    if (!tag) throw httpError(404, "Tag not found.");
    return tag;
  }

  static async createTag(data) {
    return Tag.create(data);
  }

  static async updateTag(tagId, data) {
    const tag = await this.getTagById(tagId);
    return tag.update(data);
  }

  static async deleteTag(tagId) {
    const tag = await this.getTagById(tagId);
    await tag.destroy();
  }
}

export default TagsService;
