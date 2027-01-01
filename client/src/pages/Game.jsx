import { useEffect, useMemo } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import TerrainGrid from "../components/TerrainGrid";
import Inventory from "../components/Inventory";
import RandomEvent from "../components/RandomEvent";
import { calculateGridFireRisk, applyFireThreshold } from "../utils/fireRisk";

import {
  HAZARD_SPAWN_INTERVAL,
  WEATHER_METRICS,
  WEATHER_UPDATE_INTERVAL,
} from "../constants/game.js";
import { Link } from "react-router-dom";

import { useGameStore } from "../store/useGameStore";

function Game() {
  const weather = useGameStore((s) => s.weather);
  const blocks = useGameStore((s) => s.blocks);
  const eventFireRisk = useGameStore((s) => s.eventFireRisk);
  const updateWeather = useGameStore((s) => s.updateWeather);
  const spawnHazard = useGameStore((s) => s.spawnHazard);

  useEffect(() => {
    const timer = setInterval(updateWeather, WEATHER_UPDATE_INTERVAL);
    return () => clearInterval(timer);
  }, [updateWeather]);

  useEffect(() => {
    const timer = setInterval(spawnHazard, HAZARD_SPAWN_INTERVAL);
    return () => clearInterval(timer);
  }, [spawnHazard]);

  const { totalFireRisk, gameBlocks } = useMemo(() => {
    const risk = calculateGridFireRisk(blocks, weather, eventFireRisk);
    return {
      totalFireRisk: risk,
      gameBlocks: applyFireThreshold(blocks, risk),
    };
  }, [blocks, weather, eventFireRisk]);

  return (
    <div className="w-full flex flex-col gap-4 pb-32 md:pb-0 md:h-full">
      <div className="flex flex-col md:flex-row gap-4 shrink-0">
        <Card className="flex-1 min-w-0 flex flex-col gap-3 md:p-4">
          <ProgressBar value={totalFireRisk} />
          <div className="flex flex-col md:flex-row md:flex-wrap md:justify-between gap-3">
            {WEATHER_METRICS.map(({ key, label, unit, Icon }) => (
              <div key={key} className="flex justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon />
                  <div className="md:max-lg:sr-only">{label}</div>
                </div>
                <div>
                  {weather[key]} {unit}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Link to="/shop" className="md:w-28">
          <Button variant="outlined" className="h-full">Store</Button>
        </Link>
      </div>

      <div className="md:flex-1 md:min-h-40 md:[container-type:size]">
        <TerrainGrid blocks={gameBlocks} />
      </div>

      <Inventory />

      <RandomEvent />
    </div>
  );
}

export default Game;