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

// Images
export const DEFAULT_ITEM_IMAGE = "/fire.png";
export const DEFAULT_CHARACTER = "/character.svg";

export const MAX_QUIZ_COINS = 50;

