export function compute({ freqHz, lengthMm }) {
  const f = Math.max(20, Math.min(20000, Number(freqHz)));
  const L = Math.max(25, Math.min(40, Number(lengthMm)));
  // Greenwood (1990) human constants: A=165.4 Hz, a=2.1/L (normalized), k=0.88
  const xFrac = Math.log10(f / 165.4 + 0.88) / 2.1;
  const xApexMm = Math.max(0, Math.min(L, xFrac * L));
  const distFromBaseMm = L - xApexMm;
  const pctFromBase = (distFromBaseMm / L) * 100;
  return { xApexMm, distFromBaseMm, pctFromBase, octavesAbove100: Math.log2(f / 100) };
}
