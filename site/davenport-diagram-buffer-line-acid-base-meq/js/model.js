export function compute({ bloodPh = 7.40, bufferSlope = 25 } = {}) {
  const ph = Math.max(6.9, Math.min(7.7, Number(bloodPh) || 7.4));
  const beta = Math.max(10, Math.min(40, Number(bufferSlope) || 25)); // mEq/L per pH unit
  const hco3 = 24 - beta * (ph - 7.40);
  // Solve Henderson-Hasselbalch for PaCO2: pH = 6.1 + log10(HCO3 / (0.03 * PaCO2))
  const paCo2 = hco3 / (0.03 * Math.pow(10, ph - 6.1));
  const deltaHco3 = hco3 - 24;
  return { hco3, paCo2, deltaHco3: deltaHco3 === 0 ? 0 : deltaHco3, pco2Ratio: paCo2 / 40 };
}
