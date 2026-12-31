import db from "../database/models/index.js";
import { assertItemExists } from "../clients/catalog.client.js";

class InventoryService {
  static async getInventory(userId, isAdmin) {
    if (isAdmin) return db.InventoryItem.findAll();

    const properties = await db.Property.findAll({ where: { user_id: userId } });
    return db.InventoryItem.findAll({ where: { property_id: properties.map((p) => p.id) } });
  }

  static async getInventoryById(userId, inventoryId, isAdmin) {
    const inventory = await db.InventoryItem.findByPk(inventoryId);
    const property = inventory && (await db.Property.findByPk(inventory.property_id));

    if (!inventory || (!isAdmin && property?.user_id !== userId)) {
      const err = new Error("Inventory item not found.");
      err.status = 404;
      throw err;
    }

    return inventory;
  }

  static async createInventory(data, requestId) {
    if (data.item_id !== undefined) await assertItemExists(data.item_id, requestId);
    return db.InventoryItem.create(data);
  }

  static async updateInventory(inventoryId, data, requestId) {
    const inventory = await this.getInventoryById(null, inventoryId, true);
    if (data.item_id !== undefined) await assertItemExists(data.item_id, requestId);
    return inventory.update(data);
  }

  static async deleteInventory(inventoryId) {
    const inventory = await this.getInventoryById(null, inventoryId, true);
    await inventory.destroy();
  }
}

export default InventoryService;
