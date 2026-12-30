export function compute({ mu = 0.19, thickCm = 10 } = {}) {
  const m = Math.max(0, Number(mu));
  const x = Math.max(1, Number(thickCm) || 10);
  const muWater = 0.190; // cm^-1 approx at ~70 keV effective CT energy
  const muAir = 0.0002;
  const hu = 1000 * ((m - muWater) / (muWater - muAir));
  const transPct = Math.exp(-m * x) * 100;
  const absorbedPct = 100 - transPct;
  return { hu: hu === 0 ? 0 : hu, transPct, absorbedPct, relWater: m / muWater };
}
