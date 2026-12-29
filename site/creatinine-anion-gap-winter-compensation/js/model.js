export function compute({ na, cl, hco3, alb }) {
  const Na = Number(na), Cl = Number(cl), B = Number(hco3);
  const A = Math.max(0.5, Number(alb));
  const rawAg = Na - (Cl + B);
  const corrAg = rawAg + 2.5 * (4.0 - A);
  const winterMid = 1.5 * B + 8;
  const winterLow = winterMid - 2;
  const winterHigh = winterMid + 2;
  return { rawAg, corrAg, winterMid, winterLow, winterHigh };
}
