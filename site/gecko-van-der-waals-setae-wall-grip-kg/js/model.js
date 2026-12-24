export function minPadCm2(massKg, stressNCm2 = 10) {
  return (Math.max(0, massKg) * 9.81) / Math.max(1, stressNCm2);
}
export function maxHoldKg(areaCm2, stressNCm2 = 10) {
  return (Math.max(0, areaCm2) * stressNCm2) / 9.81;
}
