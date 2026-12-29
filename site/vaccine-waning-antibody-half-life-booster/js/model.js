export function compute({ daysPostDose, halfLifeDays, peakTiter }) {
  const t = Math.max(0, Number(daysPostDose));
  const hl = Math.max(20, Number(halfLifeDays));
  const n0 = Math.max(0.1, Number(peakTiter));
  const titerNow = n0 * Math.pow(2, -t / hl);
  // Khoury et al. (2021) Nature Medicine logistic correlate (k = 3.0 in log10 space)
  const k = 3.0;
  const ic50Inf = 0.20;
  const ic50Sev = 0.030;
  const veInfection = 1 / (1 + Math.exp(-k * Math.log10(titerNow / ic50Inf)));
  const veSevere = 1 / (1 + Math.exp(-k * Math.log10(titerNow / ic50Sev)));
  const protectionGap = veSevere - veInfection;
  return { titerNow, veInfection, veSevere, protectionGap };
}
