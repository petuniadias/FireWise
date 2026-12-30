import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  text: { type: "string", example: "Qual é a melhor altura para limpar o mato?" },
  topic: { type: "string", example: "prevenção" },
  explanation: { type: "string", example: "Limpar antes do verão reduz o combustível." },
  options: {
    type: "array",
    items: {
      type: "object",
      required: ["text", "is_correct"],
      properties: {
        text: { type: "string", example: "Antes do verão" },
        is_correct: { type: "boolean", example: true },
      },
    },
  },
};

export const questionSerializer = defineResource("Question", {
  response: {
    _id: { type: "string", description: "ObjectId do MongoDB", example: "676f1c2e8b3e4a0012345678" },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["text", "topic"],
  optionalInResponse: ["explanation"],
});
