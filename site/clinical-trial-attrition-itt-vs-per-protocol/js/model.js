export function compute({ controlCurePct, trueLiftPts, nonRespDropPct }) {
  const pC = Math.max(0.10, Math.min(0.85, Number(controlCurePct) / 100));
  const lift = Math.max(-0.25, Math.min(0.40, Number(trueLiftPts) / 100));
  const d = Math.max(0, Math.min(0.80, Number(nonRespDropPct) / 100));
  const pT = Math.max(0.05, Math.min(0.95, pC + lift));
  // 1,000 patients randomized to treatment arm: pT cured, (1-pT) non-responders; d of non-responders drop out
  const totalDropoutFrac = (1 - pT) * d;
  const completerFrac = 1 - totalDropoutFrac;
  const ppTreatRate = pT / completerFrac;
  const ppApparentLift = ppTreatRate - pC;
  const biasInflation = ppApparentLift - (pT - pC);
  return { ittTreatRate: pT, ppTreatRate, totalDropoutFrac, ppApparentLift, biasInflation };
}
