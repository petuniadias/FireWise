import { User } from "../database/models/index.js";

export class UserService {
  static async getUsers() {
    const users = User.findAll();
    return users;
  }

  static async getUserById(id) {
    const user = User.findByPk(id);
    return user;
  }

  static async createUser(data) {

  }

  static async updateUser(id, data) {
    const user = await User.findByPk(id);
    if (!user) {
      const err = new Error('User not found.');
      err.status = 404;
      throw err;
    }
  }

  static async deleteUser(id) {
    const user = await User.findByPk(id);
    if (!user) {
      const err = new Error('User not found.');
      err.status = 404;
      throw err;
    }
    await user.destroy();
  }
}

export default UserService;