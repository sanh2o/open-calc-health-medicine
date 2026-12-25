export function cooperVo2Max(distM) {
  return Math.max(0, (distM - 504.9) / 44.73);
}
export function metsFromVo2(vo2) {
  return vo2 / 3.5;
}
export function paceMinPerKm(distM) {
  return distM > 0 ? 12 / (distM / 1000) : Infinity;
}
