export function compute({ qb, qd, k0a }) {
  const Qb = Math.max(50, Number(qb));
  const Qd = Math.max(100, Number(qd));
  const K0A = Math.max(100, Number(k0a));
  const Z = K0A * (1 / Qb - 1 / Qd);
  let K;
  if (Math.abs(Qb - Qd) < 1e-6) {
    K = Qb * K0A / (Qb + K0A);
  } else {
    const ez = Math.exp(Z);
    K = Qb * (ez - 1) / (ez - Qb / Qd);
  }
  const extractionFrac = K / Qb;
  const maxPossible = Math.min(Qb, Qd);
  return { clearance: K, extractionFrac, maxPossible, headroomFrac: 1 - K / maxPossible };
}
