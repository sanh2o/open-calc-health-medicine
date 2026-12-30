export function compute({ nHalf = 5, halfLifeHr = 24 } = {}) {
  const n = Math.max(0.5, Math.min(10, Number.isFinite(Number(nHalf)) ? Number(nHalf) : 5));
  const th = Math.max(1, Number.isFinite(Number(halfLifeHr)) ? Number(halfLifeHr) : 24);
  const ssPct = (1 - Math.pow(0.5, n)) * 100;
  const gapPct = 100 - ssPct;
  const daysElapsed = (n * th) / 24;
  return { ssPct, gapPct, daysElapsed };
}
