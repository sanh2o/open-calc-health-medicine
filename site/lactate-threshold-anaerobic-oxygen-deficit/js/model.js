export function compute({ cpW, wPrimeKj, powerW }) {
  const cp = Math.max(100, Number(cpW));
  const wpJ = Math.max(5, Number(wPrimeKj)) * 1000;
  const P = Math.max(cp + 5, Number(powerW));
  const excessW = P - cp;
  const tSec = wpJ / excessW;
  const tMin = tSec / 60;
  const burnPctPerMin = (excessW * 60 / wpJ) * 100;
  return { excessW, tSec, tMin, burnPctPerMin };
}
