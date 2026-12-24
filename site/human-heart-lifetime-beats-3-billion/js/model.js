export function heartStats(bpm, years = 80, strokeL = 0.07) {
  const beats = Math.max(0, bpm) * 60 * 24 * 365.25 * Math.max(0, years);
  const liters = beats * strokeL;
  return { beats, billions: beats / 1e9, liters, pools: liters / 2.5e6 };
}
