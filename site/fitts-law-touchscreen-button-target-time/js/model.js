export function fittsID(dist, width) {
  return Math.log2(Math.max(0, dist) / Math.max(1, width) + 1);
}
export function fittsMs(dist, width, a = 150, b = 150) {
  return a + b * fittsID(dist, width);
}
