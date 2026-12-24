export function lifetimeBeatsB(bpm, years) {
  return (Math.max(0, bpm) * 525960 * Math.max(0, years)) / 1e9;
}
export function yearsForBeats(bpm, targetB = 1.0) {
  return (targetB * 1e9) / (Math.max(1, bpm) * 525960);
}
