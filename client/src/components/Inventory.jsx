import TerrainGrid from "./TerrainGrid";

function Inventory() {
  return(
    <div>
      <div className="flex flex-col gap-3 border border-primary p-3">
        <h5>Inventory</h5>
        <TerrainGrid blocks={5} cols={5}/>
      </div>

    </div>
  );
}

export default Inventory;