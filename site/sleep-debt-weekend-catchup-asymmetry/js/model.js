export function weeklySleepNet(wkH, wkndH = 10, targetH = 8) {
  return 5 * (wkH - targetH) + 2 * (wkndH - targetH);
}
export function monthlyDeficit(wkH, wkndH = 10, targetH = 8) {
  return Math.min(0, weeklySleepNet(wkH, wkndH, targetH)) * 4.33;
}
