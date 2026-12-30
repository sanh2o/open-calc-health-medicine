export function compute({ pressMmHg = 120, radiusCm = 2.5, wallCm = 1.0 } = {}) {
  const P = Math.max(40, Number.isFinite(Number(pressMmHg)) ? Number(pressMmHg) : 120);
  const r = Math.max(1.2, Number.isFinite(Number(radiusCm)) ? Number(radiusCm) : 2.5);
  const h = Math.max(0.3, Number.isFinite(Number(wallCm)) ? Number(wallCm) : 1.0);
  const stressIdx = (P * r) / (2 * h); // mmHg (dimensionless ratio r/h)
  const stressKpa = stressIdx * 0.133322;
  const vsNormalPct = (stressIdx / 150) * 100;
  return { stressIdx, stressKpa, vsNormalPct, rhRatio: r / h };
}
