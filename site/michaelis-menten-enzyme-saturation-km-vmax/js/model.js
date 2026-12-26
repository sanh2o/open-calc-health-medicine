export function mmVelocity(s, vMax = 100, km = 10) {
  return (vMax * Math.max(0, s)) / (Math.max(1e-9, km) + Math.max(0, s));
}
export function mmClearance(s, vMax = 100, km = 10) {
  // Apparent clearance = v / S = V_max / (K_m + S)
  return vMax / (Math.max(1e-9, km) + Math.max(0, s));
}
export function mmSaturationPct(s, km = 10) {
  return (Math.max(0, s) / (Math.max(1e-9, km) + Math.max(0, s))) * 100;
}
