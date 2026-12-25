// NIOSH 1991 Revised Lifting Equation (ideal LC = 23 kg, HM = 25 / H_cm clamped <= 1)
export function nioshHM(horizCm) {
  return Math.min(1.0, 25 / Math.max(25, horizCm));
}
export function nioshRwlKg(horizCm, vertCm = 75, asymDeg = 0) {
  const hm = nioshHM(horizCm);
  const vm = Math.max(0.5, 1 - 0.003 * Math.abs(vertCm - 75));
  const am = Math.max(0.5, 1 - 0.0032 * asymDeg);
  return 23 * hm * vm * am;
}
export function spineCompressionN(loadKg, horizCm, leverCm = 5.0) {
  const loadN = loadKg * 9.80665;
  const muscleN = loadN * (horizCm / Math.max(2, leverCm));
  return loadN + muscleN; // static L5/S1 approximation (excluding upper body)
}
