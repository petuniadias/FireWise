import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  description: { type: "string", example: "Um vizinho quer fazer uma queimada." },
  options: {
    type: "array",
    items: {
      type: "object",
      required: ["text", "outcome", "message"],
      properties: {
        text: { type: "string", example: "Avisar as autoridades" },
        outcome: { type: "string", example: "positive" },
        message: { type: "string", example: "Evitaste um incêndio." },
        consequence: {
          type: "object",
          description: "Efeitos no jogo, em formato livre",
          additionalProperties: true,
          example: { coins: 10 },
        },
      },
    },
  },
};

export const eventSerializer = defineResource("Event", {
  response: {
    _id: { type: "string", description: "ObjectId do MongoDB", example: "676f1c2e8b3e4a0012345678" },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["description"],
});
