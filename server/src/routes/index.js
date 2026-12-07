import { Router } from 'express';
import items from './items.routes.js';
import auth from './auth.routes.js';
import users from './users.routes.js';

const router = Router();

router.use('/auth', auth)
router.use('/items', items);
router.use('/users', users);

export default router;