import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  property_id: { type: "integer", example: 1 },
  item_id: { type: "integer", example: 1 },
  quantity: { type: "integer", minimum: 0, default: 1, example: 1 },
};

export const inventoryItemSerializer = defineResource("InventoryItem", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["property_id", "item_id"],
});
