import { Question } from '../database/models/Question.js';
import { httpError } from '../../../../shared/errors/index.js';

const notFound = () => httpError(404, 'Question not found.');

class QuestionsService {
  static async getQuestions() {
    return Question.find();
  }

  static async getQuestionById(id) {
    const question = await Question.findById(id);
    if (!question) throw notFound();
    return question;
  }

  static async createQuestion(data) {
    return Question.create(data);
  }

  static async updateQuestion(id, data) {
    const question = await Question.findByIdAndUpdate(id, data, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!question) throw notFound();
    return question;
  }

  static async deleteQuestion(id) {
    const question = await Question.findByIdAndDelete(id);
    if (!question) throw notFound();
  }
}

export default QuestionsService;
