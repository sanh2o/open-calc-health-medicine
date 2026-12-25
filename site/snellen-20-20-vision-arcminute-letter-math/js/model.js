export function letterHeightMm(distM, denomFt, numFt = 20) {
  const angleDeg = (5 / 60) * (denomFt / numFt);
  return 2 * distM * 1000 * Math.tan(((angleDeg / 2) * Math.PI) / 180);
}
export function logMAR(denomFt, numFt = 20) {
  return Math.log10(denomFt / numFt);
}
export function decimalAcuity(denomFt, numFt = 20) {
  return numFt / denomFt;
}
