export function orThroughput(m, { shiftMin = 420 } = {}) {
  const cycleMin = m.surg_min + m.switch_min;
  const casesPerShift = Math.floor(shiftMin / cycleMin);
  const surgeonUtilPct = (m.surg_min / cycleMin) * 100;
  return { ...m, cycleMin, casesPerShift, surgeonUtilPct };
}
