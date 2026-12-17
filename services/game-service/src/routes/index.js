import { Router } from 'express';
import terrainBlocks from './terrainBlocks.routes.js';
import properties from './properties.routes.js';
import inventory from './inventory.routes.js';

const router = Router();

router.use('/terrainBlocks', terrainBlocks)
router.use('/properties', properties)
router.use('/inventory', inventory)

export default router;