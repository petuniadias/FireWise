export const ROLES = {
  ADMIN: "admin",
  MODERATOR: "moderator",
  PLAYER: "player",
};

export function attachUserFromGateway(req, res, next) {
  const userId = req.headers["x-user-id"];
  const role = req.headers["x-user-role"];

  if (!userId || !role) {
    return res.status(401).json({ error: "Unauthorized." });
  }

  req.user = { id: userId, role };
  return next();
}

export function requireRole(...allowedRoles) {
  return function (req, res, next) {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden." });
    }
    return next();
  };
}