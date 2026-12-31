import { UserService } from "../services/users.service.js";
import { userSerializer } from "../serializers/index.js";
import { sendError } from "../middlewares/errors.js";

export class UserController {
  static async getAll(req, res) {
    try {
      res.status(200).json(userSerializer.serializeMany(await UserService.getUsers()));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getById(req, res) {
    try {
      res.status(200).json(userSerializer.serialize(await UserService.getUserById(req.params.id)));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async create(req, res) {
    try {
      const created = await UserService.createUser(userSerializer.parseCreate(req.body));
      res.status(201).json(userSerializer.serialize(created));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async update(req, res) {
    try {
      const updated = await UserService.updateUser(req.params.id, userSerializer.parseUpdate(req.body));
      res.status(200).json(userSerializer.serialize(updated));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async delete(req, res) {
    try {
      await UserService.deleteUser(req.params.id);
      res.status(204).send();
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}
