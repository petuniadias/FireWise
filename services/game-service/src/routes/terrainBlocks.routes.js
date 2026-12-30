import { Router } from "express";
import TerrainBlocksController from "../controllers/terrainBlocks.controller.js";
import { ROLES, requireAuth, requireRole } from "../../../../shared/auth/index.js";

const router = Router();

router.get("/", requireAuth, TerrainBlocksController.getTerrainBlocks);
router.get("/:id", requireAuth, TerrainBlocksController.getTerrainBlockById);
router.post("/", requireAuth, requireRole(ROLES.ADMIN), TerrainBlocksController.createTerrainBlock);
router.put("/:id", requireAuth, requireRole(ROLES.ADMIN), TerrainBlocksController.updateTerrainBlock);
router.delete("/:id", requireAuth, requireRole(ROLES.ADMIN), TerrainBlocksController.deleteTerrainBlock);

export default router;
