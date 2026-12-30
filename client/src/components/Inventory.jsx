import { useGameStore } from "../store/useGameStore";
import { startItemDrag } from "../utils/dragAndDrop";

const MIN_SLOTS = 5;

function Inventory() {
  const inventory = useGameStore((s) => s.inventory);
  const emptySlots = Math.max(0, MIN_SLOTS - inventory.length);

  return (
    <div>
      <div className="flex flex-col gap-3 border border-primary p-3">
        <h5>Inventory</h5>

        <div className="grid grid-cols-5 gap-2">
          {inventory.map((item) => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => startItemDrag(e, item.id)}
              className="relative aspect-square border border-primary rounded cursor-grab flex items-center justify-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-3/4 h-3/4 object-contain pointer-events-none"
              />
              <span className="absolute bottom-0 right-1 text-xs">x{item.quantity}</span>
            </div>
          ))}

          {Array.from({ length: emptySlots }, (_, i) => (
            <div key={`empty-${i}`} className="aspect-square border border-primary/30 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventory;