import {
  mockData,
  offlineLogin,
  offlineRegister,
  runWithFallback,
} from "./offlineFallback";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);
const USE_OFFLINE_FALLBACK =
  import.meta.env.VITE_OFFLINE_FALLBACK === "true";
const USER_KEY = "user";

const extractToken = (user) =>
  user?.token ?? user?.accessToken ?? user?.data?.token ?? null;

export const storage = {
  getUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
      return null;
    }
  },
  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clearUser() {
    localStorage.removeItem(USER_KEY);
  },
};

export async function request(endpoint, { body, headers, ...options } = {}) {
  const token = extractToken(storage.getUser());

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const data =
    res.status === 204 ? null : await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 401) {
      storage.clearUser();
    }
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

const fromApi = (mockValue, endpoint, options) => {
  const call = () => request(endpoint, options);
  return USE_OFFLINE_FALLBACK ? runWithFallback(() => mockValue, call) : call();
};

export const loginUser = (payload) => {
  const call = () =>
    request("/api/auth/login", { method: "POST", body: payload });
  return USE_OFFLINE_FALLBACK
    ? runWithFallback(() => offlineLogin(payload), call)
    : call();
};

export const registerUser = (payload) => {
  const call = () =>
    request("/api/auth/register", { method: "POST", body: payload });
  return USE_OFFLINE_FALLBACK
    ? runWithFallback(() => offlineRegister(payload), call)
    : call();
};

export const fetchStaticDb = async () => mockData.db;
export const getItems = () => fromApi(mockData.items, "/api/catalog/items");
export const getUsers = () => fromApi(mockData.users, "/api/users");
export const getCatalogItems = (params = "") =>
  fromApi(mockData.items, `/api/catalog/items${params}`);
export const getQuestions = () =>
  fromApi(mockData.questions, "/api/content/questions");
export const getEvents = () => fromApi(mockData.events, "/api/content/events");

export const getCurrentUser = () => request("/api/auth/me");
export const updateProfile = (userId, payload) =>
  request(`/api/users/${userId}`, { method: "PATCH", body: payload });
export const getBadges = () => fromApi([], "/api/progress/badges");
export const getUserBadges = (userId) =>
  fromApi([], `/api/progress/user-badges/${userId}`);
export const getProperties = () => fromApi([], "/api/game/properties");
export const getTerrainBlocks = () => fromApi([], "/api/game/terrain-blocks");
export const updateTerrainBlock = (id, payload) =>
  request(`/api/game/terrain-blocks/${id}`, { method: "PATCH", body: payload });
export const getInventory = () => fromApi([], "/api/game/inventory");