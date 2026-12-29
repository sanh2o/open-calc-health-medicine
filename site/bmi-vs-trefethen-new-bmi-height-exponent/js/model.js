export function compute({ weightKg, heightM }) {
  const W = Math.max(25, Number(weightKg));
  const H = Math.max(1.2, Math.min(2.4, Number(heightM)));
  const stdBmi = W / (H * H);
  const newBmi = (1.3 * W) / Math.pow(H, 2.5);
  const diffBmi = newBmi - stdBmi;
  const ponderal = W / Math.pow(H, 3);
  return { stdBmi, newBmi, diffBmi, ponderal };
}
