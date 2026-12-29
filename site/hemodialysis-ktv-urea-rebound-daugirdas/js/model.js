export function compute({ urrPct, sessionHr, ufRatioPct }) {
  const urr = Math.max(0.30, Math.min(0.88, Number(urrPct) / 100));
  const R = 1 - urr; // C_post / C_pre
  const t = Math.max(1.5, Math.min(8.0, Number(sessionHr)));
  const uf = Math.max(0, Math.min(0.10, Number(ufRatioPct) / 100));
  // Daugirdas II second-generation single-pool Kt/V
  const spKtV = -Math.log(Math.max(0.02, R - 0.008 * t)) + (4 - 3.5 * R) * uf;
  // Daugirdas-Schneditz arterial-access two-compartment equilibrated Kt/V
  const eKtV = spKtV - 0.6 * (spKtV / t) + 0.03;
  const reboundLoss = Math.max(0, spKtV - eKtV);
  const reboundPct = reboundLoss / Math.max(0.01, spKtV);
  return { spKtV, eKtV, reboundLoss, reboundPct };
}
