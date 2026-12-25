// Steady-state concentration curve for repeated bolus interval tau = 24/k
export function timeAboveMicPct(dosesPerDay, totalDailyMg = 1500, halfLifeHr = 1.5, mic = 4, vdL = 20) {
  const tau = 24 / dosesPerDay;
  const k = Math.LN2 / Math.max(0.2, halfLifeHr);
  const dose = totalDailyMg / dosesPerDay;
  const c0 = dose / vdL;
  const cPeak = c0 / (1 - Math.exp(-k * tau));
  if (cPeak <= mic) return 0;
  const tAbove = Math.log(cPeak / mic) / k;
  return Math.min(100, (tAbove / tau) * 100);
}
export function peakConc(dosesPerDay, totalDailyMg = 1500, halfLifeHr = 1.5, vdL = 20) {
  const tau = 24 / dosesPerDay;
  const k = Math.LN2 / Math.max(0.2, halfLifeHr);
  return (totalDailyMg / dosesPerDay / vdL) / (1 - Math.exp(-k * tau));
}
