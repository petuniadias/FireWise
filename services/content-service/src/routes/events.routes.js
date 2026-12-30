import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from 'express';
import EventsController from '../controllers/events.controller.js'

const eventsRouter = Router();

eventsRouter.get('/', requireAuth, EventsController.getEvents);
eventsRouter.get('/:id', requireAuth, EventsController.getEventById);
eventsRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), EventsController.createEvent);
eventsRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), EventsController.updateEvent);
eventsRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), EventsController.deleteEvent);

export default eventsRouter;