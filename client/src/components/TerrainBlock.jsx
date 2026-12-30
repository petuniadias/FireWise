import { allowDrop, getDroppedItemId } from "../utils/dragAndDrop";

function TerrainBlock({ onFire = false, onDropItem, children = null }) {
  return (
    <div
      onDragOver={allowDrop}
      onDrop={(e) => {
        const itemId = getDroppedItemId(e);
        if (itemId && onDropItem) onDropItem(itemId);
      }}
      className={`relative aspect-square w-full border border-primary flex items-center justify-center overflow-hidden ${
        onFire ? "bg-yellow-300 ring-2 ring-inset ring-orange-500" : ""
      }`}
    >
      {children}
      {onFire && (
        <img
          src="/fire.png"
          alt="Fire"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      )}
    </div>
  );
}

export default TerrainBlock;