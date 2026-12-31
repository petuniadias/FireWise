import { Op } from "sequelize";
import { Item, ItemTag, Tag } from "../database/models/index.js";
import { httpError } from "../../../../shared/errors/index.js";

const WITH_TAGS = { model: Tag, as: "tags", through: { attributes: [] } };

class ItemsService {
  static async getItems({ type, search, tag } = {}, { withTags = false } = {}) {
    const where = {};
    if (type) where.type = type;
    if (search) {
      const pattern = `%${String(search).replace(/[\\%_]/g, "\\$&")}%`;
      where[Op.or] = [{ name: { [Op.iLike]: pattern } }, { description: { [Op.iLike]: pattern } }];
    }
    if (tag) {
      const links = await ItemTag.findAll({
        include: { model: Tag, as: "tag", attributes: [], where: { name: tag } },
      });
      where.id = links.map((link) => link.item_id);
    }

    return Item.findAll({ where, order: [["id", "ASC"]], include: withTags ? [WITH_TAGS] : [] });
  }

  static async getItemById(itemId, { withTags = false } = {}) {
    const item = await Item.findByPk(itemId, { include: withTags ? [WITH_TAGS] : [] });
    if (!item) throw httpError(404, "Item not found.");
    return item;
  }

  static async createItem(data) {
    return Item.create(data);
  }

  static async updateItem(itemId, data) {
    const item = await this.getItemById(itemId);
    return item.update(data);
  }

  static async setItemTags(itemId, tagIds) {
    const item = await this.getItemById(itemId);
    await item.setTags(tagIds);
    return this.getItemById(itemId, { withTags: true });
  }

  static async deleteItem(itemId) {
    const item = await this.getItemById(itemId);
    await item.destroy();
  }
}

export default ItemsService;
