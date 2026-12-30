export const errorSchema = {
  type: "object",
  required: ["message"],
  properties: {
    message: { type: "string", example: "Not found." },
    description: {
      type: "string",
      description: "Igual a `message`. Enviado pelos controllers, por compatibilidade.",
    },
    error: {
      type: "string",
      description: "Igual a `message`. Enviado pela autenticação (401/403), por compatibilidade.",
    },
  },
};

export const errorBody = (message) => ({ message, description: message });

export const deletedSchema = {
  type: "object",
  required: ["deleted", "id"],
  properties: {
    deleted: { type: "boolean", example: true },
    id: { type: "string", description: "Id recebido no URL", example: "1" },
  },
};

export const deletedBody = (id) => ({ deleted: true, id });

const timestamp = { type: "string", format: "date-time", example: "2026-12-30T12:00:00.000Z" };

export const timestamps = { createdAt: timestamp, updatedAt: timestamp };
