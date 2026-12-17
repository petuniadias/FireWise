import { TabsProvider } from "../context/TabsContext";
import { useTabs } from "../hooks/useTabs";

export function Tabs({ defaultValue, value, onValueChange, children, className = "" }) {
  return (
    <TabsProvider
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
    >
      <div className={className}>{children}</div>
    </TabsProvider>
  );
}

export function TabList({ children, className = "" }) {
  return (
    <div role="tablist" className={className}>
      {children}
    </div>
  );
}

export function Tab({ value, children, className = "" }) {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => setActiveTab(value)}
      className={`p-3 w-full border cursor-pointer transition-colors ${
        isActive
          ? "border-primary text-primary"
          : "border-gray-300 text-gray-500"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function TabPanel({ value, children, className = "" }) {
  const { activeTab } = useTabs();
  if (activeTab !== value) return null;

  return (
    <div role="tabpanel" className={className}>
      {children}
    </div>
  );
}