export function jetLagDays(zones, dir = 'east', eastRate = 1.0, westRate = 1.5) {
  const z = Math.max(0, Math.min(12, Math.abs(zones)));
  const r = dir === 'east' ? eastRate : westRate;
  return z / Math.max(0.2, r);
}
export function eastPenaltyDays(zones) {
  return jetLagDays(zones, 'east') - jetLagDays(zones, 'west');
}
