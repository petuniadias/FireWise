import { errorBody } from "../../../../shared/serializers/index.js";

export function handleError(res, error, fallbackMessage) {
  const status =
    error?.name === "CastError"
      ? 400
      : error?.statusCode || error?.status || 500;

  return res
    .status(status)
    .json(errorBody(error?.message || fallbackMessage));
}