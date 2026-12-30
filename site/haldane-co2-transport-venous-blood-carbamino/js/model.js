export function compute({ cardiacOutputLpm, avDiffMlPerL, haldaneBoostPct }) {
  const CO = Math.max(2, Number(cardiacOutputLpm));
  const av = Math.max(10, Number(avDiffMlPerL)); // mL CO2 / L blood
  const hald = Math.max(0.2, Math.min(1.5, Number(haldaneBoostPct) / 100));
  const totalMlMin = CO * av;
  // Base physiological split: 7% dissolved, 23% carbamino (modulated by Haldane), remainder bicarbonate
  const carbShare = Math.min(0.4, 0.23 * hald);
  const dissShare = 0.07;
  const bicarbShare = 1 - carbShare - dissShare;
  return {
    totalMlMin,
    dissolvedMlMin: totalMlMin * dissShare,
    carbaminoMlMin: totalMlMin * carbShare,
    bicarbMlMin: totalMlMin * bicarbShare,
    bicarbPct: bicarbShare * 100,
  };
}
