export function pressureBar(depthM) {
  return 1 + Math.max(0, depthM) / 10;
}
export function n2TensionBar(depthM, fN2 = 0.79) {
  return pressureBar(depthM) * fN2;
}
export function tissueSaturation(depthM, bottomMin, halfTimeMin = 20, fN2 = 0.79) {
  const p0 = n2TensionBar(0, fN2);
  const pTarget = n2TensionBar(depthM, fN2);
  return p0 + (pTarget - p0) * (1 - Math.pow(2, -bottomMin / Math.max(1, halfTimeMin)));
}
