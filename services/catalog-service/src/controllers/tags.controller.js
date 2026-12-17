class TagsController {
  static async getTags(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async getTagById(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async createTag(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async deleteTag(req, res) {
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

export default TagsController;