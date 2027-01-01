import { useEffect, useMemo } from "react";
import Card from "../components/ui/Card";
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
import { useAuthStore } from "../store/useAuthStore";
import { useGameStore } from "../store/useGameStore";

function Game() {
  // The game only starts once the onboarding is finished
  const started = useAuthStore((s) => Boolean(s.user?.onboarded));
  const weather = useGameStore((s) => s.weather);
  const blocks = useGameStore((s) => s.blocks);
  const eventFireRisk = useGameStore((s) => s.eventFireRisk);
  const updateWeather = useGameStore((s) => s.updateWeather);
  const spawnHazard = useGameStore((s) => s.spawnHazard);

  useEffect(() => {
    if (!started) return;
    const timer = setInterval(updateWeather, WEATHER_UPDATE_INTERVAL);
    return () => clearInterval(timer);
  }, [started, updateWeather]);

  useEffect(() => {
    if (!started) return;
    const timer = setInterval(spawnHazard, HAZARD_SPAWN_INTERVAL);
    return () => clearInterval(timer);
  }, [started, spawnHazard]);

  const { totalFireRisk, gameBlocks } = useMemo(() => {
    const risk = calculateGridFireRisk(blocks, weather, eventFireRisk);
    return {
      totalFireRisk: risk,
      gameBlocks: applyFireThreshold(blocks, risk),
    };
  }, [blocks, weather, eventFireRisk]);

  return (
    <div className="w-full flex flex-col gap-6 pb-36 md:pb-0 md:h-full">
      <Card className="shrink-0 flex flex-col gap-3">
        <ProgressBar value={totalFireRisk} />
        <div className="flex flex-col md:flex-row md:flex-wrap md:justify-between gap-3">
          {WEATHER_METRICS.map(({ key, label, unit, Icon }) => (
            <div key={key} className="flex justify-between items-center gap-2">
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

      <div className="md:flex-1 md:min-h-40 md:[container-type:size]">
        <TerrainGrid blocks={gameBlocks} />
      </div>

      <Inventory />

      {started && <RandomEvent />}
    </div>
  );
}

export default Game;