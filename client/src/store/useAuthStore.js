import { create } from "zustand";
import { storage, loginUser, registerUser } from "../lib/api";

export const useAuthStore = create((set, get) => ({
  user: storage.getUser(),
  loading: false,
  error: null,

  signup: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const data = await registerUser({ email, password });
      // The API only returns the token on login
      if (!data.offline) return await get().login({ email, password });

      storage.setUser(data);
      set({ user: data, loading: false });
      return data;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  login: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const data = await loginUser({ email, password });
      const user = { ...data, ...storage.getProfile(data.id) };
      storage.setUser(user);
      set({ user, loading: false });
      return user;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  updateProfile: ({ email, ...changes }) => {
    const current = get().user;
    if (!current) return;

    // Only name, character and onboarded: changing the e-mail here doesn't change the login
    const profile = { ...storage.getProfile(current.id) };
    for (const key of ["name", "character", "onboarded"]) {
      if (changes[key]) profile[key] = changes[key];
    }
    storage.setProfile(current.id, profile);

    const user = { ...current, ...profile, ...(email && { email }) };
    storage.setUser(user);
    set({ user });
  },

  logout: () => {
    storage.clearUser();
    set({ user: null, error: null });
  },
}));