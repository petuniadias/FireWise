import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

const account = {
  email: { type: "string", format: "email", example: "aluno@utporto.pt" },
  role: { type: "string", enum: ["admin", "moderator", "player"], example: "player" },
};
const password = { type: "string", format: "password", example: "123456" };
const coins = { type: "integer", example: 0 };

// Campos públicos do utilizador, também usados nas respostas de register e login.
export const publicUserFields = {
  id: { type: "string", format: "uuid", example: "3fa85f64-5717-4562-b3fc-2c963f66afa6" },
  ...account,
  coins,
};

export const userSerializer = defineResource("User", {
  response: {
    ...publicUserFields,
    ...timestamps,
  },
  create: { ...account, password },
  update: { ...account, password, coins },
  required: ["email", "password"],
});
