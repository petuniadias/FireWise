import { errorSchema } from "./common.js";

const errorResponse = (description) => ({
  description,
  content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
});

/**
 * Junta os paths do openapi.json aos schemas dos serializers.
 */
export function createSwaggerSpec({ document, schemas, serverUrl }) {
  return {
    ...document,
    servers: [{ url: serverUrl }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
      responses: {
        BadRequest: errorResponse("Dados inválidos"),
        Unauthorized: errorResponse("Token em falta, inválido ou expirado"),
        Forbidden: errorResponse("Sem permissão (requer role admin)"),
        NotFound: errorResponse("Recurso não encontrado"),
        Conflict: errorResponse("Conflito com um recurso existente ou em uso"),
        ServiceUnavailable: errorResponse("Um serviço de que este depende está indisponível"),
        InternalError: errorResponse("Erro interno"),
      },
      schemas: { Error: errorSchema, ...schemas },
    },
  };
}
