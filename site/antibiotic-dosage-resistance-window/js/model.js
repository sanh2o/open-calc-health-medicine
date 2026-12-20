export function mswHours(d, c0) {
  const k = Math.log(2) / d.half_life_hr;
  let hrsInWindow = 0, hrsAboveMpc = 0;
  const steps = 120, dt = d.dose_interval_hr / steps;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) * dt;
    const c = c0 * Math.exp(-k * t);
    if (c >= d.mpc) hrsAboveMpc += dt;
    else if (c >= d.mic) hrsInWindow += dt;
  }
  const windowPct = (hrsInWindow / d.dose_interval_hr) * 100;
  return { c0, hrsInWindow, hrsAboveMpc, windowPct };
}
