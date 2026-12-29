export function compute({ hrBpm, edvMl, efPct, bsaM2 }) {
  const hr = Math.max(30, Math.min(220, Number(hrBpm)));
  const edv = Math.max(50, Math.min(260, Number(edvMl)));
  const ef = Math.max(10, Math.min(85, Number(efPct))) / 100;
  const bsa = Math.max(1.1, Math.min(2.8, Number(bsaM2)));
  const strokeVolMl = edv * ef;
  const cardiacOutputLmin = (hr * strokeVolMl) / 1000;
  const cardiacIndex = cardiacOutputLmin / bsa;
  const litersPerDay = cardiacOutputLmin * 1440;
  const beatsPerDay = hr * 1440;
  return { strokeVolMl, cardiacOutputLmin, cardiacIndex, litersPerDay, beatsPerDay };
}
