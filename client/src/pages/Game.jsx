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

      <RandomEvent />
    </div>
  );
}

export default Game;