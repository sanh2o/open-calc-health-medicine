export function cockcroftGault(age, weightKg, scrMgDl, female = false) {
  const base = ((140 - age) * weightKg) / (72 * Math.max(0.2, scrMgDl));
  return female ? base * 0.85 : base;
}
export function ckdStageLabel(crcl) {
  if (crcl >= 90) return 'Normal (G1)';
  if (crcl >= 60) return 'Mildly reduced (G2)';
  if (crcl >= 30) return 'Moderate (G3)';
  if (crcl >= 15) return 'Severe (G4)';
  return 'Kidney failure (G5)';
}
