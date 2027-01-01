import {
  EVENT_DELAY,
  EVENT_FIRE_RISK,
  EVENT_OPTIONS_COUNT,
  WEATHER_METRICS,
  WEATHER_VARIATION,
} from "../constants/game";
import { addRandomHazard } from "./hazards";

const clamp = (value, { min, max }) => Math.min(max, Math.max(min, value));

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const getRandomEventDelay = () =>
  EVENT_DELAY.min + Math.random() * (EVENT_DELAY.max - EVENT_DELAY.min);

// Picks an event, avoiding the previous one when there are others. The options
// are shuffled so their position doesn't give the outcome away.
export function pickRandomEvent(events, previousId) {
  const playable = events.filter((ev) => ev.options.length === EVENT_OPTIONS_COUNT);
  const fresh = playable.filter((ev) => ev.id !== previousId);
  const [event] = shuffle(fresh.length > 0 ? fresh : playable);

  return event ? { ...event, options: shuffle(event.options) } : null;
}

// Moves the temporary event risk one step back towards 0
export const fadeEventRisk = (risk) => risk - Math.sign(risk);

// Returns the game state changed by an event option. Supported keys:
//   fire_risk, humidity, wind, temperature: amount to add (or subtract)
//   hazards: how many hazards to add, or to clear when negative
// Coins are in the progress store, so they are not handled here.
export function applyConsequence({ weather, blocks, eventFireRisk }, consequence = {}) {
  const nextWeather = { ...weather };
  for (const [key, limits] of Object.entries(WEATHER_VARIATION)) {
    nextWeather[key] = clamp(weather[key] + (consequence[key] ?? 0), limits);
  }

  const hazards = consequence.hazards ?? 0;
  let nextBlocks = blocks;
  for (let i = 0; i < hazards; i++) nextBlocks = addRandomHazard(nextBlocks);

  if (hazards < 0) {
    let toClear = -hazards;
    nextBlocks = blocks.map((block) =>
      block.item?.isHazard && toClear-- > 0 ? { ...block, item: null } : block
    );
  }

  return {
    weather: nextWeather,
    blocks: nextBlocks,
    eventFireRisk: clamp(eventFireRisk + (consequence.fire_risk ?? 0), EVENT_FIRE_RISK),
  };
}

const EFFECTS = [
  { key: "coins", label: "Coins", unit: "" },
  { key: "fire_risk", label: "Fire risk", unit: "%" },
  { key: "hazards", label: "Hazards on the terrain", unit: "" },
  ...WEATHER_METRICS,
];

// Readable list of what an option changes, e.g. ["Coins +10", "Fire risk -5%"]
export function describeConsequence(consequence = {}) {
  return EFFECTS.filter(({ key }) => consequence[key]).map(
    ({ key, label, unit }) =>
      `${label} ${consequence[key] > 0 ? "+" : ""}${consequence[key]}${unit}`
  );
}
