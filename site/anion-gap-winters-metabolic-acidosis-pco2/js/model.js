export function compute({ hco3 = 12, na = 140, cl = 104 } = {}) {
  const hc = Math.max(2, Math.min(35, Number.isFinite(Number(hco3)) ? Number(hco3) : 12));
  const sNa = Math.max(115, Number.isFinite(Number(na)) ? Number(na) : 140);
  const sCl = Math.max(80, Number.isFinite(Number(cl)) ? Number(cl) : 104);
  const expPaco2 = 1.5 * hc + 8;
  const anionGap = sNa - (sCl + hc);
  const highAg = anionGap > 12 ? 1 : 0;
  return { expPaco2, loBand: expPaco2 - 2, hiBand: expPaco2 + 2, anionGap, highAg };
}
