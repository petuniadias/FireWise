import db from "../database/models/index.js";

class TerrainBlocksService {
  static async getTerrainBlocks(userId, isAdmin) {
    if (isAdmin) return db.TerrainBlock.findAll();

    const properties = await db.Property.findAll({ where: { user_id: userId } });
    return db.TerrainBlock.findAll({ where: { property_id: properties.map((p) => p.id) } });
  }

  static async getTerrainBlockById(userId, terrainBlockId, isAdmin) {
    const terrainBlock = await db.TerrainBlock.findByPk(terrainBlockId);
    const property = terrainBlock && (await db.Property.findByPk(terrainBlock.property_id));

    if (!terrainBlock || (!isAdmin && property?.user_id !== userId)) {
      const err = new Error("Terrain block not found.");
      err.status = 404;
      throw err;
    }

    return terrainBlock;
  }

  static async createTerrainBlock(data) {
    return db.TerrainBlock.create(data);
  }

  static async updateTerrainBlock(terrainBlockId, data) {
    const terrainBlock = await this.getTerrainBlockById(null, terrainBlockId, true);
    return terrainBlock.update(data);
  }

  static async deleteTerrainBlock(terrainBlockId) {
    const terrainBlock = await this.getTerrainBlockById(null, terrainBlockId, true);
    await terrainBlock.destroy();
  }
}

export default TerrainBlocksService;
