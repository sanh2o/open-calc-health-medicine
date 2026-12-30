export function compute({ timing = 2, dechallenge = 1, rechallenge = 0, altCause = 2 } = {}) {
  const t = Math.max(-1, Math.min(2, Number.isFinite(Number(timing)) ? Number(timing) : 2));
  const d = Math.max(0, Math.min(2, Number.isFinite(Number(dechallenge)) ? Number(dechallenge) : 1));
  const r = Math.max(-1, Math.min(2, Number.isFinite(Number(rechallenge)) ? Number(rechallenge) : 0));
  const a = Math.max(-1, Math.min(2, Number.isFinite(Number(altCause)) ? Number(altCause) : 2));
  const basePrior = (t === 0 && d === 0 && r === 0 && a === 0) ? 0 : 1 + (d === 2 ? 1 : 0); // +1 prior report
  const total = Math.max(-4, Math.min(13, t + d + r + a + basePrior));
  const classCode = total >= 9 ? 4 : total >= 5 ? 3 : total >= 1 ? 2 : 1;
  return { total, classCode, maxPossible: 13, pctOfMax: ((total + 4) / 17) * 100 };
}
