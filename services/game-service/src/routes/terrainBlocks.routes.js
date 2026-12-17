import { Router } from 'express';
import TerrainBlocksController from '../controllers/terrainBlocks.controller.js';

const terrainBlocksRouter = Router();

terrainBlocksRouter.get('/', TerrainBlocksController.getTerrainBlocks);
terrainBlocksRouter.get('/:id', TerrainBlocksController.getTerrainBlocks);
terrainBlocksRouter.post('/', TerrainBlocksController.getTerrainBlocks);
terrainBlocksRouter.delete('/:id', TerrainBlocksController.getTerrainBlocks);

export default terrainBlocksRouter;