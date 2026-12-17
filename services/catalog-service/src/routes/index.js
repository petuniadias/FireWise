import { Router } from 'express';
import items from './items.routes.js';
import tags from './tags.routes.js';

const router = Router();

router.use('/items', items);
router.use('/tags', tags);

export default router;