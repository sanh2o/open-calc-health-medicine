export function diveKmh(massKg, cdaM2, rho = 1.225) {
  const vt = Math.sqrt((2 * Math.max(0.1, massKg) * 9.81) / (Math.max(0.2, rho) * Math.max(0.0005, cdaM2)));
  return vt * 3.6;
}
export function diveMach(massKg, cdaM2, rho = 1.225) {
  return (diveKmh(massKg, cdaM2, rho) / 3.6) / 343;
}
