import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  name: { type: "string", example: "Guardião da Floresta" },
  image: { type: "string", example: "/badges/guardiao.png" },
  level: { type: "integer", minimum: 1, example: 1 },
};

export const badgeSerializer = defineResource("Badge", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["name", "image", "level"],
});
