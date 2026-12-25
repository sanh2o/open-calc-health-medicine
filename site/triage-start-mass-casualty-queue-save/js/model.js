export function expandPatients(cohort) {
  const list = [];
  for (const c of cohort) {
    for (let i = 0; i < c.count; i++) list.push({ cls: c.cls, min: c.min, lam: c.decayPerHr / 60 });
  }
  return list;
}
export function expectedSurvivors(patients, teams = 2) {
  const clocks = new Array(Math.max(1, teams)).fill(0);
  let surv = 0;
  for (const p of patients) {
    let bi = 0;
    for (let i = 1; i < clocks.length; i++) if (clocks[i] < clocks[bi]) bi = i;
    const wait = clocks[bi];
    surv += Math.exp(-p.lam * wait);
    clocks[bi] += p.min;
  }
  return surv;
}
export function sortPatients(patients, policy = 'wsjf') {
  const arr = patients.slice();
  if (policy === 'wsjf') return arr.sort((a, b) => (b.lam / b.min) - (a.lam / a.min));
  if (policy === 'red-first') return arr.sort((a, b) => b.lam - a.lam);
  if (policy === 'green-first') return arr.sort((a, b) => a.lam - b.lam);
  // deterministic alternating FCFS mix
  const n = arr.length;
  const mix = [];
  for (let i = 0; i < n; i++) mix.push(arr[(i * 7) % n]);
  return mix;
}
