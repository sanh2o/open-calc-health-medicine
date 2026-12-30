export function compute({ strokeMl = 70, comp = 1.75, diastolic = 80 } = {}) {
  const sv = Math.max(30, Number.isFinite(Number(strokeMl)) ? Number(strokeMl) : 70);
  const c = Math.max(0.4, Number.isFinite(Number(comp)) ? Number(comp) : 1.75);
  const dbp = Math.max(40, Number.isFinite(Number(diastolic)) ? Number(diastolic) : 80);
  const pulseMmHg = sv / c;
  const sbp = dbp + pulseMmHg;
  const map = dbp + pulseMmHg / 3;
  return { pulseMmHg, sbp, map, stiffIndex: 1 / c };
}
