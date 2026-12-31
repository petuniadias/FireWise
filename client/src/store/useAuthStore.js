import { create } from "zustand";
import { storage, loginUser, registerUser } from "../lib/api";

export const useAuthStore = create((set) => ({
  user: storage.getUser(),
  loading: false,
  error: null,

  signup: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const data = await registerUser({ email, password });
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
      storage.setUser(data);
      set({ user: data, loading: false });
      return data;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  updateProfile: ({ name, email, character, onboarded }) => {
    set((state) => {
      const user = {
        ...state.user,
        ...(name && { name }),
        ...(email && { email }),
        ...(character && { character }),
        ...(onboarded !== undefined && { onboarded }),
      };
      storage.setUser(user);
      return { user };
    });
  },

  logout: () => {
    storage.clearUser();
    set({ user: null, error: null });
  },
}));