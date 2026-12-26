export function rawHitPct(r0) {
  return r0 <= 1 ? 0 : (1 - 1 / r0) * 100;
}
export function criticalCoveragePct(r0, ve) {
  if (r0 <= 1) return 0;
  return rawHitPct(r0) / Math.max(0.01, ve);
}
export function effectiveR(r0, coverage, ve) {
  return r0 * (1 - Math.min(1, Math.max(0, coverage)) * Math.min(1, Math.max(0, ve)));
}
