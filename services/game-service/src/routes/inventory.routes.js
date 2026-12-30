import { Router } from "express";
import InventoryController from "../controllers/inventory.controller.js";
import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";

const router = Router();

router.get("/", requireAuth, InventoryController.getInventory);
router.get("/:id", requireAuth, InventoryController.getInventoryById);
router.post("/", requireAuth, requireRole(ROLES.ADMIN), InventoryController.createInventory);
router.put("/:id", requireAuth, requireRole(ROLES.ADMIN), InventoryController.updateInventory);
router.delete("/:id", requireAuth, requireRole(ROLES.ADMIN), InventoryController.deleteInventory);

export default router;
