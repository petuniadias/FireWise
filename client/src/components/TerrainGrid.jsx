import TerrainBlock from "./TerrainBlock";

function TerrainGrid({ blocks = 50, cols = 5 }) {
  const n_blocks = blocks ?? 50;
  const n_col = cols ?? 5;

  return(
    
    <div 
      style={{ gridTemplateColumns: `repeat(${n_col}, minmax(0, 1fr))` }}
      className="grid w-full"
    >
      {Array.from({ length: n_blocks }).map((_, index) => (
        <TerrainBlock />
      ))}

    </div>
  )
}

export default TerrainGrid;