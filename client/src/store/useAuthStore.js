import { create } from "zustand";
import {
  storage,
  loginUser,
  registerUser,
  setSessionExpiredHandler,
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
      const user = normalizeAuthUser(await registerUser({ email, password }));

      // The API only returns the token on login.
      if (!user?.token && !user?.offline) return await get().login({ email, password });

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
      const account = normalizeAuthUser(data);
      const user = { ...account, ...storage.getProfile(account.id) };
      storage.setUser(user);
      set({ user, loading: false });
      return user;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  updateLocalProfile: ({ name, character, onboarded }) => {
    const current = get().user;
    if (!current?.id) return;

    const profile = {
      ...storage.getProfile(current.id),
      ...(name && { name }),
      ...(character && { character }),
      ...(onboarded !== undefined && { onboarded }),
    };
    const user = { ...current, ...profile };
    storage.setProfile(current.id, profile);
    storage.setUser(user);
    set({ user });
  },

  logout: () => {
    storage.clearUser();
    set({ user: null, error: null });
  },
}));

setSessionExpiredHandler(() => useAuthStore.setState({ user: null }));
