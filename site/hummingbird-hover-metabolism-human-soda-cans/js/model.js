export function equivKcal(ratePerKg, massKg = 70) {
  return Math.max(0, ratePerKg) * Math.max(1, massKg);
}
export function sodaCans(kcal, perCan = 140) {
  return Math.max(0, kcal) / Math.max(10, perCan);
}
