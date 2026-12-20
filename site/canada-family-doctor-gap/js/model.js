export function doctorGap(provinces, { panelSize = 1250, gradsPerYr = 1400 } = {}) {
  const rows = provinces.map((p) => {
    const fteNeeded = p.unattached_k * 1000 / Math.max(400, panelSize);
    const unattachedPct = (p.unattached_k * 1000 / (p.pop_m * 1e6)) * 100;
    return { ...p, fteNeeded, unattachedPct };
  });
  const totalUnattachedM = rows.reduce((a, r) => a + r.unattached_k, 0) / 1000;
  const totalFte = rows.reduce((a, r) => a + r.fteNeeded, 0);
  const netGradYears = totalFte / Math.max(100, gradsPerYr);
  return { rows, totalUnattachedM, totalFte, netGradYears };
}
