import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";
import { Router } from "express";
import BadgesController from "../controllers/badges.controller.js";

const router = Router();

router.get("/", requireAuth, BadgesController.getBadges);
router.get("/:id", requireAuth, BadgesController.getBadgeById);
router.post("/", requireAuth, requireRole(ROLES.ADMIN), BadgesController.createBadge);
router.put("/:id", requireAuth, requireRole(ROLES.ADMIN), BadgesController.updateBadge);
router.delete("/:id", requireAuth, requireRole(ROLES.ADMIN), BadgesController.deleteBadge);

export default router;
