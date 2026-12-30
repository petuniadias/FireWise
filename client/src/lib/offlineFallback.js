import db from "../../db.json";

const OFFLINE_MODE = import.meta.env.VITE_OFFLINE_MODE === "true";

function isNetworkError(err) {
  return (
    err instanceof TypeError ||
    /failed to fetch|networkerror|load failed|network request failed/i.test(
      err?.message || ""
    )
  );
}

function findUserByEmail(email) {
  const normalized = email.trim().toLowerCase();
  return (db.users ?? []).find(
    (u) => u.email?.toLowerCase() === normalized
  );
}

export async function runWithFallback(mockFn, apiFn) {
  if (OFFLINE_MODE) return mockFn();
  try {
    return await apiFn();
  } catch (err) {
    if (isNetworkError(err)) return mockFn();
    throw err;
  }
}

export function offlineLogin({ email }) {
  const user = findUserByEmail(email);
  if (!user) {
    throw new Error("Offline login failed: user not found in db.json");
  }

  const prop = (db.properties ?? []).find((p) => p.id_user === user.id);
  const { password_hash: _hash, ...safeUser } = user;

  return {
    ...safeUser,
    coins: prop?.coins ?? 0,
    propertyId: prop?.id ?? null,
    offline: true,
  };
}

export function offlineRegister({ email }) {
  if (findUserByEmail(email)) {
    throw new Error("E-mail already exists (offline).");
  }
  return {
    id: `offline-${Date.now()}`,
    email: email.trim().toLowerCase(),
    offline: true,
  };
}

export const mockData = {
  items: db.items ?? [],
  users: db.users ?? [],
  questions: db.questions ?? [],
  events: db.events ?? [],
  db,
};