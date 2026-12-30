export function compute({ age = 70, doubleYr = 8.0 } = {}) {
  const x = Math.max(20, Math.min(110, Number(age) || 70));
  const mrrt = Math.max(5, Math.min(14, Number(doubleYr) || 8));
  const A = 0.0004; // Makeham age-independent extrinsic risk/yr
  const beta = Math.log(2) / mrrt;
  const agingHazard = 0.00004 * Math.exp(beta * x);
  const totalHazard = A + agingHazard;
  const annDeathPct = (1 - Math.exp(-totalHazard)) * 100;
  const agingSharePct = (agingHazard / totalHazard) * 100;
  return { annDeathPct, agingSharePct, beta, hazardPer1k: totalHazard * 1000 };
}
