import { items } from "../data/items";
import { users } from "../data/users";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";
const USER_KEY = "user";

const storage = {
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

  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}

const withMocks = (mockData, endpoint) => () =>
  USE_MOCKS ? Promise.resolve(mockData) : request(endpoint);

export function registerUser(credentials) {
  return request("/api/auth/register", {
    method: "POST",
    body: credentials,
  });
}

export const getItems = withMocks(items, "/api/catalog/items");
export const getUsers = withMocks(users, "/api/users");