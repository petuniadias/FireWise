import PropertiesService from "../services/properties.service.js";

class PropertiesController {
  static async getProperties(req, res) {
    try {

    } catch (error) {
      return res
        .status(error.status || error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default PropertiesController;