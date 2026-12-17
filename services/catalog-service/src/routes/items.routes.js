import { Router } from 'express';
import ItemsController from '../controllers/items.controller.js';

const itemsRouter = Router();

itemsRouter.get('/', ItemsController.getItems);
itemsRouter.get('/:id', ItemsController.getItemById);
itemsRouter.post('/', ItemsController.createItem);
itemsRouter.put('/:id', ItemsController.updateItem);
itemsRouter.delete('/:id', ItemsController.deleteItem);

export default itemsRouter;