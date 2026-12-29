export function compute({ outMm, inMm, valence, tempC }) {
  const co = Math.max(1e-6, Number(outMm));
  const ci = Math.max(1e-6, Number(inMm));
  const z = Number(valence) || 1;
  const T = Number(tempC) + 273.15;
  const R = 8.314462618, F = 96485.33212;
  const nernstFactorMv = (R * T * Math.LN10 / F) * 1000;
  const eqMv = (nernstFactorMv / z) * Math.log10(co / ci);
  const ratio = co / ci;
  // Electric field across a 5 nm lipid bilayer (MV/m)
  const fieldMvPerM = Math.abs(eqMv) / 5.0; // mV / nm = MV / m
  return { eqMv, nernstFactorMv, ratio, fieldMvPerM };
}
