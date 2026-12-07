import AuthService from '../services/auth.service.js';

class AuthController {
  static async register(req, res) {
    try {
      const { email, password } = req.body;
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default AuthController;