export function compute({ tensionMn = 10, radiusUm = 50 } = {}) {
  const T = Math.max(2, Number.isFinite(Number(tensionMn)) ? Number(tensionMn) : 10) / 1000; // N/m
  const r = Math.max(10, Number.isFinite(Number(radiusUm)) ? Number(radiusUm) : 50) * 1e-6; // m
  const pressPa = (2 * T) / r;
  const pressCmH2o = pressPa / 98.0665;
  const pressMmHg = pressPa / 133.322;
  return { pressCmH2o, pressMmHg, pressPa };
}
