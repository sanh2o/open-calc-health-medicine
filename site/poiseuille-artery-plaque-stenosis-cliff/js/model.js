export function flowFraction(stenosisPct) {
  const rRatio = Math.max(0.01, 1 - stenosisPct / 100);
  return Math.pow(rRatio, 4);
}
export function resistanceMultiplier(stenosisPct) {
  return 1 / flowFraction(stenosisPct);
}
