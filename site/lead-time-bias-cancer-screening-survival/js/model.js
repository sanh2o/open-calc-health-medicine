export function compute({ medianYr, leadTimeYr, trueBenefitYr }) {
  const M = Math.max(0.4, Number(medianYr));
  const L = Math.max(0, Math.min(5.0, Number(leadTimeYr)));
  const B = Math.max(0, Math.min(4.0, Number(trueBenefitYr)));
  const lam = Math.LN2 / M;
  const baselineSurv5 = Math.exp(-lam * 5);
  const trueSurv5 = Math.exp(-lam * Math.max(0, 5 - B));
  const apparentSurv5 = Math.exp(-lam * Math.max(0, 5 - L - B));
  const illusionGain = apparentSurv5 - trueSurv5;
  return { baselineSurv5, trueSurv5, apparentSurv5, illusionGain };
}
