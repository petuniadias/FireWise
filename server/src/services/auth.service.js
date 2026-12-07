import db from '../models/index.js';

class AuthService {
  static async register({ email, password, confirmPassword, role = 'player' } = {}) {
    const existing = await db.User.findOne({where: { email }});

    if (existing) {
      const err = new Error('E-mail already exists.');
      err.status = 409;
      throw err;
    }

  }

  static async login({ email, password } = {}) {
    const user = await db.User.findOne({ where: { email }});

    if (!user) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }
  }

  static async logout() {

  }
}

export default AuthService;