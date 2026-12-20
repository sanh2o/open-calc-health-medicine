export function attributionBands(official, bands, { undercountMult = 1.0 } = {}) {
  return bands.map((b) => {
    const impliedDeaths = official * b.mult * undercountMult;
    const missedDeaths = Math.max(0, impliedDeaths - official);
    const capturePct = (official / Math.max(1, impliedDeaths)) * 100;
    return { ...b, impliedDeaths, missedDeaths, capturePct };
  });
}
