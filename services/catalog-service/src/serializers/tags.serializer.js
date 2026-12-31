import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  name: { type: "string", example: "Autóctone" },
};

export const tagSerializer = defineResource("Tag", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["name"],
});
