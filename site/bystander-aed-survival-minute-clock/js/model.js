export function survOdds(d, mins, { withCpr = false } = {}) {
  const rate = withCpr ? d.decay_cpr : d.decay_no_cpr;
  const surv = Math.max(2, d.base_surv_pct - rate * Math.max(0, mins - 1));
  const lostVs1m = d.base_surv_pct - surv;
  return { mins, surv, lostVs1m, rate };
}
