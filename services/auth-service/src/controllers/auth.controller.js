import AuthService from "../services/auth.service.js";
import { authSerializer } from "../serializers/index.js";
import { errorBody } from "../../../../shared/serializers/index.js";
import { logger } from "../middlewares/logger.js";

class AuthController {
  static async register(req, res) {
    try {
      const user = await AuthService.register(authSerializer.parseCredentials(req.body));

      return res.status(201).json(authSerializer.serializeRegister(user));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Register error");
      return res
        .status(error.status || error.statusCode || 500)
        .json(errorBody(error.message));
    }
  }

  static async login(req, res) {
    try {
      const session = await AuthService.login(authSerializer.parseCredentials(req.body));

      return res.status(200).json(authSerializer.serializeLogin(session));
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Login error");
      return res
        .status(error.status || error.statusCode || 500)
        .json(errorBody(error.message));
    }
  }
}

export default AuthController;