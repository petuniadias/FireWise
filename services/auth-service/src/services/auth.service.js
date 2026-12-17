import { User } from "../database/models/index.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

class AuthService {
  static async register({ email, password, confirmPassword, role = 'player' } = {}) {
    if (!email || !password || !confirmPassword) {
      const err = new Error('Email, password, and confirmPassword are required.');
      err.status = 400;
      throw err;
    }

    if (password !== confirmPassword) {
      const err = new Error('Passwords do not match.');
      err.status = 400;
      throw err;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({where: { email: normalizedEmail }});

    if (existing) {
      const err = new Error('E-mail already exists.');
      err.status = 409;
      throw err;
    }

    const password_hash = await hashPassword(password);

    const user = await User.create({
      email: normalizedEmail,
      password_hash,
    });

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      coins: user.coins,
    }
  }

  static async login({ email, password } = {}) {
    if (!email || !password ) {
      const err = new Error('Email and password are required.');
      err.status = 400;
      throw err;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ where: { email: normalizedEmail }});

    if (!user) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      coins: user.coins,
    }
  }

  static async logout() {
    
  }
}

export default AuthService;