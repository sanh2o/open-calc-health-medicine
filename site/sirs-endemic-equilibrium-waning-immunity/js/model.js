export function compute({ r0, infDays, immuneMonths }) {
  const R = Math.max(0.5, Number(r0));
  const gamma = 1 / Math.max(1, Number(infDays)); // day^-1
  const omega = 1 / (Math.max(1, Number(immuneMonths)) * 30.4375); // day^-1
  if (R <= 1) {
    return { activePct: 0, susceptiblePct: 100, infPerPersonYr: 0, oneInActive: 0 };
  }
  const sStar = 1 / R;
  const iStar = (omega / (gamma + omega)) * (1 - sStar);
  const infPerPersonYr = gamma * iStar * 365.25;
  return {
    activePct: iStar * 100,
    susceptiblePct: sStar * 100,
    infPerPersonYr,
    oneInActive: 1 / Math.max(1e-9, iStar),
  };
}
