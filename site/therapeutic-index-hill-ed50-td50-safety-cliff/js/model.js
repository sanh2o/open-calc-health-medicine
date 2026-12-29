export function compute({ tiRatio, hillSlope, targetEffPct }) {
  const ti = Math.max(1.2, Math.min(100, Number(tiRatio)));
  const n = Math.max(0.6, Math.min(6.0, Number(hillSlope)));
  const pe = Math.max(0.50, Math.min(0.98, Number(targetEffPct) / 100));
  const effOdds = pe / (1 - pe);
  // Dose in multiples of ED50 required to reach target efficacy pe
  const doseOverEd50 = Math.pow(effOdds, 1 / n);
  // Toxicity fraction at that exact therapeutic dose: D^n / (TD50^n + D^n) = effOdds / (TI^n + effOdds)
  const toxAtTarget = effOdds / (Math.pow(ti, n) + effOdds);
  // Certain Safety Factor = TD01 / ED99 = TI / 99^(2/n)
  const certainSafetyFactor = ti / Math.pow(99, 2 / n);
  // Therapeutic margin between ED90 and TD10: TD10 / ED90 = TI / 9^(2/n)
  const marginTd10Ed90 = ti / Math.pow(9, 2 / n);
  return { doseOverEd50, toxAtTarget, certainSafetyFactor, marginTd10Ed90 };
}
