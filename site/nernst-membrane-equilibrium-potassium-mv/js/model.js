export function compute({ outMm = 5, inMm = 140, valence = 1 } = {}) {
  const cOut = Math.max(0.0001, Number.isFinite(Number(outMm)) ? Number(outMm) : 5);
  const cIn = Math.max(0.0001, Number.isFinite(Number(inMm)) ? Number(inMm) : 140);
  const z = Math.max(1, Math.min(2, Math.round(Number.isFinite(Number(valence)) ? Number(valence) : 1)));
  // Exact (RT/F)*ln(10) at 310.15 K (37 C) = 61.54 mV
  const slopeMv = 61.54 / z;
  const eMv = slopeMv * Math.log10(cOut / cIn);
  return { eMv, absMv: Math.abs(eMv), ratio: cOut / cIn };
}
