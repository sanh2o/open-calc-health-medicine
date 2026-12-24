export function kcalPerKm(massKg, costPerKgKm) { return Math.max(0, massKg) * costPerKgKm; }
export function kcalPerHour(massKg, costPerKgKm, speedKmh) { return kcalPerKm(massKg, costPerKgKm) * speedKmh; }
