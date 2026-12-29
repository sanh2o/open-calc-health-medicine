export function compute({ pc, pi, oncC, oncI, sigma }) {
  const hydroGrad = Number(pc) - Number(pi);
  const oncGrad = Number(oncC) - Number(oncI);
  const sig = Math.max(0.1, Math.min(1.0, Number(sigma)));
  const effOnc = sig * oncGrad;
  const nfp = hydroGrad - effOnc;
  const relLymphLoad = Math.max(0, nfp); // proportional to filtration drive
  return { hydroGrad, effOnc, nfp, relLymphLoad };
}
