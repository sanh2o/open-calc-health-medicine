// Standard mammalian/squid rough rules of thumb:
// Unmyelinated: v ≈ 1.12 * sqrt(d_um) m/s (squid 500 um -> ~25 m/s)
// Myelinated: v ≈ 6.0 * d_um m/s (Hursh's law, 20 um -> ~120 m/s)
export function axonSpeedMs(diamUm, myelinated = true) {
  return myelinated ? 6.0 * diamUm : 1.12 * Math.sqrt(Math.max(0.01, diamUm));
}
export function travelMs(distM, diamUm, myelinated = true) {
  return (distM / Math.max(0.1, axonSpeedMs(diamUm, myelinated))) * 1000;
}
