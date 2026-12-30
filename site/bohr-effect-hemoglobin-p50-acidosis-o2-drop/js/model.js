export function compute({ bloodPh = 7.40, tissuePo2 = 35 } = {}) {
  const ph = Math.max(6.8, Math.min(7.8, Number(bloodPh) || 7.4));
  const po2 = Math.max(10, Math.min(100, Number(tissuePo2) || 35));
  const n = 2.8;
  // Classic Bohr coefficient: d(log10(P50))/d(pH) = -0.48
  const p50 = 26.8 * Math.pow(10, -0.48 * (ph - 7.40));
  const satAt = (p) => Math.pow(p, n) / (Math.pow(p, n) + Math.pow(p50, n)) * 100;
  const lungSatPct = satAt(95);
  const tissueSatPct = satAt(po2);
  const unloadedPct = Math.max(0, lungSatPct - tissueSatPct);
  return { p50, lungSatPct, tissueSatPct, unloadedPct };
}
