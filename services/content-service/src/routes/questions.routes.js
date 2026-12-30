import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from 'express';
import QuestionsController from '../controllers/questions.controller.js'

const questionsRouter = Router();

questionsRouter.get('/', requireAuth, QuestionsController.getQuestions);
questionsRouter.get('/:id', requireAuth, QuestionsController.getQuestionById);
questionsRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), QuestionsController.createQuestion);
questionsRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), QuestionsController.updateQuestion);
questionsRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), QuestionsController.deleteQuestion);

export default questionsRouter;