export function pizzaArea(diamIn) { return (Math.PI * Math.pow(Math.max(1, diamIn), 2)) / 4; }
export function crustShare(diamIn, rimIn = 1.0) {
  const inner = Math.max(0, diamIn - 2 * rimIn);
  return 1 - pizzaArea(inner) / pizzaArea(diamIn);
}
