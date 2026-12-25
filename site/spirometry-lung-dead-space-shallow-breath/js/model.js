export function alveolarVentilation(freqBpm, tidalMl, deadSpaceMl = 150) {
  const effPerBreath = Math.max(0, tidalMl - deadSpaceMl);
  const minuteVentL = (freqBpm * tidalMl) / 1000;
  const alvVentL = (freqBpm * effPerBreath) / 1000;
  const effFrac = minuteVentL > 0 ? alvVentL / minuteVentL : 0;
  return { minuteVentL, alvVentL, effFrac, effPerBreath };
}
