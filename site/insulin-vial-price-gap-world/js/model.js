export function insulinStats(c, { cogs = 3.60, vialsYr = 24 } = {}) {
  const multVsCogs = c.usd / cogs;
  const annualUsd = c.usd * vialsYr;
  const marginPct = ((c.usd - cogs) / c.usd) * 100;
  return { ...c, multVsCogs, annualUsd, marginPct };
}
