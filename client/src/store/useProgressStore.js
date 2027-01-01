import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fetchStaticDb } from "../lib/api";

export const useProgressStore = create(persist((set, get) => ({
  userId: null,
  coins: 0,
  playerFireRisk: 0,
  badges: [],
  loading: false,
  error: null,

  loadProgress: async (userId) => {
    if (!userId || get().userId === userId) return;
    set({ loading: true, error: null });
    try {
      const db = await fetchStaticDb();
      const userIdStr = String(userId);
      const property = db.properties.find((p) => String(p.id_user) === userIdStr);
      const badgeIds = db.user_badges
        .filter((ub) => String(ub.id_user) === userIdStr)
        .map((ub) => String(ub.id_badge));

      set({
        userId,
        coins: property?.coins ?? 0,
        playerFireRisk: property?.fire_risk ?? 0,
        badges: db.badges.filter((b) => badgeIds.includes(String(b.id))),
        loading: false,
      });
    } catch (err) {
      set({ userId: null, loading: false, error: err.message });
    }
  },

  // A negative amount takes coins away, but never below 0
  addCoins: (amount) => set((state) => ({ coins: Math.max(0, state.coins + amount) })),

  spendCoins: (amount) => {
    const currentCoins = get().coins;
    if (currentCoins < amount) return false;
    set({ coins: currentCoins - amount });
    return true;
  },

  awardBadge: (badge) => {
    if (!badge) return;
    set((state) =>
      state.badges.some((b) => b.id === badge.id)
        ? state
        : { badges: [...state.badges, badge] }
    );
  },
}), {
  // userId is saved too, so loadProgress doesn't reset the coins after a reload
  name: "firewise-progress",
  partialize: ({ userId, coins, playerFireRisk, badges }) => ({
    userId,
    coins,
    playerFireRisk,
    badges,
  }),
}));
