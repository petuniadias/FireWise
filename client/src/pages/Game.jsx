import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import TerrainGrid from "../components/TerrainGrid";
import Inventory from "../components/Inventory";
import { calculateGridFireRisk, applyFireThreshold } from "../utils/fireRisk";

import { WEATHER_METRICS } from "../constants/game.js";

import { useAuthStore } from "../store/useAuthStore";
import { useGameStore } from "../store/useGameStore";
import { useProgressStore } from "../store/useProgressStore";

function Game() {
  const user = useAuthStore((s) => s.user);

  const weather = useGameStore((s) => s.weather);
  const blocks = useGameStore((s) => s.blocks);
  const loading = useGameStore((s) => s.loading);
  const error = useGameStore((s) => s.error);
  const loadGameState = useGameStore((s) => s.loadGameState);
  const loadProgress = useProgressStore((s) => s.loadProgress);

  useEffect(() => {
    if (user?.id) {
      loadGameState(user.id);
      loadProgress(user.id);
    }
  }, [user?.id, loadGameState, loadProgress]);

  const { totalFireRisk, gameBlocks } = useMemo(() => {
    const risk = calculateGridFireRisk(blocks, weather);
    return {
      totalFireRisk: risk,
      gameBlocks: applyFireThreshold(blocks, risk),
    };
  }, [blocks, weather]);

  return (
    <div className="w-full flex flex-col gap-6">
      {error && (
        <Card className="border border-red-300 text-sm text-red-600">
          {error}
        </Card>
      )}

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
                {weather?.[key] ?? 0} {unit}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Link to="/shop">
        <Button variant="outlined">Store</Button>
      </Link>

      {loading && blocks.length === 0 ? (
        <Card className="text-sm text-gray-500">Loading terrain...</Card>
      ) : (
        <TerrainGrid blocks={gameBlocks} cols={5} />
      )}

      <Inventory />
    </div>
  );
}

export default Game;