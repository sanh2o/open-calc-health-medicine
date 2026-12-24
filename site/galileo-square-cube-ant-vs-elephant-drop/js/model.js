export function terminalV(lenM, rhoBody = 1000, cd = 0.8) {
  const g = 9.81, rhoAir = 1.225;
  // Characteristic cube/sphere-equivalent factor L_eff = 0.35 * lenM for mass/area ratio
  return Math.sqrt((2 * rhoBody * 0.35 * Math.max(0.0001, lenM) * g) / (rhoAir * Math.max(0.1, cd)));
}
export function impactJPerKg(lenM, rhoBody = 1000, cd = 0.8) {
  const v = terminalV(lenM, rhoBody, cd);
  return 0.5 * v * v;
}
