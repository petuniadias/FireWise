import { create } from "zustand";
import {
  fetchStaticDb,
  getInventory,
  getProperties,
  getTerrainBlocks,
  updateTerrainBlock,
} from "../lib/api";
import {
  TOTAL_BLOCKS,
  DEFAULT_WEATHER,
  DEFAULT_ITEM_IMAGE,
} from "../constants/game";

const USE_OFFLINE_FALLBACK =
  import.meta.env.VITE_OFFLINE_FALLBACK === "true";

const INITIAL_BLOCKS = Array.from({ length: TOTAL_BLOCKS }, (_, index) => ({
  id: index + 1,
  item: null,
  fire_risk: index % 4 === 0 ? 20 : 0,
  onFire: false,
}));

const extractList = (data, key) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data?.[key])) return data.data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

const normalizeInventoryItem = (i) => ({
  id: i.id ?? i.id_item,
  name: i.name ?? i.item?.name ?? "Item",
  image: i.image ?? i.item?.image ?? DEFAULT_ITEM_IMAGE,
  quantity: i.quantity ?? 1,
  fire_risk: i.fire_risk ?? 0,
});

export const useGameStore = create((set, get) => ({
  weather: DEFAULT_WEATHER,
  blocks: INITIAL_BLOCKS,
  totalFireRisk: 0,
  inventory: [],
  propertyId: null,
  loadedUserId: null,
  loading: false,
  error: null,

  setWeather: (weather) => set({ weather }),

  addToInventory: (item) =>
    set((state) => {
      const existing = state.inventory.find(
        (i) => String(i.id) === String(item.id)
      );
      if (existing) {
        return {
          inventory: state.inventory.map((i) =>
            String(i.id) === String(item.id)
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        inventory: [
          ...state.inventory,
          {
            ...item,
            image: item.image || DEFAULT_ITEM_IMAGE,
            quantity: 1,
          },
        ],
      };
    }),

  placeItem: async (blockId, itemId) => {
    const { inventory, blocks, propertyId } = get();
    const item = inventory.find((i) => String(i.id) === String(itemId));
    if (!item || item.quantity <= 0) return;

    const previousBlocks = blocks;
    const previousInventory = inventory;

    const placedItem = {
      id: item.id,
      name: item.name,
      image: item.image || DEFAULT_ITEM_IMAGE,
      fire_risk: item.fire_risk ?? 0,
    };

    const nextBlocks = blocks.map((block) =>
      block.id === blockId ? { ...block, item: placedItem } : block
    );

    const nextInventory = inventory
      .map((i) =>
        String(i.id) === String(itemId) ? { ...i, quantity: i.quantity - 1 } : i
      )
      .filter((i) => i.quantity > 0);

    set({ blocks: nextBlocks, inventory: nextInventory, error: null });

    try {
      await updateTerrainBlock(blockId, {
        propertyId,
        itemId: item.id,
        quantityDelta: -1,
      });
    } catch (err) {
      set({
        blocks: previousBlocks,
        inventory: previousInventory,
        error: err.message,
      });
    }
  },

  loadGameState: async (userId, { force = false } = {}) => {
    if (!userId) return;
    if (!force && get().loadedUserId === String(userId) && get().propertyId) {
      return;
    }

    set({ loading: true, error: null });

    try {
      const [propsRes, blocksRes, invRes] = await Promise.allSettled([
        getProperties(),
        getTerrainBlocks(),
        getInventory(),
      ]);

      const properties =
        propsRes.status === "fulfilled"
          ? extractList(propsRes.value, "properties")
          : [];
      const property =
        properties.find((p) => String(p.id_user ?? p.userId) === String(userId)) ??
        properties[0] ??
        null;

      const rawBlocks =
        blocksRes.status === "fulfilled"
          ? extractList(blocksRes.value, "blocks")
          : [];
      const blocks =
        rawBlocks.length > 0
          ? rawBlocks.map((b, idx) => ({
              id: b.id ?? idx + 1,
              item: b.item ?? null,
              fire_risk: b.fire_risk ?? 0,
              onFire: Boolean(b.onFire),
            }))
          : get().blocks?.length
          ? get().blocks
          : INITIAL_BLOCKS;

      const rawInventory =
        invRes.status === "fulfilled"
          ? extractList(invRes.value, "inventory")
          : [];
      const inventory =
        rawInventory.length > 0
          ? rawInventory.map(normalizeInventoryItem)
          : get().inventory;

      const errors = [propsRes, blocksRes, invRes]
        .filter((r) => r.status === "rejected")
        .map((r) => r.reason?.message)
        .filter(Boolean);

      set({
        propertyId: property?.id ?? get().propertyId ?? null,
        loadedUserId: String(userId),
        blocks,
        inventory,
        loading: false,
        error: errors.length ? errors.join(" | ") : null,
      });
    } catch (err) {
      set({ loading: false, error: err.message });
    }
  },

  loadInventory: async (userId) => {
    try {
      const invData = await getInventory();
      const rawInventory = extractList(invData, "inventory");
      if (rawInventory.length > 0) {
        set({ inventory: rawInventory.map(normalizeInventoryItem) });
        return;
      }

      if (!USE_OFFLINE_FALLBACK) return;

      const db = await fetchStaticDb();
      const property = db.properties.find(
        (p) => String(p.id_user) === String(userId)
      );

      set({
        inventory: db.inventory_items
          .filter((i) => property && i.id_property === property.id)
          .map((i) => {
            const item = db.items.find((it) => it.id === i.id_item);
            return {
              id: item.id,
              name: item.name,
              image: DEFAULT_ITEM_IMAGE,
              quantity: i.quantity,
              fire_risk: item.flammability - item.fire_resistance,
            };
          }),
      });
    } catch (err) {
      set({ error: err.message });
    }
  },
}));