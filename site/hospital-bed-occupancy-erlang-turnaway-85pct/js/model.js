export function erlangB(servers, offeredLoad) {
  let b = 1;
  for (let n = 1; n <= servers; n++) {
    b = (offeredLoad * b) / (n + offeredLoad * b);
  }
  return b;
}
export function effectiveOccupancy(servers, offeredLoad) {
  const b = erlangB(servers, offeredLoad);
  return Math.min(1, (offeredLoad * (1 - b)) / Math.max(1, servers));
}
