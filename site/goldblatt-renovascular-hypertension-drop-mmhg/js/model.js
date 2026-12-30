export function compute({ stenosisPct = 60, mapMmHg = 100 } = {}) {
  const s = Math.max(0, Math.min(0.88, (Number(stenosisPct) || 0) / 100));
  const map = Math.max(60, Number(mapMmHg) || 100);
  // Series circuit: normal conduit artery holds 2% of total renal resistance, kidney bed holds 98%
  const rArtery = 0.02 / Math.pow(1 - s, 4);
  const rBed = 0.98;
  const rTotal = rArtery + rBed;
  const flowPct = (1 / rTotal) * 100;
  const distalMmHg = map * (rBed / rTotal);
  const dropMmHg = map - distalMmHg;
  return { distalMmHg, dropMmHg, flowPct, resMult: Math.pow(1 - s, -4) };
}
