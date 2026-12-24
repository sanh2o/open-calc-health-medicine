export function jumpG(hM, strokeM) {
  return Math.max(0, hM) / Math.max(1e-5, strokeM);
}
export function launchMs(hM, strokeM) {
  const v = Math.sqrt(2 * 9.81 * Math.max(0.001, hM));
  return ((2 * Math.max(1e-5, strokeM)) / v) * 1000;
}
export function launchMsSpeed(hM) {
  return Math.sqrt(2 * 9.81 * Math.max(0, hM));
}
