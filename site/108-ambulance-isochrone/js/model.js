export function coverageModel(arch, { targetMin = 20, detourFactor = 0.72, availPct = 0.85 } = {}) {
  const driveMin = Math.max(0, targetMin - arch.dispatch_min);
  const rawKm = (arch.speed_kmh * driveMin) / 60;
  const radiusKm = rawKm * detourFactor;
  const oneBaseKm2 = Math.PI * radiusKm * radiusKm;
  const effBases = arch.bases * availPct;
  const totalCoveredKm2 = effBases * oneBaseKm2;
  const coveragePct = Math.min(100, (totalCoveredKm2 / arch.area_km2) * 100);
  const neededBases = Math.ceil(arch.area_km2 / Math.max(0.1, oneBaseKm2 * availPct));
  return { ...arch, driveMin, radiusKm, oneBaseKm2, effBases, coveragePct, neededBases, baseGap: Math.max(0, neededBases - arch.bases) };
}
export function summarizeArchetypes(list, opts = {}) {
  return list.map((a) => coverageModel(a, opts));
}
