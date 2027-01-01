import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { useGameStore } from "../store/useGameStore";
import { startItemDrag } from "../utils/dragAndDrop";

const MIN_SLOTS = 5;

function Inventory() {
  const inventory = useGameStore((s) => s.inventory);
  const emptySlots = Math.max(0, MIN_SLOTS - inventory.length);

  return (
    <div className="fixed inset-x-0 bottom-0 z-10 bg-surface md:static md:shrink-0">
      <div className="flex flex-col gap-3 border border-primary p-3">
        <div className="flex items-center justify-between gap-3">
          <h5>Inventory</h5>
          <Link to="/shop">
            <Button variant="outlined" fullWidth={false}>Store</Button>
          </Link>
        </div>

        <div className="flex gap-2 overflow-x-auto">
          {inventory.map((item) => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => startItemDrag(e, item.id)}
              className="relative size-14 shrink-0 border border-primary rounded cursor-grab flex items-center justify-center"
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
            <div key={`empty-${i}`} className="size-14 shrink-0 border border-primary/30 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventory;