import jwt from "jsonwebtoken";
import { logger } from "./requestContext.js";

const JWT_SECRET = process.env.JWT_SECRET;

export function requireGatewayAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Missing or malformed authorization header.",
      requestId: req.requestId,
    });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({
      error: "Missing token.",
      requestId: req.requestId,
    });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    req.headers["x-user-id"] = String(payload.sub);
    req.headers["x-user-role"] = String(payload.role);

    if (process.env.INTERNAL_GATEWAY_SECRET) {
      req.headers["x-internal-secret"] = process.env.INTERNAL_GATEWAY_SECRET;
    }

    return next();
  } catch (err) {
    logger.warn(
      { requestId: req.requestId, errName: err.name },
      "Gateway JWT verification failed"
    );

    const message =
      err.name === "TokenExpiredError" ? "Token expired." : "Invalid token.";

    return res.status(401).json({
      error: message,
      requestId: req.requestId,
    });
  }
}