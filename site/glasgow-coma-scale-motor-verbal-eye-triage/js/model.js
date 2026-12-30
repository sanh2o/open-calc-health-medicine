export function compute({ eye = 4, verbal = 5, motor = 6 } = {}) {
  const E = Math.max(1, Math.min(4, Math.round(Number.isFinite(Number(eye)) ? Number(eye) : 4)));
  const V = Math.max(1, Math.min(5, Math.round(Number.isFinite(Number(verbal)) ? Number(verbal) : 5)));
  const M = Math.max(1, Math.min(6, Math.round(Number.isFinite(Number(motor)) ? Number(motor) : 6)));
  const total = E + V + M;
  const severityCode = total >= 13 ? 1 : total >= 9 ? 2 : 3; // 1=mild, 2=mod, 3=severe
  const motorSharePct = (M / total) * 100;
  return { total, severityCode, motorSharePct, airwayAlert: total <= 8 ? 1 : 0 };
}
