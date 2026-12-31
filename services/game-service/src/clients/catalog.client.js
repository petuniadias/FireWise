import { logger } from "../middlewares/logger.js";
import { httpError } from "../../../../shared/errors/index.js";

const BASE_URL = process.env.CATALOG_SERVICE_URL || "http://localhost:3002";
const TIMEOUT_MS = Number(process.env.CATALOG_TIMEOUT_MS || 2000);
const ATTEMPTS = 2;

/**
 * Os itens pertencem ao catalog-service, por isso a existência de um item_id só pode ser
 * confirmada pela sua API. Se o catálogo não responder, só falham as escritas que dependem dele.
 */
export async function assertItemExists(itemId, requestId) {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const response = await fetch(`${BASE_URL}/api/items/${encodeURIComponent(itemId)}`, {
        headers: requestId ? { "x-request-id": requestId } : {},
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.ok) return;
      if (response.status < 500) throw httpError(400, `Item ${itemId} does not exist in the catalog.`);
      logger.warn({ requestId, attempt, status: response.status }, "catalog-service error");
    } catch (error) {
      if (error.status) throw error;
      logger.warn({ requestId, attempt, reason: error.message }, "catalog-service unreachable");
    }
  }
  throw httpError(503, "Catalog service unavailable. Try again later.");
}
