export function compute({ prevPct = 0.1, sensPct = 99, specPct = 99 } = {}) {
  const prev = Math.max(0.00005, Math.min(0.8, (Number.isFinite(Number(prevPct)) ? Number(prevPct) : 0.1) / 100));
  const sens = Math.max(0.5, Math.min(0.9999, (Number.isFinite(Number(sensPct)) ? Number(sensPct) : 99) / 100));
  const spec = Math.max(0.5, Math.min(0.9999, (Number.isFinite(Number(specPct)) ? Number(specPct) : 99) / 100));
  const tp = prev * sens;
  const fp = (1 - prev) * (1 - spec);
  const ppvPct = (tp / (tp + fp)) * 100;
  return { ppvPct, falseAlarmPct: 100 - ppvPct, posPer10k: (tp + fp) * 10000 };
}
