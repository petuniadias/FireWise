import Item from "../database/models/Item.js";

class ItemsService {

  static async getItems() {
    const items = await Item.findAll();
    return items;
  }

  static async getItemById(itemId) {
    const item = await Item.findByPk(itemId);
    if (!item) {
      const err = new Error('Item not found.');
      err.status = 404;
      throw err;
    }
    return item;
  }

  static async createItem(data) {
    const item = await Item.create(data);
    return item;
  }

  static async updateItem(itemId, data) {
    const item = await Item.findByPk(itemId);
    if (!item) {
      const err = new Error("Item not found.");
      err.status = 404;
      throw err;
    }
    await item.update(data);
    return item;
  }

  static async deleteItem(itemId) {
    const item = await Item.findByPk(itemId);
    if (!item) {
      const err = new Error("Item not found.");
      err.status = 404;
      throw err;
    }
    await item.destroy();
    return { deleted: true, id: itemId };
  }
}

export default ItemsService;