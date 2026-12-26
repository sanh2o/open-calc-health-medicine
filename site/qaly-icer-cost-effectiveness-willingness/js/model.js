export function qalyGain(yearsAdded, qolWeight) {
  return Math.max(0, yearsAdded) * Math.min(1, Math.max(0, qolWeight));
}
export function icerUsdPerQaly(deltaCost, yearsAdded, qolWeight) {
  const dq = qalyGain(yearsAdded, qolWeight);
  return dq > 0 ? deltaCost / dq : Infinity;
}
export function maxFairPrice(yearsAdded, qolWeight, wtpThreshold = 50000) {
  return qalyGain(yearsAdded, qolWeight) * wtpThreshold;
}
