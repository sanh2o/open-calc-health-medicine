export function compute({ r0, presympPct, isolationPct }) {
  const R0 = Math.max(0.5, Number(r0));
  const theta = Math.max(0, Math.min(0.85, Number(presympPct) / 100));
  const eps = Math.max(0, Math.min(1.0, Number(isolationPct) / 100));
  // Effective reproduction number under symptomatic isolation fraction eps
  const rEff = R0 * (1 - eps * (1 - theta));
  // Unstoppable reproduction floor even at 100% instant symptomatic isolation
  const rFloor = R0 * theta;
  // Minimum isolation coverage needed for R_eff < 1 (>1.0 means mathematically impossible)
  const critIso = R0 <= 1 ? 0 : (1 - 1 / R0) / Math.max(0.01, 1 - theta);
  return { rEff, rFloor, critIso, containable: rFloor < 1 ? 1 : 0 };
}
