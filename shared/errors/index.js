import { errorBody } from "../serializers/index.js";

// Códigos do PostgreSQL causados por dados inválidos do cliente.
const INVALID_DATA = new Set(["22P02", "22003", "22001", "23502", "23514"]);

export function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

function describe(error) {
  const pgCode = error?.original?.code;

  switch (error?.name) {
    case "SequelizeUniqueConstraintError":
      return { status: 409, message: "Resource already exists." };
    case "SequelizeForeignKeyConstraintError":
      // Ao eliminar, o registo ainda é usado; ao criar, a referência não existe.
      return /still referenced/.test(error.original?.detail ?? "")
        ? { status: 409, message: "Resource is still in use." }
        : { status: 400, message: "Referenced resource does not exist." };
    case "SequelizeValidationError":
      return { status: 400, message: error.errors.map((e) => e.message).join("; ") };
    case "ValidationError":
    case "CastError":
      return { status: 400, message: error.message };
    default:
      // ON DELETE RESTRICT, a partir do PostgreSQL 18.
      if (pgCode === "23001") return { status: 409, message: "Resource is still in use." };
      if (INVALID_DATA.has(pgCode)) return { status: 400, message: "Invalid data." };
      return { status: error?.status || error?.statusCode || 500, message: error?.message };
  }
}

/**
 * Traduz qualquer erro (de negócio, Sequelize ou Mongoose) para um código HTTP
 * e uma mensagem segura: os detalhes dos erros 500 ficam só nos logs.
 */
export function toHttpError(error) {
  const { status, message } = describe(error);
  return { status, message: status === 500 ? "Internal server error" : message };
}

export function createErrorHandlers(logger) {
  function sendError(req, res, error) {
    const { status, message } = toHttpError(error);
    const level = status >= 500 ? "error" : "warn";
    logger[level]({ err: error, requestId: req.headers["x-request-id"] }, "Request failed");
    return res.status(status).json(errorBody(message));
  }

  return {
    sendError,
    notFound: (_req, res) => res.status(404).json(errorBody("Route not found.")),
    // O Express reconhece os middlewares de erro pelos 4 argumentos.
    errorHandler: (error, req, res, next) =>
      res.headersSent ? next(error) : sendError(req, res, error),
  };
}
