export function compute({ hco3, paco2 }) {
  const b = Math.max(2, Number(hco3));
  const c = Math.max(8, Number(paco2));
  const ratio = b / (0.03 * c);
  const ph = 6.10 + Math.log10(ratio);
  const hNanoMol = Math.pow(10, 9 - ph);
  const status = ph < 7.35 ? 'Acidemia' : (ph > 7.45 ? 'Alkalemia' : 'Normal');
  return { ratio, ph, hNanoMol, status };
}
