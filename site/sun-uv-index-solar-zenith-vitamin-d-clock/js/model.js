export function airMass(elevDeg) {
  const rad = (Math.max(3, Math.min(90, elevDeg)) * Math.PI) / 180;
  return 1 / Math.sin(rad);
}
export function shadowRatio(elevDeg) {
  const rad = (Math.max(1, Math.min(89.9, elevDeg)) * Math.PI) / 180;
  return 1 / Math.tan(rad);
}
export function uvIndexProxy(elevDeg, clearPeakUv = 11) {
  // Beer-Lambert ozone attenuation proxy for erythemally weighted UV
  const rad = (Math.max(0, Math.min(90, elevDeg)) * Math.PI) / 180;
  if (elevDeg <= 0) return 0;
  const m = 1 / Math.sin(Math.max(0.08, rad));
  const tau = 0.85; // effective erythemal optical depth proxy
  return clearPeakUv * Math.sin(rad) * Math.exp(-tau * (m - 1));
}
