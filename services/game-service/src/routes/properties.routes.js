import { Router } from 'express';
import PropertiesController from '../controllers/properties.controller.js';

const propertiesRouter = Router();

propertiesRouter.get('/', PropertiesController.getProperties);
propertiesRouter.get('/:id', PropertiesController.getProperties);
propertiesRouter.post('/', PropertiesController.getProperties);
propertiesRouter.delete('/:id', PropertiesController.getProperties);

export default propertiesRouter;