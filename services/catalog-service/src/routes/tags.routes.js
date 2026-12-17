import { Router } from 'express';
import TagsController from '../controllers/tags.controller.js';

const tagsRouter = Router();

tagsRouter.get('/', TagsController.getTags);
tagsRouter.get('/:id', TagsController.getTags);
tagsRouter.post('/', TagsController.getTags);
tagsRouter.put('/:id', TagsController.getTags);
tagsRouter.delete('/:id', TagsController.getTags);

export default tagsRouter;