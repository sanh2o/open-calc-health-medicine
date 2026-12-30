export function compute({ fsHz = 250, sigHz = 120 } = {}) {
  const fs = Math.max(40, Number(fsHz) || 250);
  const f = Math.max(10, Number(sigHz) || 120);
  const nyquistHz = fs / 2;
  const k = Math.round(f / fs);
  const aliasHz = Math.abs(f - k * fs);
  const aliased = f > nyquistHz ? 1 : 0;
  const headroom = nyquistHz / f;
  return { nyquistHz, aliasHz, aliased, headroom };
}
