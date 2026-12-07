import { UserService } from "../services/users.service.js";

export class UserController {
  static async getAll(req, res) {
    try {
      res.status(200).json(await UserService.getAll());
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  static async getById(req, res) {
    try {
      const item = await UserService.getById(req.params.id);
      if (!item) return res.status(404).json({ message: "Not found" });
      res.status(200).json(item);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  static async create(req, res) {
    try {
      res.status(201).json(await UserService.create(req.body));
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  static async update(req, res) {
    try {
      const item = await UserService.update(req.params.id, req.body);
      if (!item) return res.status(404).json({ message: "Not found" });
      res.status(200).json(item);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  static async delete(req, res) {
    try {
      const ok = await UserService.delete(req.params.id);
      if (!ok) return res.status(404).json({ message: "Not found" });
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
}