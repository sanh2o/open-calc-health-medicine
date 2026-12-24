export function wakeMin(bedMin, nCycles, cycleMin = 90, onsetMin = 15) {
  const total = bedMin + Math.max(0, onsetMin) + Math.max(1, nCycles) * Math.max(60, cycleMin);
  return ((Math.round(total) % 1440) + 1440) % 1440;
}
export function sleepInertiaScore(asleepMin, cycleMin = 90) {
  const phase = ((asleepMin % cycleMin) + cycleMin) % cycleMin / cycleMin;
  return 0.5 * (1 - Math.cos(2 * Math.PI * phase));
}
export function fmtClock(min) {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}
