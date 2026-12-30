import { propertySerializer } from "./properties.serializer.js";
import { terrainBlockSerializer } from "./terrainBlocks.serializer.js";
import { inventoryItemSerializer } from "./inventory.serializer.js";

export { propertySerializer, terrainBlockSerializer, inventoryItemSerializer };

export const schemas = {
  ...propertySerializer.schemas,
  ...terrainBlockSerializer.schemas,
  ...inventoryItemSerializer.schemas,
};
