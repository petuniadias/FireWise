import { WEATHER_VARIATION } from "../constants/game";

// Each value moves a small random amount from where it was, within its limits,
// so the weather drifts gradually instead of jumping around.
export function getNextWeather(weather) {
  const next = { ...weather };

  for (const [key, { min, max, maxStep }] of Object.entries(WEATHER_VARIATION)) {
    const change = Math.floor(Math.random() * (2 * maxStep + 1)) - maxStep;
    next[key] = Math.min(max, Math.max(min, weather[key] + change));
  }

  return next;
}
