export function pathwayRisk(p, { speedFactor = 1.0, extraDelayMin = 0 } = {}) {
  const totalMin = (p.travel_min / Math.max(0.4, speedFactor)) + p.triage_min + extraDelayMin;
  const effTotalMin = totalMin + p.stockout_prob * 60; // expected referral bounce if out of stock
  const overtimeMin = Math.max(0, effTotalMin - 120);
  // Illustrative logistic mortality odds scaling sharply past 120 min
  const caseFatalityPct = Math.min(45, 1.5 + 32 / (1 + Math.exp(-(effTotalMin - 180) / 45)));
  return { ...p, totalMin, effTotalMin, overtimeMin, withinWindow: effTotalMin <= 120, caseFatalityPct };
}
export function summarizePathways(pathways, opts = {}) {
  return pathways.map((p) => pathwayRisk(p, opts));
}
