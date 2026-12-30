export function compute({ velFrac = 0.31, aRatio = 0.25 } = {}) {
  const v = Math.max(0, Math.min(1, Number.isFinite(Number(velFrac)) ? Number(velFrac) : 0.31));
  const a = Math.max(0.1, Math.min(0.6, Number(aRatio) || 0.25));
  // Normalized F0 = 1, vmax = 1 => b = a * vmax = a
  // F(v) = (1 - v) / (1 + v / a)
  const forceFrac = Math.max(0, (1 - v) / (1 + v / a));
  const powerFrac = forceFrac * v;
  // Exact optimum maximizing v*(1-v)/(1+v/a): v_opt = a*(sqrt(1 + 1/a) - 1)
  const vOpt = a * (Math.sqrt(1 + 1 / a) - 1);
  const pMax = vOpt * ((1 - vOpt) / (1 + vOpt / a));
  return { forcePct: forceFrac * 100, powerPct: powerFrac * 100, vOptPct: vOpt * 100, effSharePct: (powerFrac / pMax) * 100 };
}
