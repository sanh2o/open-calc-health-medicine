export function compute({ qtMs = 330, hrBpm = 110 } = {}) {
  const qt = Math.max(200, Number.isFinite(Number(qtMs)) ? Number(qtMs) : 330);
  const hr = Math.max(30, Math.min(180, Number.isFinite(Number(hrBpm)) ? Number(hrBpm) : 110));
  const rr = 60 / hr;
  const bazettMs = qt / Math.sqrt(rr);
  const fridericiaMs = qt / Math.cbrt(rr);
  const biasMs = bazettMs - fridericiaMs;
  return { bazettMs, fridericiaMs, biasMs, rrSec: rr };
}
