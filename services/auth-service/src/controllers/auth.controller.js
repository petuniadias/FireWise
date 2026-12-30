import AuthService from "../services/auth.service.js";
import { logger } from "../middlewares/logger.js";

class AuthController {
  static async register(req, res) {
    try {
      const { email, password } = req.body;
      const user = await AuthService.register({ email, password });

      return res.status(201).json({ user });
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Register error");
      return res
        .status(error.status || error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const session = await AuthService.login({ email, password });

      return res.status(200).json(session);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Login error");
      return res
        .status(error.status || error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default AuthController;