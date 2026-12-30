import db from "../database/models/index.js";

class PropertiesService {
  static async getProperties(userId, isAdmin) {
    return db.Property.findAll({ where: isAdmin ? {} : { user_id: userId } });
  }

  static async getPropertyById(userId, propertyId, isAdmin) {
    const property = await db.Property.findByPk(propertyId);
    if (!property || (!isAdmin && property.user_id !== userId)) {
      const err = new Error("Property not found.");
      err.status = 404;
      throw err;
    }
    return property;
  }

  static async createProperty(data) {
    return db.Property.create(data);
  }

  static async updateProperty(propertyId, data) {
    const property = await db.Property.findByPk(propertyId);
    if (!property) {
      const err = new Error("Property not found.");
      err.status = 404;
      throw err;
    }
    return property.update(data);
  }

  static async deleteProperty(propertyId) {
    const property = await db.Property.findByPk(propertyId);
    if (!property) {
      const err = new Error("Property not found.");
      err.status = 404;
      throw err;
    }
    await property.destroy();
  }
}

export default PropertiesService;
