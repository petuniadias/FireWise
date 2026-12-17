import { Router } from 'express';
import InventoryController from '../controllers/inventory.controller.js';

const inventoryRouter = Router();

inventoryRouter.get('/', InventoryController.getInventory);
inventoryRouter.get('/:id', InventoryController.getInventory);
inventoryRouter.post('/', InventoryController.getInventory);
inventoryRouter.delete('/:id', InventoryController.getInventory);

export default inventoryRouter;