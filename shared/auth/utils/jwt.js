import jwt from "jsonwebtoken";

function getSecret() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }
  return process.env.JWT_SECRET;
}

export function signToken(payload, expiresIn = process.env.JWT_EXPIRES_IN || "15m") {
  return jwt.sign(payload, getSecret(), {
    expiresIn,
    algorithm: "HS256",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, getSecret(), {
    algorithms: ["HS256"],
  });
}