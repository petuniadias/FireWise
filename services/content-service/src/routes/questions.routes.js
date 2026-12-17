import { Router } from 'express';
import QuestionsController from '../controllers/questions.controller.js'

const questionsRouter = Router();

questionsRouter.get('/', QuestionsController.getQuestions);
questionsRouter.get('/:id', QuestionsController.getQuestionById);
questionsRouter.post('/', QuestionsController.createQuestion);
questionsRouter.put('/:id', QuestionsController.updateQuestions);
questionsRouter.delete('/:id', QuestionsController.deleteQuestion);

export default questionsRouter;