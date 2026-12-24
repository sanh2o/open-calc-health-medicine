export function sodiumLossMg(lPerHr, hours, mgPerL = 900) {
  return Math.max(0, lPerHr) * Math.max(0, hours) * Math.max(0, mgPerL);
}
export function saltGrams(naMg) { return Math.max(0, naMg) / 393.4; }
