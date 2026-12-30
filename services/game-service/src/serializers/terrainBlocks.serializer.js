import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  property_id: { type: "integer", example: 1 },
  item_id: { type: "integer", example: 1 },
  state: { type: "string", nullable: true, example: "clean" },
  fire_risk: { type: "integer", minimum: 0, example: 3 },
};

export const terrainBlockSerializer = defineResource("TerrainBlock", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["property_id", "item_id", "fire_risk"],
});
