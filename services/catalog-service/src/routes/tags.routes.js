import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from 'express';
import TagsController from '../controllers/tags.controller.js';

const tagsRouter = Router();

tagsRouter.get('/', TagsController.getTags);
tagsRouter.get('/:id', TagsController.getTagById);
tagsRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), TagsController.createTag);
tagsRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), TagsController.updateTag);
tagsRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), TagsController.deleteTag);

export default tagsRouter;