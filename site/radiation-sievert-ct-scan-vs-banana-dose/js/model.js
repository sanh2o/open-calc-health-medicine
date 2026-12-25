export function toBananas(uSv) {
  return uSv / 0.1;
}
export function backgroundYears(uSv, annualBgUSv = 3100) {
  return uSv / annualBgUSv;
}
export function lntExcessRiskPct(mSv) {
  // Illustrative LNT rule of thumb: ~0.005% per mSv (5% per 1,000 mSv)
  return mSv * 0.005;
}
