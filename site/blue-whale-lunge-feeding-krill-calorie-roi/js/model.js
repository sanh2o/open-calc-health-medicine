export function lungeGainMJ(densityKgM3, gulpM3 = 70, mjPerKg = 4.3) {
  return Math.max(0, densityKgM3) * gulpM3 * mjPerKg;
}
export function lungeROI(densityKgM3, gulpM3 = 70, costMJ = 4.0) {
  return lungeGainMJ(densityKgM3, gulpM3) / Math.max(0.5, costMJ);
}
