import { Router } from "express";
import { UserController } from "../controllers/users.controller.js";
import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";

const userRouter = Router();

userRouter.get('/',requireAuth, requireRole(ROLES.ADMIN), UserController.getAll);
userRouter.get('/:id', requireAuth, requireRole(ROLES.ADMIN), UserController.getById);
userRouter.post('/', requireAuth, requireRole(ROLES.ADMIN), UserController.create);
userRouter.put('/:id', requireAuth, requireRole(ROLES.ADMIN), UserController.update);
userRouter.delete('/:id', requireAuth, requireRole(ROLES.ADMIN), UserController.delete);

export default userRouter;