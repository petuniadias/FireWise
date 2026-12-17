import { Router } from "express";
import { UserController } from "../controllers/users.controller.js";
import { requireAuth } from "../middlewares/requireAuth.js";
import { requireRole } from "../middlewares/requireRole.js";

const userRouter = Router();

userRouter.get('/',requireAuth, requireRole(ROLES.ADMIN), UserController.getAll);
userRouter.get('/:id', requireAuth, requireRole(ROLES.ADMIN), UserController.getById);
userRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), UserController.create);
userRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), UserController.update);
userRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), UserController.delete);

export default userRouter;