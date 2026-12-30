import { User } from "../database/models/index.js";
import { hashPassword } from "../utils/password.js";

export class UserService {
  static async getUsers() {
    return User.findAll({ attributes: { exclude: ["password_hash"] } });
  }

  static async getUserById(id) {
    const user = await User.findByPk(id, { attributes: { exclude: ["password_hash"] } });
    if (!user) {
      const err = new Error("User not found.");
      err.status = 404;
      throw err;
    }
    return user;
  }

  static async createUser(data) {
    const { email, password, role } = data ?? {};
    if (!email || !password) {
      const err = new Error("Email and password are required.");
      err.status = 400;
      throw err;
    }

    if (await User.findOne({ where: { email: email.trim().toLowerCase() } })) {
      const err = new Error("E-mail already exists.");
      err.status = 409;
      throw err;
    }

    const user = await User.create({
      email: email.trim().toLowerCase(),
      password_hash: await hashPassword(password),
      role,
    });
    return this.getUserById(user.id);
  }

  static async updateUser(id, data) {
    const user = await User.findByPk(id);
    if (!user) {
      const err = new Error("User not found.");
      err.status = 404;
      throw err;
    }

    const { email, password, role, coins } = data ?? {};
    await user.update({
      ...(email && { email: email.trim().toLowerCase() }),
      ...(password && { password_hash: await hashPassword(password) }),
      ...(role && { role }),
      ...(coins !== undefined && { coins }),
    });
    return this.getUserById(id);
  }

  static async deleteUser(id) {
    const user = await User.findByPk(id);
    if (!user) {
      const err = new Error("User not found.");
      err.status = 404;
      throw err;
    }
    await user.destroy();
    return true;
  }
}

export default UserService;