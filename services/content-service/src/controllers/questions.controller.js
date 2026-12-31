import { sendError } from "../middlewares/errors.js";
import QuestionsService from "../services/questions.service.js";
import { questionSerializer } from "../serializers/index.js";
import { deletedBody } from "../../../../shared/serializers/index.js";

class QuestionsController {
  static async getQuestions(req, res) {
    try {
      const questions = await QuestionsService.getQuestions(req.query);
      return res.status(200).json(questionSerializer.serializeMany(questions));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async getQuestionById(req, res) {
    try {
      const { id } = req.params;
      const question = await QuestionsService.getQuestionById(id);

      return res.status(200).json(questionSerializer.serialize(question));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async createQuestion(req, res) {
    try {
      const question = await QuestionsService.createQuestion(questionSerializer.parseCreate(req.body));
      return res.status(201).json(questionSerializer.serialize(question));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async updateQuestion(req, res) {
    try {
      const { id } = req.params;
      const question = await QuestionsService.updateQuestion(id, questionSerializer.parseUpdate(req.body));
      return res.status(200).json(questionSerializer.serialize(question));
    } catch (error) {
      return sendError(req, res, error);
    }
  }

  static async deleteQuestion(req, res) {
    try {
      const { id } = req.params;
      await QuestionsService.deleteQuestion(id);
      return res.status(200).json(deletedBody(id));
    } catch (error) {
      return sendError(req, res, error);
    }
  }
}

export default QuestionsController;
