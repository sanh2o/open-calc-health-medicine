export function bayesPpv(prevPct, { sens = 0.99, spec = 0.99 } = {}) {
  const p = prevPct / 100;
  const tp = sens * p;
  const fp = (1 - spec) * (1 - p);
  const ppvPct = (tp / Math.max(1e-12, tp + fp)) * 100;
  const fdrPct = 100 - ppvPct;
  return { prevPct, tpPer10k: tp * 10000, fpPer10k: fp * 10000, ppvPct, fdrPct };
}
