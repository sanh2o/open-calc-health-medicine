export function hillSaturation(po2MmHg, p50 = 26.8, n = 2.7) {
  const p = Math.max(0, po2MmHg);
  const pn = Math.pow(p, n);
  return pn / (pn + Math.pow(p50, n));
}
