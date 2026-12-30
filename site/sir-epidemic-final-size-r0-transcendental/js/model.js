export function compute({ r0 = 2.5 } = {}) {
  const R = Math.max(0.1, Math.min(12, Number.isFinite(Number(r0)) ? Number(r0) : 2.5));
  let z = 0;
  if (R > 1.0) {
    z = 0.8;
    for (let i = 0; i < 40; i++) {
      z = 1 - Math.exp(-R * z);
    }
  }
  const hitPct = R > 1 ? (1 - 1 / R) * 100 : 0;
  const finalPct = z * 100;
  const overshootPp = Math.max(0, finalPct - hitPct);
  return { finalPct, hitPct, overshootPp, untouchedPct: 100 - finalPct };
}
