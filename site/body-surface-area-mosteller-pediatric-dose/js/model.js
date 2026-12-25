export function mostellerBSA(weightKg, heightCm) {
  return Math.sqrt((Math.max(0.5, heightCm) * Math.max(0.5, weightKg)) / 3600);
}
export function bsaToWeightRatio(weightKg, heightCm) {
  return mostellerBSA(weightKg, heightCm) / Math.max(0.5, weightKg);
}
