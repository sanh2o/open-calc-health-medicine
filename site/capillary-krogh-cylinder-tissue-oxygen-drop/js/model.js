export function compute({ tissueRadiusUm, metabRate, capPo2MmHg }) {
  const Rt = Math.max(8, Number(tissueRadiusUm)); // micrometers
  const rc = 3.0; // capillary radius (um)
  const M = Math.max(0.2, Number(metabRate)); // relative metabolic demand
  const P0 = Math.max(15, Number(capPo2MmHg)); // mmHg
  // Calibrated Krogh coefficient so Rt=30, M=1 drops ~14 mmHg:
  const K = 0.0095; // mmHg / um^2 scaled
  const dropFactor = (Rt * Rt * (Math.log(Rt / rc) - 0.5) + rc * rc * 0.5);
  const deltaPo2 = K * M * dropFactor;
  const edgePo2 = Math.max(0, P0 - deltaPo2);
  const hypoxic = edgePo2 < 5 ? 1 : 0;
  return { deltaPo2, edgePo2, dropRatio: deltaPo2 / P0, hypoxic };
}
