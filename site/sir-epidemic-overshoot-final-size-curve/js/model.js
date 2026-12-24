export function herdThreshold(r0) {
  return r0 <= 1 ? 0 : 1 - 1 / r0;
}
export function sirFinalSize(r0) {
  if (r0 <= 1) return 0;
  let z = 0.8;
  for (let i = 0; i < 60; i++) z = 1 - Math.exp(-r0 * z);
  return z;
}
export function sirOvershoot(r0) {
  return Math.max(0, sirFinalSize(r0) - herdThreshold(r0));
}
