import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  name: { type: "string", example: "Sobreiro" },
  description: { type: "string", example: "Árvore autóctone resistente ao fogo" },
  type: { type: "string", example: "vegetation" },
  price: { type: "number", example: 50 },
  purchasable: { type: "boolean", default: true, example: true },
  flammability: { type: "integer", default: 0, example: 2 },
  fire_resistance: { type: "integer", default: 0, example: 8 },
};

export const itemSerializer = defineResource("Item", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["name", "description", "type", "price"],
});
