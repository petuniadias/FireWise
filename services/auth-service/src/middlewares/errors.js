import { createErrorHandlers } from "../../../../shared/errors/index.js";
import { logger } from "./logger.js";

export const { sendError, notFound, errorHandler } = createErrorHandlers(logger);
