export function lrPlus(sens, spec) {
  return sens / Math.max(1e-6, 1 - spec);
}
export function lrMinus(sens, spec) {
  return (1 - sens) / Math.max(1e-6, spec);
}
export function postTestProb(preProb, lr) {
  const preOdds = preProb / Math.max(1e-9, 1 - preProb);
  const postOdds = preOdds * lr;
  return postOdds / (1 + postOdds);
}
