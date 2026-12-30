import { Router } from "express";
import badges from "./badges.routes.js";
import userBadges from "./userBadges.routes.js";

const router = Router();
router.use("/badges", badges);
router.use("/user-badges", userBadges);

export default router;
