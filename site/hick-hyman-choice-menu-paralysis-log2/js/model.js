export function hickMs(n, a = 200, b = 155) {
  return a + b * Math.log2(Math.max(0, n) + 1);
}
export function linearScanMs(n, a = 200, perItem = 45) {
  return a + perItem * Math.max(0, n);
}
