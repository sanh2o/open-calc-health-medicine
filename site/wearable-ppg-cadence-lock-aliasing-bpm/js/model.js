export function compute({ trueHrBpm, cadenceSpm, motionToPpg }) {
  const hr = Math.max(60, Math.min(210, Number(trueHrBpm)));
  const cad = Math.max(110, Math.min(210, Number(cadenceSpm)));
  const m = Math.max(0.1, Number(motionToPpg));
  // Spectral SNR of true PPG vs periodic motion artifact
  const snrDb = 20 * Math.log10(1 / m);
  // Bandpass tracking proximity resonance (sigma = 25 bpm)
  const prox = Math.exp(-0.5 * Math.pow((cad - hr) / 25, 2));
  const effPower = m * m * (0.35 + 0.65 * prox);
  const lockWeight = effPower / (1 + effPower);
  const reportedBpm = hr + lockWeight * (cad - hr);
  const errorBpm = Math.abs(reportedBpm - hr);
  return { reportedBpm, errorBpm, snrDb, lockWeight };
}
