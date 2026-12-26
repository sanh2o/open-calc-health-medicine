export function ppvPct(prevPct, sens = 0.99, spec = 0.99) {
  const p = prevPct / 100;
  const tp = sens * p;
  const fp = (1 - spec) * (1 - p);
  return tp + fp > 0 ? (tp / (tp + fp)) * 100 : 0;
}
export function falsePosPerTruePos(prevPct, sens = 0.99, spec = 0.99) {
  const p = prevPct / 100;
  const tp = sens * p;
  const fp = (1 - spec) * (1 - p);
  return tp > 0 ? fp / tp : Infinity;
}
export function npvPct(prevPct, sens = 0.99, spec = 0.99) {
  const p = prevPct / 100;
  const tn = spec * (1 - p);
  const fn = (1 - sens) * p;
  return tn + fn > 0 ? (tn / (tn + fn)) * 100 : 100;
}
