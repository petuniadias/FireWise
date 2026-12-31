import { create } from "zustand";
import { getCatalogItems } from "../lib/api";

const extractList = (data, key) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data?.[key])) return data.data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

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
  setCategory: (selectedCategory) => set({ selectedCategory }),
  setTag: (selectedTag) => set({ selectedTag }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  resetFilters: () =>
    set({ selectedCategory: "all", selectedTag: null, searchQuery: "" }),

  loadItems: async ({ force = false, params = "" } = {}) => {
    if (!force && get().items.length > 0 && !params) return;
    set({ loading: true, error: null });
    try {
      const data = await getCatalogItems(params);
      const items = extractList(data, "items");
      const tags = extractList(data, "tags");
      set((state) => ({
        items,
        tags: tags.length > 0 ? tags : state.tags,
        loading: false,
      }));
      return items;
    } catch (err) {
      set({ loading: false, error: err.message });
      throw err;
    }
  },
}));