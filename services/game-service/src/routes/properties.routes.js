import { Router } from "express";
import PropertiesController from "../controllers/properties.controller.js";
import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";

const propertiesRouter = Router();

propertiesRouter.get("/", requireAuth, PropertiesController.getProperties);
propertiesRouter.get("/:id", requireAuth, PropertiesController.getPropertyById);
propertiesRouter.post("/", requireAuth, requireRole(ROLES.ADMIN), PropertiesController.createProperty);
propertiesRouter.put("/:id", requireAuth, requireRole(ROLES.ADMIN), PropertiesController.updateProperty);
propertiesRouter.delete("/:id", requireAuth, requireRole(ROLES.ADMIN), PropertiesController.deleteProperty);

export default propertiesRouter;
