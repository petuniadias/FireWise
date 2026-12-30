import { Router } from 'express';
import auth from './auth.routes.js';
import users from './users.routes.js';

const router = Router();

router.use('/auth', auth)
router.use('/auth/users', users);

export default router;