export function steadyStateFrac(halfLivesElapsed) {
  return 1 - Math.pow(2, -Math.max(0, halfLivesElapsed));
}
export function washoutFracLeft(halfLivesElapsed) {
  return Math.pow(2, -Math.max(0, halfLivesElapsed));
}
export function accumulationFactor(hlHr, intervalHr) {
  const k = Math.LN2 / Math.max(0.1, hlHr);
  return 1 / (1 - Math.exp(-k * Math.max(0.1, intervalHr)));
}
