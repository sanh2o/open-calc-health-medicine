export function compute({ weightKg, tbsaPct, delayHrs, mlFactor }) {
  const W = Math.max(5, Number(weightKg));
  const pct = Math.max(5, Math.min(95, Number(tbsaPct)));
  const delay = Math.max(0, Math.min(6, Number(delayHrs)));
  const k = Math.max(2, Math.min(4, Number(mlFactor)));
  const totalL = (k * W * pct) / 1000;
  const firstHalfL = totalL / 2;
  const remFirstHrs = Math.max(1, 8 - delay);
  const rateFirstMlHr = (firstHalfL * 1000) / remFirstHrs;
  const rateNextMlHr = (firstHalfL * 1000) / 16;
  return { totalL, firstHalfL, rateFirstMlHr, rateNextMlHr };
}
