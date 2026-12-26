export function mifflinBmr(weightKg, heightCm, ageYr, male = true) {
  return 10 * weightKg + 6.25 * heightCm - 5 * ageYr + (male ? 5 : -161);
}
export function kcalDayToWatts(kcalDay) {
  return (kcalDay * 4184) / 86400;
}
export function tdeeKcal(weightKg, heightCm, ageYr, male, mult) {
  return mifflinBmr(weightKg, heightCm, ageYr, male) * mult;
}
