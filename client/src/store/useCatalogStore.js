import { create } from "zustand";
import { getCatalogItems } from "../lib/api";

export const useCatalogStore = create((set, get) => ({
  items: [],
  tags: [],
  selectedCategory: "all",
  selectedTag: null,
  searchQuery: "",
  selectedItemId: null,
  loading: false,
  error: null,

  setItems: (items) => set({ items }),
  selectItem: (id) => set({ selectedItemId: id }),

  loadItems: async () => {
    if (get().items.length > 0) return;
    set({ loading: true, error: null });
    try {
      const data = await getCatalogItems();
      set({ items: Array.isArray(data) ? data : data?.items ?? [], loading: false });
    } catch (err) {
      set({ loading: false, error: err.message });
    }
  },
}));