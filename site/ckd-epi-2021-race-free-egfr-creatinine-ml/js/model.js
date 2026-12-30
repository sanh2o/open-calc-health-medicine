export function compute({ scr = 0.9, ageYr = 45, female = 0 } = {}) {
  const c = Math.max(0.3, Math.min(8.0, Number.isFinite(Number(scr)) ? Number(scr) : 0.9));
  const age = Math.max(18, Math.min(100, Number.isFinite(Number(ageYr)) ? Number(ageYr) : 45));
  const isF = Number(female) >= 0.5 ? 1 : 0;
  const kappa = isF ? 0.7 : 0.9;
  const alpha = isF ? -0.241 : -0.302;
  const mult = isF ? 1.012 : 1.0;
  const ratio = c / kappa;
  const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.200) * Math.pow(0.9938, age) * mult;
  const stageCode = egfr >= 90 ? 1 : egfr >= 60 ? 2 : egfr >= 45 ? 3 : egfr >= 30 ? 4 : 5;
  return { egfr, stageCode, ratio };
}
