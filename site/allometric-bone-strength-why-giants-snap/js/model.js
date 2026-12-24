export function isoStressRatio(s) {
  return Math.max(0.01, s);
}
export function reqLegFactor(s) {
  return Math.pow(Math.max(0.01, s), 1.5);
}
export function weightFactor(s) {
  return Math.pow(Math.max(0.01, s), 3);
}
