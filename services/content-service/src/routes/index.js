import { Router } from 'express';
import questions from './questions.routes.js';
import events from './events.routes.js';

const router = Router();

router.use('/questions', questions);
router.use('/events', events);

export default router;