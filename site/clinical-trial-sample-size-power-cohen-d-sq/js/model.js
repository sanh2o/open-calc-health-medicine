export function sampleSizePerArm(d, zAlpha = 1.95996, zBeta = 0.84162) {
  const num = 2 * Math.pow(zAlpha + zBeta, 2);
  return num / Math.pow(Math.max(0.01, d), 2);
}
export function totalTrialN(d, zAlpha = 1.95996, zBeta = 0.84162) {
  return 2 * Math.ceil(sampleSizePerArm(d, zAlpha, zBeta));
}
