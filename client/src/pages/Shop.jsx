import { useEffect, useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";

import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";
import { Tabs, TabList, Tab, TabPanel } from "../components/Tabs";
import Tag from "../components/ui/Tag.jsx";
import Input from "../components/ui/Input.jsx";

import { useAuthStore } from "../store/useAuthStore";
import { useGameStore } from "../store/useGameStore";
import { useCatalogStore } from "../store/useCatalogStore";
import { useProgressStore } from "../store/useProgressStore";

import { filterCatalogItems, toInventoryItem } from "../utils/shop.js";
import { SHOP_TABS } from "../constants/shop";
import { DEFAULT_ITEM_IMAGE } from "../constants/game";

function ItemGrid({ items, selectedId, onSelect }) {
  if (items.length === 0) return <p>No items here yet.</p>;

  return (
    <div className="grid grid-cols-5 w-full border-t border-l border-primary">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className={`aspect-square border-r border-b border-primary flex flex-col items-center justify-center ${
            item.id === selectedId ? "bg-gray-200 dark:bg-neutral-800" : ""
          }`}
        >
          <img src={item.image || DEFAULT_ITEM_IMAGE} alt={item.name || ""} className="w-1/2 object-contain" />
          <span className="text-xs">{item.name}</span>
        </button>
      ))}
    </div>
  );
}

function Shop() {
  const user = useAuthStore((s) => s.user);

  const items = useCatalogStore((s) => s.items);
  const loading = useCatalogStore((s) => s.loading);
  const error = useCatalogStore((s) => s.error);
  const selectedItemId = useCatalogStore((s) => s.selectedItemId);
  const selectItem = useCatalogStore((s) => s.selectItem);
  const loadItems = useCatalogStore((s) => s.loadItems);

  const coins = useProgressStore((s) => s.coins);
  const loadProgress = useProgressStore((s) => s.loadProgress);
  const spendCoins = useProgressStore((s) => s.spendCoins);
  const addToInventory = useGameStore((s) => s.addToInventory);
  const loadGameState = useGameStore((s) => s.loadGameState);

  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  useEffect(() => {
    if (user?.id) {
      loadProgress(user.id);
      // Load the saved inventory first, so it does not replace what is bought here.
      loadGameState(user.id);
    }
  }, [user?.id, loadProgress, loadGameState]);

  const selected = useMemo(
    () => items.find((i) => i.id === selectedItemId) ?? items[0],
    [items, selectedItemId]
  );

  const handleBuy = () => {
    if (!selected) return;
    if (!selected.purchasable) return setMessage("This item is not for sale.");
    if (!spendCoins(selected.price)) return setMessage("Not enough coins.");

    addToInventory(toInventoryItem(selected, selected.image || DEFAULT_ITEM_IMAGE));
    setMessage(`Bought ${selected.name}!`);
  };

  const handleSelect = (id) => {
    selectItem(id);
    setMessage("");
  };

  return (
    <div className="w-full flex flex-col xl:grid xl:grid-cols-[1fr_2fr] gap-6">
      {error && (
        <Card className="xl:col-span-2 border border-red-300 text-sm text-red-600">
          {error}
        </Card>
      )}

      {selected && (
        <Card className="flex flex-col gap-6 items-center w-full h-fit">
          <div className="w-full">
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>
          </div>
          <img src={selected.image || DEFAULT_ITEM_IMAGE} className="w-64" alt={selected.name || ""} />
          <div className="w-full flex flex-col gap-3">
            <Tag label={selected.type} />

            <ProgressBar title="Flammability" value={selected.flammability} />
            <ProgressBar title="Fire Resistance" value={selected.fire_resistance} />
            <div className="flex justify-between">
              <div>Price</div>
              <div className="flex gap-2 items-center">
                <img src="/coin.png" alt="coin" />
                <p>{selected.price}</p>
              </div>
            </div>
            <div className="flex justify-between">
              <div>Your coins</div>
              <p>{coins}</p>
            </div>
          </div>
          <Button onClick={handleBuy}>Buy</Button>
          {message && <p>{message}</p>}
        </Card>
      )}

      <div className="flex flex-col gap-6">
        <Tabs defaultValue="all" className="flex flex-col gap-4">
          <TabList className="border p-3 flex flex-col gap-3 w-full">
            {SHOP_TABS.map(({ value, label }) => (
              <Tab key={value} value={value}>
                {label}
              </Tab>
            ))}
          </TabList>

          <div className="flex w-full gap-3 items-stretch">
            <Input
              LeftIcon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items..."
              className="flex-1 min-w-0"
            />
            <Button
              type="button"
              LeftIcon={Filter}
              fullWidth={false}
              variant="dark"
              className="shrink-0 whitespace-nowrap h-auto!"
            >
              Filter
            </Button>
          </div>

          {loading && items.length === 0 ? (
            <p className="text-sm text-gray-500">Loading items...</p>
          ) : (
            SHOP_TABS.map(({ value, type }) => {
              const tabItems = filterCatalogItems(items, {
                type,
                query: searchQuery,
              });

              return (
                <TabPanel key={value} value={value}>
                  <ItemGrid
                    items={tabItems}
                    selectedId={selected?.id}
                    onSelect={handleSelect}
                  />
                </TabPanel>
              );
            })
          )}
        </Tabs>
      </div>
    </div>
  );
}

export default Shop;