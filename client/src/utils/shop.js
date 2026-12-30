import { DEFAULT_ITEM_IMAGE } from "../constants/game";
import { getItemFireRisk } from "./fireRisk";

export function filterCatalogItems(items, { type = null, query = "" } = {}) {
  const list = Array.isArray(items) ? items : [];
  const normalizedQuery = query.trim().toLowerCase();

  return list.filter((item) => {
    const matchesType = !type || item.type === type;
    const matchesQuery =
      !normalizedQuery ||
      item.name?.toLowerCase().includes(normalizedQuery) ||
      item.description?.toLowerCase().includes(normalizedQuery) ||
      item.type?.toLowerCase().includes(normalizedQuery);

    return matchesType && matchesQuery;
  });
}

export function toInventoryItem(item, image = DEFAULT_ITEM_IMAGE) {
  return {
    id: item.id,
    name: item.name,
    image,
    fire_risk: getItemFireRisk(item),
  };
}