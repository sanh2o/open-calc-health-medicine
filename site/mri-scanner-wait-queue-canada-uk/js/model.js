export function mriClearance(d, hrsWk, { scanners = d.scanners } = {}) {
  const capWk = scanners * hrsWk * d.scans_hr;
  const netWk = capWk - d.demand_wk;
  const wksToHalve = netWk > 0 ? (d.backlog / 2) / netWk : Infinity;
  const utilPct = (d.demand_wk / Math.max(1, capWk)) * 100;
  return { hrsWk, scanners, capWk, netWk, wksToHalve, utilPct };
}
