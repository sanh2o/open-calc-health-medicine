export function rxnHeatKJkg(wtPct, dhKJmol = 203) {
  const moles = ((Math.max(0, wtPct) / 100) * 1000) / 34.015;
  return moles * dhKJmol;
}
export function sprayTempC(wtPct, t0 = 25) {
  const q = rxnHeatKJkg(wtPct);
  return Math.min(100, t0 + q / 4.184);
}
export function boilFracPct(wtPct, t0 = 25) {
  const qSensible = (100 - t0) * 4.184;
  const excess = rxnHeatKJkg(wtPct) - qSensible;
  return excess <= 0 ? 0 : Math.min(100, (excess / 2257) * 100);
}
