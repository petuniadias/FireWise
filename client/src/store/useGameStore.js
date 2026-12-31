import { create } from "zustand";
import {
  fetchStaticDb,
  getCatalogItems,
  getInventory,
  getTerrainBlocks,
} from "../lib/api";
import { getItemFireRisk } from "../utils/fireRisk";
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

// The game API only knows item ids: names and stats come from the catalog.
const describeItem = (itemId, catalog) => {
  const item = catalog.find((i) => String(i.id) === String(itemId));
  return {
    id: itemId,
    name: item?.name ?? "Item",
    image: item?.image ?? DEFAULT_ITEM_IMAGE,
    fire_risk: getItemFireRisk(item),
  };
};

// The board always has TOTAL_BLOCKS positions; saved blocks fill the first ones.
const buildBoard = (savedBlocks, catalog) =>
  INITIAL_BLOCKS.map((block, index) => {
    const saved = savedBlocks[index];
    if (!saved) return block;
    const item = { ...describeItem(saved.item_id, catalog), fire_risk: saved.fire_risk ?? 0 };
    return { ...block, item, fire_risk: 0 };
  });

async function loadOfflineInventory(userId) {
  const db = await fetchStaticDb();
  const property = db.properties.find((p) => String(p.id_user) === String(userId));
  return db.inventory_items
    .filter((i) => i.id_property === property?.id)
    .map((i) => ({ ...describeItem(i.id_item, db.items), quantity: i.quantity }));
}

export const useGameStore = create((set, get) => ({
  weather: DEFAULT_WEATHER,
  blocks: INITIAL_BLOCKS,
  totalFireRisk: 0,
  inventory: [],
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

  // Local only: the API does not let players change their terrain yet.
  placeItem: (blockId, itemId) => {
    const { inventory, blocks } = get();
    const item = inventory.find((i) => String(i.id) === String(itemId));
    if (!item || item.quantity <= 0) return;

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
  },

  loadGameState: async (userId) => {
    if (!userId || get().loadedUserId === String(userId)) return;

    // Never show the previous player's terrain or inventory.
    set({ blocks: INITIAL_BLOCKS, inventory: [], loadedUserId: null, loading: true, error: null });

    const results = await Promise.allSettled([
      getTerrainBlocks(),
      getInventory(),
      getCatalogItems(),
    ]);
    const [savedBlocks, savedInventory, catalog] = ["blocks", "inventory", "items"].map((key, i) =>
      results[i].status === "fulfilled" ? extractList(results[i].value, key) : []
    );
    const errors = results
      .filter((r) => r.status === "rejected")
      .map((r) => r.reason?.message)
      .filter(Boolean);

    let inventory = savedInventory.map(({ item_id, quantity }) => ({
      ...describeItem(item_id, catalog),
      quantity,
    }));
    if (inventory.length === 0 && USE_OFFLINE_FALLBACK) {
      inventory = await loadOfflineInventory(userId);
    }

    set({
      blocks: buildBoard(savedBlocks, catalog),
      inventory,
      loadedUserId: errors.length ? null : String(userId),
      loading: false,
      error: errors.length ? errors.join(" | ") : null,
    });
  },
}));
