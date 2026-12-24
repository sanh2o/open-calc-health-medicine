export function screenWidthM(diagIn) {
  return diagIn * 0.0254 * (16 / Math.sqrt(337));
}
export function retinaDistM(diagIn, pxW, arcmin = 1.0) {
  const pitch = screenWidthM(diagIn) / Math.max(1, pxW);
  const rad = (arcmin / 60) * Math.PI / 180;
  return pitch / (2 * Math.tan(rad / 2));
}
export function ppdAtDist(diagIn, pxW, distM) {
  const fovDeg = 2 * Math.atan(screenWidthM(diagIn) / (2 * Math.max(0.05, distM))) * 180 / Math.PI;
  return pxW / fovDeg;
}
