export function growthRateR(r0, tgDays) {
  return Math.log(Math.max(1e-6, r0)) / Math.max(0.2, tgDays);
}
export function doublingDays(r0, tgDays) {
  if (r0 <= 1) return Infinity;
  return (tgDays * Math.LN2) / Math.log(r0);
}
export function casesAfterDays(i0, r0, tgDays, days) {
  return i0 * Math.exp(growthRateR(r0, tgDays) * days);
}
