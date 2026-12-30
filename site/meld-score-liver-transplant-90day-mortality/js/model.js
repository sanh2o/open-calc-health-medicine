export function compute({ bili = 1.0, inr = 1.0, cr = 1.0 } = {}) {
  const b = Math.max(1.0, Number.isFinite(Number(bili)) ? Number(bili) : 1.0);
  const i = Math.max(1.0, Number.isFinite(Number(inr)) ? Number(inr) : 1.0);
  const c = Math.max(1.0, Math.min(4.0, Number.isFinite(Number(cr)) ? Number(cr) : 1.0));
  const raw = 3.78 * Math.log(b) + 11.2 * Math.log(i) + 9.57 * Math.log(c) + 6.43;
  const meld = Math.max(6, Math.min(40, Math.round(raw)));
  return { meld, raw, inrPts: 11.2 * Math.log(i), biliPts: 3.78 * Math.log(b) };
}
