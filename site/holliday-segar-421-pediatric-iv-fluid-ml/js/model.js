export function compute({ weightKg = 20 } = {}) {
  const w = Math.max(1, Math.min(120, Number(weightKg) || 20));
  const rateMlHr = w <= 10 ? 4 * w : (w <= 20 ? 40 + 2 * (w - 10) : 60 + 1 * (w - 20));
  const dailyMl = rateMlHr * 24;
  const mlPerKgHr = rateMlHr / w;
  return { rateMlHr, dailyLiters: dailyMl / 1000, dailyMl, mlPerKgHr };
}
