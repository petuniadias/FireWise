import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from 'express';
import ItemsController from '../controllers/items.controller.js';

const itemsRouter = Router();

itemsRouter.get('/', ItemsController.getItems);
itemsRouter.get('/:id', ItemsController.getItemById);
itemsRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), ItemsController.createItem);
itemsRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), ItemsController.updateItem);
itemsRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), ItemsController.deleteItem);

export default itemsRouter;