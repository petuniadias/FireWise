import ItemsService from "../services/items.service.js";

class ItemsController {
  static async getItems(req, res) {
    try {
      const items = await ItemsService.getItems(req.query);
      return res.status(200).json(items);
    } catch (error) {
      return res
        .status(error.status || 500)
        .json({ description: error.message || "Failed to fetch items." });
    }
  }

  static async getItemById(req, res) {
    try {
      const { id } = req.params;
      const item = await ItemsService.getItemById(id);

      if (!item) {
        return res.status(404).json({ description: "Item not found." });
      }

      return res.status(200).json(item);
    } catch (error) {
      return res
        .status(error.status || 500)
        .json({ description: error.message || "Failed to fetch item." });
    }
  }

  static async createItem(req, res) {
    try {
      const { title, description, date } = req.body;
      const item = await ItemsService.createItem({
        title,
        description,
        date: date ?? new Date(),
      });

      return res.status(201).json(item);
    } catch (error) {
      return res
        .status(error.status || 500)
        .json({ description: error.message || "Failed to create item." });
    }
  }

  static async updateItem(req, res) {
    try {
      const { id } = req.params;
      const existing = await ItemsService.getItemById(id);

      if (!existing) {
        return res.status(404).json({ description: "Item not found." });
      }

      const updated = await ItemsService.updateItem(id, req.body);
      return res.status(200).json(updated);
    } catch (error) {
      return res
        .status(error.status || 500)
        .json({ description: error.message || "Failed to update item." });
    }
  }

  static async deleteItem(req, res) {
    try {
      const { id } = req.params;
      const existing = await ItemsService.getItemById(id);

      if (!existing) {
        return res.status(404).json({ description: "Item not found." });
      }

      await ItemsService.deleteItem(id);
      return res.status(200).json({ deleted: true, id });
    } catch (error) {
      return res
        .status(error.status || 500)
        .json({ description: error.message || "Failed to delete item." });
    }
  }
}

export default ItemsController;