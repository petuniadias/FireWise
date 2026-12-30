import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from 'express';
import TagsController from '../controllers/tags.controller.js';

const tagsRouter = Router();

tagsRouter.get('/', TagsController.getTags);
tagsRouter.get('/:id', TagsController.getTags);
tagsRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), TagsController.getTags);
tagsRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), TagsController.getTags);
tagsRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), TagsController.getTags);

export default tagsRouter;