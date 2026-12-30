export function compute({ biliMgDl = 2.0, albGDl = 3.5, inr = 1.5, ascites = 1, enceph = 1 } = {}) {
  const b = Number(biliMgDl) || 1.2;
  const a = Number(albGDl) || 4.0;
  const i = Number(inr) || 1.2;
  const pBili = b < 2 ? 1 : (b <= 3 ? 2 : 3);
  const pAlb = a > 3.5 ? 1 : (a >= 2.8 ? 2 : 3);
  const pInr = i < 1.7 ? 1 : (i <= 2.3 ? 2 : 3);
  const pAsc = Math.max(1, Math.min(3, Math.round(Number(ascites) || 1)));
  const pEnc = Math.max(1, Math.min(3, Math.round(Number(enceph) || 1)));
  const score = pBili + pAlb + pInr + pAsc + pEnc;
  const surv1YrPct = score <= 6 ? 100 : (score <= 9 ? 81 : 45);
  const classNum = score <= 6 ? 1 : (score <= 9 ? 2 : 3);
  return { score, classNum, surv1YrPct, labPts: pBili + pAlb + pInr };
}
