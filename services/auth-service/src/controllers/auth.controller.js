import AuthService from "../services/auth.service.js";
import { authSerializer } from "../serializers/index.js";
import { sendError } from "../middlewares/errors.js";

class AuthController {
  static async register(req, res) {
    try {
      const user = await AuthService.register(authSerializer.parseCredentials(req.body));

      return res.status(201).json(authSerializer.serializeRegister(user));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async login(req, res) {
    try {
      const session = await AuthService.login(authSerializer.parseCredentials(req.body));

      return res.status(200).json(authSerializer.serializeLogin(session));
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default AuthController;
