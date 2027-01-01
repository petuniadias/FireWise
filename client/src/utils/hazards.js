import { HAZARDS } from "../constants/game";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

// Puts a random hazard on a random empty block. A full terrain stays as it is.
export function addRandomHazard(blocks) {
  const emptyBlocks = blocks.filter((block) => !block.item);
  if (emptyBlocks.length === 0) return blocks;

  const target = pickRandom(emptyBlocks);
  const hazard = { ...pickRandom(HAZARDS), isHazard: true };

  return blocks.map((block) =>
    block.id === target.id ? { ...block, item: hazard } : block
  );
}
