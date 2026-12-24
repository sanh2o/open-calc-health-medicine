export function brainStressKpa(gForce, brainMm, rho = 1040) {
  return (rho * (gForce * 9.81) * (Math.max(1, brainMm) / 1000)) / 1000;
}
export function equivGForHuman(gForce, brainMm, humanMm = 110) {
  return gForce * (brainMm / humanMm);
}
