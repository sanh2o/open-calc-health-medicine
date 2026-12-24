export function eelVolts(nSeries, cellV = 0.15) {
  return Math.max(0, nSeries) * cellV;
}
export function eelAmps(nSeries, rWater = 600, rInt = 200) {
  return eelVolts(nSeries) / Math.max(10, rWater + rInt);
}
export function eelPowerW(nSeries, rWater = 600, rInt = 200) {
  const i = eelAmps(nSeries, rWater, rInt);
  return i * i * rWater;
}
