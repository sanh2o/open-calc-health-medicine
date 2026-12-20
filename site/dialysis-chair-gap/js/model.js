export function dialysisCapacity(d, shiftsDay, daysWk, { patientsK = null, machinesK = null, sessionsWk = null } = {}) {
  const pts = (patientsK ?? d.patients_k) * 1000;
  const mach = (machinesK ?? d.installed_machines_k) * 1000;
  const spw = sessionsWk ?? d.sessions_per_wk;
  const demandSessionsWk = pts * spw;
  const supplySessionsWk = mach * shiftsDay * daysWk;
  const coveragePct = Math.min(100, (supplySessionsWk / Math.max(1, demandSessionsWk)) * 100);
  const gapSessionsWk = Math.max(0, demandSessionsWk - supplySessionsWk);
  const neededMachinesK = Math.ceil(demandSessionsWk / Math.max(1, shiftsDay * daysWk)) / 1000;
  const shortfallK = Math.max(0, neededMachinesK - (machinesK ?? d.installed_machines_k));
  return { shiftsDay, daysWk, demandSessionsWk, supplySessionsWk, coveragePct, gapSessionsWk, neededMachinesK, shortfallK };
}
export function summarizeShifts(d, opts = {}) {
  return d.shifts.map((s) => ({ ...s, ...dialysisCapacity(d, s.shifts_day, s.days_wk, opts) }));
}
