import { UserService } from "../services/users.service.js";
import { userSerializer } from "../serializers/index.js";
import { errorBody } from "../../../../shared/serializers/index.js";
import { logger } from "../middlewares/logger.js";

function fail(req, res, err) {
  logger.error({ err, requestId: req.headers["x-request-id"] }, "Users error");
  res.status(err.status || 500).json(errorBody(err.status ? err.message : "Internal server error"));
}

export class UserController {
  static async getAll(req, res) {
    try {
      res.status(200).json(userSerializer.serializeMany(await UserService.getUsers()));
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async getById(req, res) {
    try {
      res.status(200).json(userSerializer.serialize(await UserService.getUserById(req.params.id)));
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async create(req, res) {
    try {
      const created = await UserService.createUser(userSerializer.parseCreate(req.body));
      res.status(201).json(userSerializer.serialize(created));
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async update(req, res) {
    try {
      const updated = await UserService.updateUser(req.params.id, userSerializer.parseUpdate(req.body));
      res.status(200).json(userSerializer.serialize(updated));
    } catch (err) {
      fail(req, res, err);
    }
  }

  static async delete(req, res) {
    try {
      await UserService.deleteUser(req.params.id);
      res.status(204).send();
    } catch (err) {
      fail(req, res, err);
    }
  }
}
