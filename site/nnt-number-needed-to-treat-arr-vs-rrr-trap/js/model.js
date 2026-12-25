export function trialMetrics(cer, rrr) {
  const eer = cer * (1 - rrr);
  const arr = cer - eer;
  const nnt = arr > 0 ? 1 / arr : Infinity;
  return { cer, eer, rrr, arr, nnt };
}
