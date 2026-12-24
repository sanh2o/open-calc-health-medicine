export function jndStep(base, k) {
  return Math.max(0, base) * Math.max(0, k);
}
export function jndCount(I, I0, k) {
  if (I <= I0 || I0 <= 0 || k <= 0) return 0;
  return Math.log(I / I0) / Math.log(1 + k);
}
