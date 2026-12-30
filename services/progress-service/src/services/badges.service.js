import db from "../database/models/index.js";

class BadgesService {
  static async getBadges() {
    return db.Badge.findAll();
  }

  static async getBadgeById(badgeId) {
    const badge = await db.Badge.findByPk(badgeId);

    if (!badge) {
      const err = new Error("Badge not found.");
      err.status = 404;
      throw err;
    }

    return badge;
  }

  static async createBadge(data) {
    return db.Badge.create(data);
  }

  static async updateBadge(badgeId, data) {
    const badge = await this.getBadgeById(badgeId);
    return badge.update(data);
  }

  static async deleteBadge(badgeId) {
    const badge = await this.getBadgeById(badgeId);
    await badge.destroy();
  }
}

export default BadgesService;
