export function compute({ ageYr = 30, pao2 = 92, paco2 = 40, patm = 760 } = {}) {
  const age = Math.max(5, Math.min(100, Number.isFinite(Number(ageYr)) ? Number(ageYr) : 30));
  const pa = Math.max(20, Number.isFinite(Number(pao2)) ? Number(pao2) : 92);
  const pc = Math.max(15, Number.isFinite(Number(paco2)) ? Number(paco2) : 40);
  const P = Math.max(300, Number.isFinite(Number(patm)) ? Number(patm) : 760);
  const pAlv = 0.21 * (P - 47) - pc / 0.8;
  const aaGrad = pAlv - pa;
  const expMax = age / 4 + 4;
  return { pAlv, aaGrad, expMax, elevated: aaGrad > expMax ? 1 : 0 };
}
