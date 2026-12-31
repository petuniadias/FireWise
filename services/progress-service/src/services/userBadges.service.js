import db from "../database/models/index.js";

class UserBadgesService {
  static async getUserBadges() {
    return db.UserBadge.findAll();
  }

  static async getUserBadgeById(badgeId) {
    const badge = await db.UserBadge.findByPk(badgeId);

    if (!badge) {
      const err = new Error("User badge not found.");
      err.status = 404;
      throw err;
    }

    return badge;
  }

  static async createUserBadge(data) {
    return db.UserBadge.create(data);
  }

  static async updateUserBadge(badgeId, data) {
    const badge = await this.getUserBadgeById(badgeId);
    return badge.update(data);
  }

  static async deleteUserBadge(badgeId) {
    const badge = await this.getUserBadgeById(badgeId);
    await badge.destroy();
  }
}

export default UserBadgesService;
