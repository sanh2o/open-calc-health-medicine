export function compute({ weightKg, serumNa, tbwPct, maxDrop24h }) {
  const wt = Math.max(30, Math.min(150, Number(weightKg)));
  const na = Math.max(142, Math.min(185, Number(serumNa)));
  const tbwFrac = Math.max(0.45, Math.min(0.65, Number(tbwPct) / 100));
  const rateCap = Math.max(4, Math.min(24, Number(maxDrop24h)));
  const tbwLiters = wt * tbwFrac;
  const freeWaterDeficitL = tbwLiters * (na / 140 - 1);
  const naExcess = na - 140;
  const safeHours = (naExcess / rateCap) * 24;
  const dripMlHr = (freeWaterDeficitL * 1000) / Math.max(1, safeHours);
  // Adrogue-Madias change in serum Na per 1 L of D5W (Na_inf = 0)
  const dropPerLiterD5w = na / (tbwLiters + 1);
  return { tbwLiters, freeWaterDeficitL, safeHours, dripMlHr, dropPerLiterD5w };
}
