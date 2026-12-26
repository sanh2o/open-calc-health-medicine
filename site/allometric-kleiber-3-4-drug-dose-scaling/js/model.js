export function kleiberRelativeRate(massKg) {
  return Math.pow(Math.max(1e-6, massKg), 0.75);
}
export function dosePerKgRatioVsHuman(massKg, humanKg = 70) {
  return Math.pow(Math.max(1e-6, massKg) / humanKg, -0.25);
}
export function humanEquivDoseMgKg(animalDoseMgKg, animalKg, humanKg = 70) {
  return animalDoseMgKg * Math.pow(animalKg / humanKg, 0.25);
}
