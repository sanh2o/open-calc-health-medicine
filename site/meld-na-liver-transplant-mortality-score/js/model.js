export function compute({ bilirubinMgDl, inr, creatinineMgDl, sodiumMeq }) {
  const b = Math.max(1.0, Math.min(50, Number(bilirubinMgDl)));
  const i = Math.max(1.0, Math.min(10, Number(inr)));
  const c = Math.max(1.0, Math.min(4.0, Number(creatinineMgDl)));
  const na = Math.max(125, Math.min(137, Number(sodiumMeq)));
  const meldClassic = Math.max(6, Math.min(40, 9.57 * Math.log(c) + 3.78 * Math.log(b) + 11.2 * Math.log(i) + 6.43));
  const meldNaRaw = meldClassic > 11
    ? meldClassic + 1.32 * (137 - na) - 0.033 * meldClassic * (137 - na)
    : meldClassic;
  const meldNa = Math.max(6, Math.min(40, meldNaRaw));
  const naBoostPts = meldNa - meldClassic;
  // Wiesner / UNOS logistic 90-day waitlist mortality calibration
  const mort90d = 1 / (1 + Math.exp(-(0.18 * meldNa - 5.95)));
  return { meldClassic, meldNa, naBoostPts, mort90d };
}
