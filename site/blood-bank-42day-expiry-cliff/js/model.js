export function expiryRate(p, { shelfOverride = null } = {}) {
  const s = shelfOverride !== null ? shelfOverride : p.shelf_days;
  const stockTarget = p.demand_day * p.buffer_days;
  const cv = 1 / Math.sqrt(Math.max(0.2, p.demand_day * s));
  const effRatio = s / Math.max(1, p.buffer_days);
  const wastePct = Math.min(48, Math.max(0.4, (cv * 18) / Math.sqrt(Math.max(0.3, effRatio))));
  return { ...p, s, stockTarget, cv, wastePct };
}
