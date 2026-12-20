export function markupLadder(m, { stripsPerYr = 36 } = {}) {
  const jaMult = m.jan_aushadhi / m.cost_floor;
  const tgMult = m.trade_generic / m.cost_floor;
  const brandMult = m.brand_mrp / m.cost_floor;
  const brandVsJa = m.brand_mrp / m.jan_aushadhi;
  const annualSavingRs = (m.brand_mrp - m.jan_aushadhi) * stripsPerYr;
  const marketingMarginSharePct = ((m.brand_mrp - m.jan_aushadhi) / m.brand_mrp) * 100;
  return { ...m, jaMult, tgMult, brandMult, brandVsJa, annualSavingRs, marketingMarginSharePct };
}
export function summarizeMolecules(list, opts = {}) {
  return list.map((m) => markupLadder(m, opts));
}
