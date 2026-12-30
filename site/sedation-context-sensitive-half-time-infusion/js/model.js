export function compute({ infusionHr, baseHalfMin, tissueAccum }) {
  const t = Math.max(0.25, Number(infusionHr));
  const b = Math.max(2, Number(baseHalfMin));
  const k = Math.max(0, Number(tissueAccum));
  // Stylized saturating 2-compartment CSHT envelope (minutes to 50% plasma drop)
  const cshtMin = b * (1 + k * t * (1 - Math.exp(-t / 3)) * 1.15);
  const ratioVsBase = cshtMin / b;
  // Rough time to 75% drop ~2.2 * CSHT (patient emergence)
  const wakeEstMin = cshtMin * 2.2;
  return { cshtMin, cshtHr: cshtMin / 60, ratioVsBase, wakeEstMin };
}
