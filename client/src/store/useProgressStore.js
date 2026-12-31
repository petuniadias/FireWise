import { create } from "zustand";
import {
  fetchStaticDb,
  getBadges,
  getUserBadges,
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
    if (!force && get().userId === userId && get().badges.length > 0) return;

    set({ loading: true, error: null });

    try {
      const userIdStr = String(userId);
      const [badgesRes, userBadgesRes, propsRes] = await Promise.allSettled([
        getBadges(),
        getUserBadges(userId),
        getProperties(),
      ]);

      const allBadges =
        badgesRes.status === "fulfilled"
          ? extractList(badgesRes.value, "badges")
          : [];
      const userBadges =
        userBadgesRes.status === "fulfilled"
          ? extractList(userBadgesRes.value, "userBadges")
          : [];
      const properties =
        propsRes.status === "fulfilled"
          ? extractList(propsRes.value, "properties")
          : [];

      const property =
        properties.find((p) => String(p.id_user ?? p.userId) === userIdStr) ??
        null;

      let resolvedBadges = allBadges;
      if (userBadges.length > 0 && allBadges.length > 0) {
        const badgeMap = new Map(allBadges.map((b) => [String(b.id), b]));
        resolvedBadges = userBadges.map((ub) => {
          const base = badgeMap.get(String(ub.id_badge ?? ub.badgeId ?? ub.id));
          return {
            ...(base ?? {}),
            ...ub,
            id: ub.id ?? base?.id,
            name: ub.name ?? base?.name ?? "Badge",
            image: ub.image ?? base?.image ?? "/fire.png",
            level: ub.level ?? base?.level ?? 1,
          };
        });
      } else if (userBadges.length > 0) {
        resolvedBadges = userBadges;
      }

      if (
        allBadges.length === 0 &&
        userBadges.length === 0 &&
        !property &&
        USE_OFFLINE_FALLBACK
      ) {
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

      const errors = [badgesRes, userBadgesRes, propsRes]
        .filter((r) => r.status === "rejected")
        .map((r) => r.reason?.message)
        .filter(Boolean);

      set({
        userId,
        coins: property?.coins ?? get().coins ?? 0,
        playerFireRisk: property?.fire_risk ?? get().playerFireRisk ?? 0,
        badges: resolvedBadges,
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