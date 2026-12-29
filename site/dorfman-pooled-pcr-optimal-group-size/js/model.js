export function compute({ prevalencePct, poolSizeK, samplesN }) {
  const p = Math.max(0.0005, Math.min(0.60, Number(prevalencePct) / 100));
  const k = Math.max(1, Math.round(Number(poolSizeK)));
  const N = Math.max(100, Math.round(Number(samplesN)));
  const poolPosProb = 1 - Math.pow(1 - p, k);
  const testsPerSample = k === 1 ? 1.0 : (1 / k) + poolPosProb;
  const savingsPct = 1 - testsPerSample;
  const totalTests = Math.round(N * testsPerSample);
  return { poolPosProb, testsPerSample, savingsPct, totalTests };
}
