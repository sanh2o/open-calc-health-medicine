export function compute({ marginPct, eventRatePct, powerPct }) {
  const delta = Math.max(0.005, Number(marginPct) / 100);
  const p = Math.max(0.02, Math.min(0.95, Number(eventRatePct) / 100));
  const pwr = Math.max(0.50, Math.min(0.99, Number(powerPct) / 100));
  // Beasley-Springer-Moro rational approximation for standard normal quantile
  function normInv(q) {
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.3577518672690, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pLo = 0.02425, pHi = 1 - pLo;
    if (q < pLo) {
      const r = Math.sqrt(-2 * Math.log(q));
      return (((((c[0]*r+c[1])*r+c[2])*r+c[3])*r+c[4])*r+c[5]) / ((((d[0]*r+d[1])*r+d[2])*r+d[3])*r+1);
    }
    if (q <= pHi) {
      const r = q - 0.5, s = r * r;
      return (((((a[0]*s+a[1])*s+a[2])*s+a[3])*s+a[4])*s+a[5])*r / (((((b[0]*s+b[1])*s+b[2])*s+b[3])*s+b[4])*s+1);
    }
    const r = Math.sqrt(-2 * Math.log(1 - q));
    return -(((((c[0]*r+c[1])*r+c[2])*r+c[3])*r+c[4])*r+c[5]) / ((((d[0]*r+d[1])*r+d[2])*r+d[3])*r+1);
  }
  const zAlpha = 1.95996398454; // one-sided alpha = 0.025
  const zBeta = normInv(pwr);
  const perArm = Math.ceil((2 * p * (1 - p) * Math.pow(zAlpha + zBeta, 2)) / (delta * delta));
  const totalN = 2 * perArm;
  const biocreep3Gen = Math.min(1, 3 * delta);
  const estCostM = (totalN * 18000) / 1e6; // ~$18k/patient Phase III benchmark
  return { perArm, totalN, biocreep3Gen, estCostM };
}
