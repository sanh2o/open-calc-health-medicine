export function massCoverageNeeded(r0, eff = 0.95) {
  if (r0 <= 1) return 0;
  return (1 - 1 / r0) / Math.max(0.01, eff);
}
export function rEffective(r0, coverage, eff = 0.95) {
  return r0 * (1 - Math.min(1, Math.max(0, coverage)) * eff);
}
