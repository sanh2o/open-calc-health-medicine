export function deltaTC(tSec, wPerKg, cJkgK = 3500) {
  return (Math.max(0, wPerKg) * Math.max(0, tSec)) / cJkgK;
}
export function timeToLimitS(wPerKg, riseLimitC = 2.1, cJkgK = 3500) {
  return (riseLimitC * cJkgK) / Math.max(1, wPerKg);
}
