import { Router } from "express";
import { UserController } from "../controllers/users.controller.js";

const userRouter = Router();

userRouter.get('/', UserController.getAll);
userRouter.get('/:id', UserController.getById);
userRouter.post('/', UserController.create);
userRouter.put('/:id', UserController.update);
userRouter.delete('/:id', UserController.update);

export default userRouter;