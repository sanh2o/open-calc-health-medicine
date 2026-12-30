export function compute({ pNa, kOutMm, tempC }) {
  const Pna = Math.max(0.005, Number(pNa));
  const Ko = Math.max(1.5, Number(kOutMm));
  const T = Number(tempC) + 273.15;
  const R = 8.31446, F = 96485.3;
  const Pk = 1.0, Pcl = 0.45;
  const Ki = 140, Nai = 12, Nao = 145, Cli = 4, Clo = 110;
  const num = Pk * Ko + Pna * Nao + Pcl * Cli;
  const den = Pk * Ki + Pna * Nai + Pcl * Clo;
  const vmMv = ((R * T) / F) * Math.log(num / den) * 1000;
  const eK = ((R * T) / F) * Math.log(Ko / Ki) * 1000;
  const shiftFromRest = vmMv - (-74.7);
  return { vmMv, eK, shiftFromRest, naDomPct: (Pna / (Pk + Pna + Pcl)) * 100 };
}
