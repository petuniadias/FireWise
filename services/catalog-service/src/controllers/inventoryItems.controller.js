import TagsService from "../services/tags.service"

class InventoryItemsController {
  static async getItems(req, res) {
    try {
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default InventoryItemsController;