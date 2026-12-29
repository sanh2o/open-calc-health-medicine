export function compute({ pAtm, fio2Pct, paco2, rq }) {
  const Pb = Math.max(150, Number(pAtm));
  const fio2 = Math.max(0.21, Math.min(1.0, Number(fio2Pct) / 100));
  const co2 = Math.max(6, Number(paco2));
  const R = Math.max(0.6, Math.min(1.0, Number(rq)));
  const pH2O = 47; // mmHg at 37C
  const pio2 = fio2 * Math.max(0, Pb - pH2O);
  const pao2 = Math.max(0, pio2 - co2 / R);
  const vaporTaxPct = pH2O / Pb;
  return { pio2, pao2, vaporTaxPct, pctSeaLevel: pao2 / 99.73 };
}
