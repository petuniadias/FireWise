import { create } from "zustand";
import {
  storage,
  loginUser,
  registerUser,
  updateProfile as updateProfileApi,
} from "../lib/api";

const normalizeAuthUser = (data) => {
  if (!data) return null;
  if (data.user) {
    return {
      ...data.user,
      token: data.token ?? data.accessToken ?? data.user.token,
    };
  }
  return data;
};

export const useAuthStore = create((set, get) => ({
  user: storage.getUser(),
  loading: false,
  error: null,

  signup: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const data = await registerUser({ email, password });
      const user = normalizeAuthUser(data);
      storage.setUser(user);
      set({ user, loading: false });
      return user;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  login: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const data = await loginUser({ email, password });
      const user = normalizeAuthUser(data);
      storage.setUser(user);
      set({ user, loading: false });
      return user;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  updateProfile: async ({ name, email }) => {
    const currentUser = get().user;
    if (!currentUser?.id) {
      throw new Error("Missing user ID");
    }

    const payload = {
      ...(name && { name }),
      ...(email && { email }),
    };

    set({ loading: true, error: null });
    try {
      const updated = await updateProfileApi(currentUser.id, payload);
      const user = {
        ...currentUser,
        ...(updated?.user ?? updated ?? payload),
        token: currentUser.token,
      };
      storage.setUser(user);
      set({ user, loading: false });
      return user;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  // The backend does not store these fields yet, so they only live in this browser.
  updateLocalProfile: ({ name, character, onboarded }) => {
    set((state) => {
      const user = {
        ...state.user,
        ...(name && { name }),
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