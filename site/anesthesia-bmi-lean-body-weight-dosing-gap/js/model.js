export function bmi(kg, hM) {
  return kg / Math.pow(Math.max(0.5, hM), 2);
}
export function janmaLbwMale(kg, hM) {
  const b = bmi(kg, hM);
  return (9270 * kg) / (6680 + 216 * b);
}
export function janmaLbwFemale(kg, hM) {
  const b = bmi(kg, hM);
  return (9270 * kg) / (8780 + 244 * b);
}
export function tbwOverdosePct(kg, hM, refKg = 70) {
  const dosePerLbw = kg / janmaLbwMale(kg, hM);
  const refRatio = refKg / janmaLbwMale(refKg, hM);
  return (dosePerLbw / refRatio - 1) * 100;
}
