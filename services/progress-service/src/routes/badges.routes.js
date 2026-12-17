import { Router } from 'express';
import BadgesController from '../controllers/badges.controller.js';

const inventoryRouter = Router();

inventoryRouter.get('/', BadgesController.getBadges);
inventoryRouter.get('/:id', BadgesController.getBadgeById);
inventoryRouter.post('/', BadgesController.getInventory);
inventoryRouter.put('/', BadgesController.updateBadge);
inventoryRouter.delete('/:id', BadgesController.deleteBadge);

export default inventoryRouter;