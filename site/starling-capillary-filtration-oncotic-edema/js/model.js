export function compute({ pc = 32, piC = 25, sigma = 0.9 } = {}) {
  const Pc = Math.max(0, Number.isFinite(Number(pc)) ? Number(pc) : 32);
  const Pic = Math.max(2, Number.isFinite(Number(piC)) ? Number(piC) : 25);
  const s = Math.max(0.1, Math.min(1.0, Number.isFinite(Number(sigma)) ? Number(sigma) : 0.9));
  const Pi = 0; // interstitial hydrostatic ~0
  const Pii = 5; // interstitial oncotic ~5 mmHg
  const nfp = (Pc - Pi) - s * (Pic - Pii);
  const reabsorbs = nfp < 0 ? 1 : 0;
  return { nfp, hydroPush: Pc - Pi, oncoticPull: s * (Pic - Pii), reabsorbs };
}
