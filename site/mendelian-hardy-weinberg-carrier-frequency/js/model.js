export function compute({ incidencePerM, popK }) {
  const q2 = Math.max(1e-7, Math.min(0.25, Number(incidencePerM) / 1e6));
  const q = Math.sqrt(q2);
  const p = 1 - q;
  const carrierFrac = 2 * p * q;
  const carriersToAffected = carrierFrac / q2;
  const oneInCarriers = 1 / Math.max(1e-9, carrierFrac);
  return { qPct: q * 100, carrierPct: carrierFrac * 100, carriersToAffected, oneInCarriers, expectedCarriers: carrierFrac * popK * 1000 };
}
