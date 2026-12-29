export function compute({ tidalMl, respRate, peepCmh2o }) {
  const vtL = Math.max(0.20, Number(tidalMl) / 1000);
  const rr = Math.max(6, Number(respRate));
  const peep = Math.max(0, Number(peepCmh2o));
  // Fixed stiff ARDS lung mechanics: compliance C = 40 mL/cmH2O (0.040 L/cmH2O), R = 10 cmH2O/(L/s), Ti = 1.0 s
  const complianceL = 0.040;
  const resistance = 10.0;
  const tiSec = 1.0;
  const drivingP = vtL / complianceL;
  const resP = resistance * (vtL / tiSec);
  const peakP = peep + drivingP + resP;
  // Gattinoni exact mechanical power (J/min): 0.0980665 J per (L * cmH2O)
  const mechPowerJMin = 0.0980665 * rr * vtL * (peep + 0.5 * drivingP + resP);
  const minVentLMin = rr * vtL;
  return { drivingP, peakP, mechPowerJMin, minVentLMin };
}
