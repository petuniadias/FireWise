import TerrainBlock from "./TerrainBlock";
import { useGameStore } from "../store/useGameStore";

function TerrainGrid({ blocks = 50 }) {
  const placeItem = useGameStore((s) => s.placeItem);
  const removeHazard = useGameStore((s) => s.removeHazard);
  const items = Array.isArray(blocks)
    ? blocks
    : Array.from({ length: blocks ?? 50 }, (_, index) => ({ id: index }));

  // Mobile: 5 columns. Desktop: 10 columns x 5 rows, as large as the parent's
  // width and height allow (the parent must be a size container).
  return (
    <div
      className="grid grid-cols-5 md:grid-cols-10 w-full md:w-[min(100cqw,200cqh)] mx-auto border-t border-l border-primary *:border-t-0 *:border-l-0 *:border-r *:border-b *:border-primary"
    >
      {items.map((block, index) => (
        <TerrainBlock
          key={block?.id ?? index}
          onFire={Boolean(block?.onFire)}
          onDropItem={(itemId) => {
            if (block?.id != null && !block.item) placeItem(block.id, itemId);
          }}
        >
          {block?.item?.isHazard && (
            <button
              type="button"
              onClick={() => removeHazard(block.id)}
              aria-label={`Remove ${block.item.name}`}
              title={`Remove ${block.item.name}`}
              className="w-full h-full flex items-center justify-center cursor-pointer"
            >
              <img
                src={block.item.image}
                alt=""
                className="w-3/4 h-3/4 object-contain pointer-events-none"
              />
            </button>
          )}
          {block?.item && !block.item.isHazard && (
            <img
              src={block.item.image}
              alt={block.item.name}
              className="w-3/4 h-3/4 object-contain pointer-events-none"
            />
          )}
        </TerrainBlock>
      ))}
    </div>
  );
}

export default TerrainGrid;