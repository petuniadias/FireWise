import { Item } from "../database/models/index.js";

class ItemsService {
  static async getItems() {
    return Item.findAll();
  }

  static async getItemById(itemId) {
    const item = await Item.findByPk(itemId);

    if (!item) {
      const err = new Error("Item not found.");
      err.status = 404;
      throw err;
    }

    return item;
  }

  static async createItem(data) {
    return Item.create(data);
  }

  static async updateItem(itemId, data) {
    const item = await this.getItemById(itemId);
    return item.update(data);
  }

  static async deleteItem(itemId) {
    const item = await this.getItemById(itemId);
    await item.destroy();
    return true;
  }
}

export default ItemsService;
