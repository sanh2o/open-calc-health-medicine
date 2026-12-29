export function compute({ meanGlucoseMgDl, rbcLifeDays, recent30dDeltaMgDl }) {
  const gBase = Math.max(70, Math.min(350, Number(meanGlucoseMgDl)));
  const rbc = Math.max(40, Math.min(160, Number(rbcLifeDays)));
  const d30 = Math.max(-100, Math.min(120, Number(recent30dDeltaMgDl)));
  // Last 30 days account for ~50% of glycation signal vs prior 90 days
  const effGlucose = Math.max(60, gBase + 0.50 * d30);
  // Nathan ADAG equation: eAG = 28.7 * A1c - 46.7  =>  trueA1c = (g + 46.7) / 28.7
  const trueA1cPct = (effGlucose + 46.7) / 28.7;
  // Non-enzymatic glycation above ~2.2% baseline scales proportionally with RBC survival time / 120d
  const measuredA1cPct = 2.2 + (trueA1cPct - 2.2) * (rbc / 120);
  const a1cBiasPts = measuredA1cPct - trueA1cPct;
  const impliedEagMgDl = Math.max(50, 28.7 * measuredA1cPct - 46.7);
  return { effGlucose, trueA1cPct, measuredA1cPct, a1cBiasPts, impliedEagMgDl };
}
