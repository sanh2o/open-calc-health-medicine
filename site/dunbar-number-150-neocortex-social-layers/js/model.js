export function ringSize(k, base = 5, ratio = 3) {
  return base * Math.pow(ratio, Math.max(0, k));
}
export function minsPerPerson(hoursPerMonth, count) {
  return (Math.max(0, hoursPerMonth) * 60) / Math.max(1, count);
}
