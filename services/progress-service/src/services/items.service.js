import Item from "../database/postgres/models/Item";

class ItemsService {

  static async getItems() {
    const items = Item.findAll();
    return items;
  }

  static async getItemById(itemId) {
    const item = Item.findByPk(itemId);
    if (!item) {
      const err = new Error('User not found.');
      err.status = 404;
      throw err;
    }
    return item;
  }

  static async createItem(data) {

  }

  static async updateItem(itemId, data) {

  }

  static async deleteItem(itemId) {
    
  }
}

export default ItemsService;