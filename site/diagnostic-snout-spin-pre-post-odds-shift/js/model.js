export function compute({ sensPct, specPct, prePct }) {
  const sn = Math.max(0.01, Math.min(0.999, Number(sensPct) / 100));
  const sp = Math.max(0.01, Math.min(0.999, Number(specPct) / 100));
  const pre = Math.max(0.001, Math.min(0.99, Number(prePct) / 100));
  const lrPos = sn / (1 - sp);
  const lrNeg = (1 - sn) / sp;
  const dor = lrPos / lrNeg;
  const preOdds = pre / (1 - pre);
  const postPos = (preOdds * lrPos) / (1 + preOdds * lrPos);
  const postNeg = (preOdds * lrNeg) / (1 + preOdds * lrNeg);
  return { lrPos, lrNeg, dor, postPos, postNeg };
}
