import {
  mockData,
  offlineLogin,
  offlineRegister,
  runWithFallback,
} from "./offlineFallback";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const USER_KEY = "user";
const PROFILES_KEY = "profiles";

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
  // The API doesn't store these, so they are kept here per user and survive a logout
  getProfile(userId) {
    try {
      return JSON.parse(localStorage.getItem(PROFILES_KEY))?.[userId] ?? {};
    } catch {
      return {};
    }
  },
  setProfile(userId, profile) {
    let profiles = {};
    try {
      profiles = JSON.parse(localStorage.getItem(PROFILES_KEY)) ?? {};
    } catch {
      // Corrupted data: start again
    }
    localStorage.setItem(PROFILES_KEY, JSON.stringify({ ...profiles, [userId]: profile }));
  },
};

export async function request(endpoint, { body, headers, ...options } = {}) {
  const token = storage.getUser()?.token;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const data = res.status === 204 ? null : await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

const fromApi = (mockValue, endpoint, options) =>
  runWithFallback(() => mockValue, () => request(endpoint, options));

export const loginUser = (payload) =>
  runWithFallback(
    () => offlineLogin(payload),
    () => request("/api/auth/login", { method: "POST", body: payload })
  );

export const registerUser = (payload) =>
  runWithFallback(
    () => offlineRegister(payload),
    () => request("/api/auth/register", { method: "POST", body: payload })
  );

export const fetchStaticDb = async () => mockData.db;
export const getItems = () => fromApi(mockData.items, "/api/catalog/items");
export const getUsers = () => fromApi(mockData.users, "/api/users");
export const getCatalogItems = (params = "") =>
  fromApi(mockData.items, `/api/catalog/items${params}`);
export const getQuestions = () =>
  fromApi(mockData.questions, "/api/content/questions");
export const getEvents = () => fromApi(mockData.events, "/api/content/events");