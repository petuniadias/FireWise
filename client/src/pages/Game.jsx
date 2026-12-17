import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import TerrainGrid from "../components/TerrainGrid";
import Inventory from "../components/Inventory";

import { Wind, Droplet, Sun } from "lucide-react";

import { Link } from "react-router-dom";


function Game() {

  return (
    <div className="w-full flex flex-col gap-6">
      
      <Card className="flex flex-col gap-6">
        <ProgressBar value ={50}></ProgressBar>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between">
            <div className="flex items-center gap-3">
              <Droplet></Droplet>
              <div>Humidity</div>
            </div>
            <div>35%</div>
          </div>
          <div className="flex justify-between">
            <div className="flex items-center gap-3">
              <Wind></Wind>
              <div>Wind</div>
            </div>
            <div>15 km/h</div>
          </div>
          <div className="flex justify-between">
            <div className="flex items-center gap-3"> 
              <Sun></Sun>
              <div>Temperature</div>
            </div>
            <div>20 ºC</div>
          </div>
        </div>
      </Card>

      <Link to="/shop">
        <Button variant="outlined">Store</Button>
      </Link>

      <TerrainGrid />

      <Inventory />
    </div>
  );
}

export default Game;