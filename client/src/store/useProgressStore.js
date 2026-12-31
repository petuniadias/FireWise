import { create } from "zustand";
import {
  fetchStaticDb,
  getBadges,
  getProperties,
} from "../lib/api";

const USE_OFFLINE_FALLBACK =
  import.meta.env.VITE_OFFLINE_FALLBACK === "true";

const extractList = (data, key) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data?.[key])) return data.data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

export const useProgressStore = create((set, get) => ({
  userId: null,
  coins: 0,
  playerFireRisk: 0,
  badges: [],
  loading: false,
  error: null,

  loadProgress: async (userId, { force = false } = {}) => {
    if (!userId) return;

    // Coins earned and spent only exist here, so a reload for the same player keeps them.
    const samePlayer = get().userId === userId;
    if (!force && samePlayer && get().badges.length > 0) return;

    set({
      loading: true,
      error: null,
      ...(!samePlayer && { userId: null, coins: 0, playerFireRisk: 0, badges: [] }),
    });

    try {
      const userIdStr = String(userId);
      const [badgesRes, propsRes] = await Promise.allSettled([getBadges(), getProperties()]);

      const badges =
        badgesRes.status === "fulfilled"
          ? extractList(badgesRes.value, "badges")
          : [];
      const properties =
        propsRes.status === "fulfilled"
          ? extractList(propsRes.value, "properties")
          : [];

      const property =
        properties.find((p) => String(p.user_id) === userIdStr) ?? null;

      if (badges.length === 0 && !property && USE_OFFLINE_FALLBACK) {
        const db = await fetchStaticDb();
        const prop = db.properties.find((p) => String(p.id_user) === userIdStr);
        const badgeIds = db.user_badges
          .filter((ub) => String(ub.id_user) === userIdStr)
          .map((ub) => String(ub.id_badge));

        set({
          userId,
          coins: prop?.coins ?? 0,
          playerFireRisk: prop?.fire_risk ?? 0,
          badges: db.badges.filter((b) => badgeIds.includes(String(b.id))),
          loading: false,
        });
        return;
      }

      const errors = [badgesRes, propsRes]
        .filter((r) => r.status === "rejected")
        .map((r) => r.reason?.message)
        .filter(Boolean);

      set({
        // Without the property the coins are unknown, so the next page tries again.
        userId: propsRes.status === "fulfilled" ? userId : null,
        coins: samePlayer ? get().coins : property?.coins ?? 0,
        badges,
        loading: false,
        error: errors.length ? errors.join(" | ") : null,
      });
    } catch (err) {
      set({ userId: null, loading: false, error: err.message });
    }
  },

  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),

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
}));