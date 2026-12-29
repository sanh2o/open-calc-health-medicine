export function compute({ cardiacOutLpm, hbGdl, sao2Pct }) {
  const co = Math.max(0.5, Number(cardiacOutLpm));
  const hb = Math.max(2.0, Number(hbGdl));
  const sao2 = Math.max(0.40, Math.min(1.0, Number(sao2Pct) / 100));
  const cao2 = 1.34 * hb * sao2 + 0.27; // mL O2 / dL blood (at PaO2 ~90 mmHg)
  const do2MlMin = co * 10 * cao2;
  const vo2Rest = 250; // mL O2 / min resting adult consumption
  const o2er = vo2Rest / do2MlMin; // extraction ratio (>0.75 = anaerobic shock cliff)
  const reserveFactor = do2MlMin / 333.3; // ratio above 333 mL/min critical DO2
  return { cao2, do2MlMin, o2er, reserveFactor };
}
