export function mifflinBMR(weightKg, heightCm, ageYr, isMale = true) {
  return 10 * weightKg + 6.25 * heightCm - 5 * ageYr + (isMale ? 5 : -161);
}
export function runKcal(weightKg, distKm) {
  return 1.0 * weightKg * distKm; // ~1 kcal / kg / km rule of thumb
}
export function tdee(bmr, mult = 1.375) {
  return bmr * mult;
}
