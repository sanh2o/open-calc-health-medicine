export function compute({ fractions, dosePerFrac, alphaBeta }) {
  const n = Math.max(1, Math.round(Number(fractions)));
  const d = Math.max(0.5, Number(dosePerFrac));
  const ab = Math.max(1, Number(alphaBeta));
  const totalGy = n * d;
  const bedGy = totalGy * (1 + d / ab);
  const eqd2Gy = bedGy / (1 + 2 / ab);
  const multVsTotal = bedGy / totalGy;
  return { totalGy, bedGy, eqd2Gy, multVsTotal };
}
