export function psaUnitEconomics(d, utilPct, { tariffRs = null, amcLakh = null } = {}) {
  const tr = tariffRs ?? d.tariff_rs;
  const amc = (amcLakh ?? d.annual_amc_lakh) * 1e5;
  const maxM3Yr = (d.plant_lpm * 60 * 8760) / 1000;
  const actualM3Yr = Math.max(100, maxM3Yr * utilPct);
  const powerRsM3 = (d.power_kw * tr) / (d.plant_lpm * 60 / 1000);
  const fixedAmcRsM3 = amc / actualM3Yr;
  const opexRsM3 = powerRsM3 + fixedAmcRsM3;
  const beatsLmo = opexRsM3 < d.lmo_rs_per_m3;
  return { utilPct: utilPct * 100, actualM3Yr, powerRsM3, fixedAmcRsM3, opexRsM3, beatsLmo, ratioVsLmo: opexRsM3 / d.lmo_rs_per_m3 };
}
export function summarizeUtilizations(d, opts = {}) {
  return d.utilizations.map((u) => psaUnitEconomics(d, u, opts));
}
