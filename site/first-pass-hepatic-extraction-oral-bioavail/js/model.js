export function compute({ absPct = 90, extractFrac = 0.80 } = {}) {
  const fa = Math.max(0.05, Math.min(1.0, (Number.isFinite(Number(absPct)) ? Number(absPct) : 90) / 100));
  const eh = Math.max(0.0, Math.min(0.98, Number.isFinite(Number(extractFrac)) ? Number(extractFrac) : 0.80));
  const bioavailPct = fa * (1 - eh) * 100;
  const ivEquivMult = 100 / Math.max(1, bioavailPct);
  return { bioavailPct, lostPct: 100 - bioavailPct, ivEquivMult };
}
