import { UserService } from "../services/users.service.js";
import { logger } from "../middlewares/logger.js";

function fail(req, res, err) {
  logger.error({ err, requestId: req.headers["x-request-id"] }, "Users error");
  res.status(500).json({ message: "Internal server error" });
}

export class UserController {
  static async getAll(req, res) {
    try {
      res.status(200).json(await UserService.getAll());
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async getById(req, res) {
    try {
      const user = await UserService.getById(req.params.id);
      if (!user) return res.status(404).json({ message: "Not found" });
      res.status(200).json(user);
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async create(req, res) {
    try {
      res.status(201).json(await UserService.create(req.body));
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async update(req, res) {
    try {
      const user = await UserService.update(req.params.id, req.body);
      if (!user) return res.status(404).json({ message: "Not found" });
      res.status(200).json(user);
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async delete(req, res) {
    try {
      const ok = await UserService.delete(req.params.id);
      if (!ok) return res.status(404).json({ message: "Not found" });
      res.status(204).send();
    } catch (err) {
      fail(req, res, err);
    }
  }
}