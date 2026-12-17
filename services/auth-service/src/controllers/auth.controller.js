import AuthService from "../services/auth.service.js";

class AuthController {
  static async register(req, res) {
    try {
      const { email, password, confirmPassword, role } = req.body;
      const user = await AuthService.register({
        email,
        password,
        confirmPassword,
        role
      });

      return res.status(201).json({ user });
    } catch (error) {
      console.error('Register error:', error);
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
      console.error('Login error:', error);
      return res
        .status(error.status || error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default AuthController;