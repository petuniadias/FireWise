import { Wind, Droplet, Sun } from "lucide-react";

// Grid
export const TOTAL_BLOCKS = 50;
export const GRID_COLS = 5;

// Fire
export const FIRE_THRESHOLD = 80;

export const WEATHER_THRESHOLDS = {
  temperature: 20, // °C
  wind: 10,        // km/h
  humidity: 40,    // %
};

export const WEATHER_METRICS = [
  { key: "humidity", label: "Humidity", unit: "%", Icon: Droplet },
  { key: "wind", label: "Wind", unit: "km/h", Icon: Wind },
  { key: "temperature", label: "Temperature", unit: "°C", Icon: Sun },
];

export const DEFAULT_WEATHER = {
  humidity: 50,
  wind: 20,
  temperature: 25,
};

export const WEATHER_UPDATE_INTERVAL = 5000; // ms

// Limits and maximum change per update
export const WEATHER_VARIATION = {
  humidity: { min: 15, max: 90, maxStep: 4 },
  wind: { min: 0, max: 40, maxStep: 3 },
  temperature: { min: 10, max: 40, maxStep: 1 },
};

export const HAZARD_SPAWN_INTERVAL = 8000; // ms

// Things the player has to clear from the terrain.
// fire_risk is averaged over the whole grid: 100 on one of 50 blocks adds 2%.
export const HAZARDS = [
  { id: "cigarette", name: "Lit cigarette butt", image: "/cigarette.png", fire_risk: 100 },
  { id: "dry-leaves", name: "Dry leaves", image: "/dry-leaves.png", fire_risk: 50 },
];

// Random events: a new one appears after a random delay between these two
export const EVENT_DELAY = { min: 30000, max: 60000 }; // ms
export const EVENT_OPTIONS_COUNT = 3;

// Limits for the temporary fire risk left by events. It fades by 1 on each weather update.
export const EVENT_FIRE_RISK = { min: -20, max: 30 };

// Images
export const DEFAULT_ITEM_IMAGE = "/fire.png";
export const DEFAULT_CHARACTER = "/character.png";

export const MAX_QUIZ_COINS = 50;

