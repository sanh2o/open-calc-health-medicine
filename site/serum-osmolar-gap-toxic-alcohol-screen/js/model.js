export function compute({ measuredOsm, sodiumMeq, glucoseMgDl, bunMgDl }) {
  const mOsm = Math.max(240, Math.min(450, Number(measuredOsm)));
  const na = Math.max(110, Math.min(170, Number(sodiumMeq)));
  const glu = Math.max(40, Math.min(900, Number(glucoseMgDl)));
  const bun = Math.max(3, Math.min(180, Number(bunMgDl)));
  // Smithline-Gardner clinical serum osmolality formula (mOsm/kg)
  const calcOsm = 2 * na + glu / 18 + bun / 2.8;
  const osmGap = mOsm - calcOsm;
  const posGap = Math.max(0, osmGap);
  // Equivalent concentrations (mg/dL) if gap is purely one alcohol (MW/10)
  const methanolMgDl = posGap * 3.2;
  const ethyleneGlycolMgDl = posGap * 6.2;
  const ethanolMgDl = posGap * 4.6;
  return { calcOsm, osmGap, methanolMgDl, ethyleneGlycolMgDl, ethanolMgDl };
}
