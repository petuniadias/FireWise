import { FIRE_THRESHOLD, WEATHER_THRESHOLDS } from "../constants/game";

export function calculateWeatherFireRisk({ humidity = 50, wind = 0, temperature = 20 } = {}) {
  let fireRisk = 0;

  const tempThreshold = WEATHER_THRESHOLDS.temperature;
  const windThreshold = WEATHER_THRESHOLDS.wind;
  const humidityThreshold = WEATHER_THRESHOLDS.humidity;

  if (temperature > tempThreshold) {
    fireRisk += temperature - tempThreshold;
  }

  if (wind > windThreshold) {
    fireRisk += wind - windThreshold;
  }

  if (humidity < humidityThreshold) {
    fireRisk += humidityThreshold - humidity;
  }

  return Math.max(0, fireRisk);
}

export function calculateBlockFireRisk(block) {
  const item = block?.item ?? block;
  if (!item) return 0;
  return Number(item.fire_risk ?? item.risk ?? 0);
}

export function calculateGridFireRisk(blocks = [], weather, eventRisk = 0) {
  const weatherRisk = weather ? calculateWeatherFireRisk(weather) : 0;
  const blocksRisk =
    Array.isArray(blocks) && blocks.length > 0
      ? blocks.reduce(
        (sum, block) => sum + Number(block?.fire_risk ?? 0) + calculateBlockFireRisk(block?.item),
        0
      ) / blocks.length
      : 0;

  return parseInt(Math.max(0, Math.min(100, weatherRisk + blocksRisk + eventRisk)));
}

export function applyFireThreshold(blocks, totalRisk, threshold = FIRE_THRESHOLD) {
  if (totalRisk < threshold) return blocks;
  return blocks.map((block) => ({ ...block, onFire: true }));
}

export function getItemFireRisk(item) {
  return Number(item?.flammability ?? 0) - Number(item?.fire_resistance ?? 0);
}