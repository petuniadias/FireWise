import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const fields = {
  name: { type: "string", example: "Autóctone" },
};

// TODO: usar no controller quando o TagsService estiver implementado.
// Por agora, só alimenta o contrato previsto no Swagger.
export const tagSerializer = defineResource("Tag", {
  response: {
    id: { type: "integer", example: 1 },
    ...fields,
    ...timestamps,
  },
  create: fields,
  required: ["name"],
});
