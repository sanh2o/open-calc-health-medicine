export function vialSession(vial, attendance) {
  const n = Math.max(1, attendance);
  const vialsOpened = Math.ceil(n / vial.doses);
  const dosesUsed = vialsOpened * vial.doses;
  const dosesWasted = dosesUsed - n;
  const wastagePct = (dosesWasted / dosesUsed) * 100;
  const effCostPerChild = (dosesUsed * vial.cost_per_dose) / n;
  return { ...vial, attendance: n, vialsOpened, dosesUsed, dosesWasted, wastagePct, effCostPerChild };
}
export function summarizeVials(vials, attendance) {
  return vials.map((v) => vialSession(v, attendance));
}
