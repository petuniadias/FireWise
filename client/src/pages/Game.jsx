import { useMemo } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import TerrainGrid from "../components/TerrainGrid";
import Inventory from "../components/Inventory";
import { calculateGridFireRisk, applyFireThreshold } from "../utils/fireRisk";

import { WEATHER_METRICS } from "../constants/game.js";
import { Link } from "react-router-dom";

import { useGameStore } from "../store/useGameStore";

function Game() {
  const weather = useGameStore((s) => s.weather);
  const blocks = useGameStore((s) => s.blocks);

  const { totalFireRisk, gameBlocks } = useMemo(() => {
    const risk = calculateGridFireRisk(blocks, weather);
    return {
      totalFireRisk: risk,
      gameBlocks: applyFireThreshold(blocks, risk),
    };
  }, [blocks, weather]);

  return (
    <div className="w-full flex flex-col gap-6">
      <Card className="flex flex-col gap-6">
        <ProgressBar value={totalFireRisk} />
        <div className="flex flex-col gap-3">
          {WEATHER_METRICS.map(({ key, label, unit, Icon }) => (
            <div key={key} className="flex justify-between">
              <div className="flex items-center gap-3">
                <Icon />
                <div>{label}</div>
              </div>
              <div>
                {weather[key]} {unit}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Link to="/shop">
        <Button variant="outlined">Store</Button>
      </Link>

      <TerrainGrid blocks={gameBlocks} cols={5} />

      <Inventory />
    </div>
  );
}

export default Game;