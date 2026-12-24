export function standExtraKcal(hours, deltaPerMin = 0.15) {
  return Math.max(0, hours) * 60 * deltaPerMin;
}
export function annualKgEquiv(kcalPerDay, workdays = 250) {
  return (Math.max(0, kcalPerDay) * workdays) / 7700;
}
