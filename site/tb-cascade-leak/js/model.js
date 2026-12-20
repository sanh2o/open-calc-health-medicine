export function runCascade(stages, { testBoost = 0, completeBoost = 0 } = {}) {
  let rem = 100.0;
  const rows = stages.map((s) => {
    let r = s.retention;
    if (s.id === 'reach_test') r = Math.min(0.98, r + testBoost);
    if (s.id === 'completed') r = Math.min(0.98, r + completeBoost);
    const before = rem;
    rem = rem * r;
    return { ...s, effRetention: r, before, after: rem, leakedPts: before - rem };
  });
  const biggestLeak = rows.slice(1).reduce((a, b) => a.leakedPts >= b.leakedPts ? a : b);
  return { rows, finalCurePct: rem, biggestLeak };
}
