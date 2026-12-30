export function compute({ vo2MlMin = 250, caO2 = 200, cvO2 = 150 } = {}) {
  const vo2 = Math.max(50, Number.isFinite(Number(vo2MlMin)) ? Number(vo2MlMin) : 250);
  const ca = Math.max(80, Number.isFinite(Number(caO2)) ? Number(caO2) : 200);
  const cv = Math.max(10, Math.min(ca - 5, Number.isFinite(Number(cvO2)) ? Number(cvO2) : 150));
  const avDiff = ca - cv; // mL O2 / L blood
  const coLpm = vo2 / avDiff;
  const extractPct = (avDiff / ca) * 100;
  return { coLpm, avDiff, extractPct, dailyKLiters: coLpm * 1.44 };
}
