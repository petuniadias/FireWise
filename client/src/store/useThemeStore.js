import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useThemeStore = create(
  persist(
    (set) => ({
      dark: false,
      notifications: false,
      setDark: (dark) => set({ dark }),
      setNotifications: (notifications) => set({ notifications }),
    }),
    { name: "firewise-theme" }
  )
);