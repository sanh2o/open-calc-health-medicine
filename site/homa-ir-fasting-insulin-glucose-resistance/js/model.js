export function compute({ glucoseMgDl = 90, insulinUuMl = 10 } = {}) {
  const g = Math.max(50, Number.isFinite(Number(glucoseMgDl)) ? Number(glucoseMgDl) : 90);
  const ins = Math.max(1, Number.isFinite(Number(insulinUuMl)) ? Number(insulinUuMl) : 10);
  const homaIr = (g * ins) / 405;
  const glucoseMmol = g / 18;
  // Exact equivalent mmol/L formula: (mmol * ins) / 22.5
  const homaCheck = (glucoseMmol * ins) / 22.5;
  return { homaIr, homaCheck, glucoseMmol, elevated: homaIr >= 2.5 ? 1 : 0 };
}
