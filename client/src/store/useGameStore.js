import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fetchStaticDb } from "../lib/api";
import { TOTAL_BLOCKS, DEFAULT_WEATHER, DEFAULT_ITEM_IMAGE } from "../constants/game";
import { getNextWeather } from "../utils/weather";
import { addRandomHazard } from "../utils/hazards";
import { applyConsequence, fadeEventRisk } from "../utils/events";

const INITIAL_BLOCKS = Array.from({ length: TOTAL_BLOCKS }, (_, index) => ({
  id: index + 1,
  item: null,
  fire_risk: index % 4 === 0 ? 20 : 0,
  onFire: false,
}));

export const useGameStore = create(persist((set, get) => ({
  weather: DEFAULT_WEATHER,
  blocks: INITIAL_BLOCKS,
  totalFireRisk: 0,
  eventFireRisk: 0,
  inventory: [],

  setWeather: (weather) => set({ weather }),

  updateWeather: () =>
    set((state) => ({
      weather: getNextWeather(state.weather),
      eventFireRisk: fadeEventRisk(state.eventFireRisk),
    })),

  applyEventConsequence: (consequence) =>
    set((state) => applyConsequence(state, consequence)),

  spawnHazard: () => set((state) => ({ blocks: addRandomHazard(state.blocks) })),

  removeHazard: (blockId) =>
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === blockId && block.item?.isHazard ? { ...block, item: null } : block
      ),
    })),

  addToInventory: (item) =>
    set((state) => {
      const existing = state.inventory.find((i) => i.id === item.id);
      if (existing) {
        return {
          inventory: state.inventory.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
        };
      }
      return { inventory: [...state.inventory, { ...item, quantity: 1 }] };
    }),

  placeItem: (blockId, itemId) => {
    const { inventory, blocks } = get();
    const item = inventory.find((i) => String(i.id) === String(itemId));
    if (!item || item.quantity <= 0) return;

    set({
      blocks: blocks.map((block) =>
        block.id === blockId
          ? {
              ...block,
              item: {
                id: item.id,
                name: item.name,
                image: item.image,
                fire_risk: item.fire_risk ?? 0,
              },
            }
          : block
      ),
      inventory: inventory
        .map((i) =>
          String(i.id) === String(itemId) ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0),
    });
  },

  loadInventory: async (userId) => {
  const db = await fetchStaticDb();
  const property = db.properties.find((p) => String(p.id_user) === String(userId));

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
},
}), {
  // Keeps the terrain when the page is reloaded
  name: "firewise-game",
  partialize: ({ weather, blocks, inventory, eventFireRisk }) => ({
    weather,
    blocks,
    inventory,
    eventFireRisk,
  }),
}));
