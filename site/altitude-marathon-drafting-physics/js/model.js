export function raceTime(d, elevM, { draftPct = 0, baseMin = d.base_min } = {}) {
  const altPenaltySec = baseMin * 60 * (elevM / 1000) * d.alt_loss_per_km;
  const draftSaveSec = baseMin * 60 * (draftPct / 100);
  const netSec = altPenaltySec - draftSaveSec;
  const finishMin = baseMin + netSec / 60;
  return { elevM, draftPct, altPenaltySec, draftSaveSec, netSec, finishMin };
}
