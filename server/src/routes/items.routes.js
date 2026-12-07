import { Router } from 'express';
import ItemsController from '../controllers/items.controller.js';

const itemsRouter = Router();

itemsRouter.get('/', ItemsController.getItems);

export default itemsRouter;