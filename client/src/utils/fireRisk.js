export function calculateFireRisk({ humidity, wind, temperature}) {
  let fireRisk = 0;

  const tempThreshold = 20;
  const windThreshold = 10;
  const humidityThreshold = 40;

  if (tempThreshold > temperature) {
    const tempDiff = temperature - tempThreshold;
    fireRisk += tempDiff;
  }

  if (windThreshold > wind) {
    const windDiff = wind - windThreshold;
    fireRisk += windDiff;
  }

  if (humidityThreshold > humidity) {
    const humidityDiff = temperature - humidityThreshold;
    fireRisk += humidityDiff;
  }

  return fireRisk

}

export function calculateBlockFireRisk(item, weather) {
  const itemRisk = item?.fire_risk ?? 0;
  const weatherRisk = weather ? calculateFireRisk(weather) : 0;

  return Math.max(0, Math.min(100, itemRisk + weatherRisk))
}