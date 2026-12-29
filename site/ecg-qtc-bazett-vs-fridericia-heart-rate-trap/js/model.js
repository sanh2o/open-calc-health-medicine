export function compute({ qtMs, hrBpm }) {
  const qt = Math.max(220, Math.min(600, Number(qtMs)));
  const hr = Math.max(35, Math.min(160, Number(hrBpm)));
  const rrSec = 60 / hr;
  const qtcBazett = qt / Math.sqrt(rrSec);
  const qtcFridericia = qt / Math.cbrt(rrSec);
  const qtcFramingham = qt + 154 * (1 - rrSec);
  const qtcHodges = qt + 1.75 * (hr - 60);
  const bazettBiasMs = qtcBazett - qtcFridericia;
  return { rrSec, qtcBazett, qtcFridericia, qtcFramingham, qtcHodges, bazettBiasMs };
}
