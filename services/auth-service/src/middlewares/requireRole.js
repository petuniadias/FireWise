export const ROLES = {
  ADMIN: "admin",
  MODERATOR: "moderator",
  PLAYER: "player",
};

export function requireRole(...allowedRoles) {
  return function (req, res, next) {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden." });
    }
    return next();
  };
}