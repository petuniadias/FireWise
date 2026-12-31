import { Sequelize } from "sequelize";
import defineProperty from "./Property.js";
import definePropertyCondition from "./PropertyCondition.js";
import defineTerrainBlock from "./TerrainBlock.js";
import defineInventoryItem from "./InventoryItem.js";

const sequelize = new Sequelize(process.env.DATABASE_URL, { dialect: "postgres", logging: false });

const models = {
  Property: defineProperty(sequelize),
  PropertyCondition: definePropertyCondition(sequelize),
  TerrainBlock: defineTerrainBlock(sequelize),
  InventoryItem: defineInventoryItem(sequelize),
};
Object.values(models).forEach((model) => model.associate?.(models));

export default { sequelize, ...models };
