export function pressureRatio(altM) {
  const h = Math.max(0, Math.min(11000, altM));
  return Math.pow(1 - 2.25577e-5 * h, 5.25588);
}
export function boilTempC(altM) {
  const pr = pressureRatio(altM);
  const invT = 1 / 373.15 - (8.31446 / 40660) * Math.log(Math.max(0.05, pr));
  return 1 / invT - 273.15;
}
