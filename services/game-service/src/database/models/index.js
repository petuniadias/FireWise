import { Sequelize } from "sequelize";
import Property from "./Property.js";
import TerrainBlock from "./TerrainBlock.js";
import InventoryItem from "./InventoryItem.js";

const sequelize = new Sequelize(process.env.DATABASE_URL, { logging: false });

export default {
  sequelize,
  Property: Property(sequelize),
  TerrainBlock: TerrainBlock(sequelize),
  InventoryItem: InventoryItem(sequelize),
};
