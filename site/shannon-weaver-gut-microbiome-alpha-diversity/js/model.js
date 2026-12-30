export function compute({ speciesN = 100, domPct = 80 } = {}) {
  const N = Math.max(2, Math.round(Number.isFinite(Number(speciesN)) ? Number(speciesN) : 100));
  const p1 = Math.max(1 / N, Math.min(0.999, (Number.isFinite(Number(domPct)) ? Number(domPct) : 80) / 100));
  const pr = (1 - p1) / (N - 1);
  const H = -p1 * Math.log(p1) - (N - 1) * (pr > 0 ? pr * Math.log(pr) : 0);
  const hill1 = Math.exp(H);
  const evennessPct = (H / Math.log(N)) * 100;
  return { shannonH: H, hill1, evennessPct, maxH: Math.log(N) };
}
