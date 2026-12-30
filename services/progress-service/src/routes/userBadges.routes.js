import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from "express";
import UserBadgesController from "../controllers/userBadges.controller.js";

const router = Router();

router.get("/", requireAuth, requireRole(ROLES.ADMIN), UserBadgesController.getUserBadges);
router.get("/:id", requireAuth, requireRole(ROLES.ADMIN), UserBadgesController.getUserBadgeById);
router.post("/", requireAuth, requireRole(ROLES.ADMIN), UserBadgesController.createUserBadge);
router.put("/:id", requireAuth, requireRole(ROLES.ADMIN), UserBadgesController.updateUserBadge);
router.delete("/:id", requireAuth, requireRole(ROLES.ADMIN), UserBadgesController.deleteUserBadge);

export default router;
