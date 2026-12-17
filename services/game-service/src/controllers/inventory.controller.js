class InventoryController {
  static async getInventory(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default InventoryController;