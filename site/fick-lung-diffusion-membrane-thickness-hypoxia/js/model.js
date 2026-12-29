export function compute({ areaM2, thickUm, deltaP }) {
  const A = Math.max(5, Number(areaM2));
  const T = Math.max(0.2, Number(thickUm));
  const dP = Math.max(5, Number(deltaP));
  // Baseline healthy lung: A=70 m^2, T=0.5 um => DL_O2 ~ 25 mL/min/mmHg
  const dlO2 = 25 * (A / 70) * (0.5 / T);
  const transferMlMin = dlO2 * dP;
  const pctNormalDl = dlO2 / 25;
  // Equilibration time scales inversely with DL (normal ~0.25 s)
  const equilSec = 0.25 / Math.max(0.05, pctNormalDl);
  return { dlO2, transferMlMin, pctNormalDl, equilSec };
}
