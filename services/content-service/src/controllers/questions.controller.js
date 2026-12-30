import { logger } from "../middlewares/logger.js";
import QuestionsService from "../services/questions.service.js";

class QuestionsController {
  static async getQuestions(req, res) {
    try {
      const questions = await QuestionsService.getQuestions(req.query);
      return res.status(200).json(questions);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message || "Failed to fetch questions." });
    }
  }

  static async getQuestionById(req, res) {
    try {
      const { id } = req.params;
      const question = await QuestionsService.getQuestionById(id);

      if (!question) {
        return res.status(404).json({ description: "Question not found." });
      }

      return res.status(200).json(question);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message || "Failed to fetch question." });
    }
  }

  static async createQuestion(req, res) {
    try {
      const question = await QuestionsService.createQuestion(req.body);
      return res.status(201).json(question);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message || "Failed to create question." });
    }
  }

  static async updateQuestion(req, res) {
    try {
      const { id } = req.params;
      const question = await QuestionsService.updateQuestion(id, req.body);
      return res.status(200).json(question);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message || "Failed to update question." });
    }
  }
  
  static async deleteQuestion(req, res) {
    try {
      const { id } = req.params;
      const result = await QuestionsService.deleteQuestion(id);
      return res.status(200).json(result);
    } catch (error) {
      logger.error({ err: error, requestId: req.headers["x-request-id"] }, "Request error");
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message || "Failed to delete question." });
    }
  }
}

export default QuestionsController;