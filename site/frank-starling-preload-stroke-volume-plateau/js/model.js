export function compute({ edpMmHg = 12, contractility = 1.0 } = {}) {
  const p = Math.max(1, Math.min(35, Number(edpMmHg) || 12));
  const c = Math.max(0.3, Math.min(1.6, Number(contractility) || 1.0));
  const svMax = 95 * c;
  const k50 = 6.0;
  const svMl = (svMax * p) / (p + k50);
  const coLpm = (svMl * 75) / 1000; // at 75 bpm
  const slopeMlPerMmHg = (svMax * k50) / Math.pow(p + k50, 2);
  return { svMl, coLpm, slopeMlPerMmHg, pctCap: (svMl / svMax) * 100 };
}
