export function dragWatts(vMs, cda = 0.40, rho = 1.225) {
  return 0.5 * rho * cda * Math.pow(Math.max(0, vMs), 3);
}
export function marathonSavedSec(vMs, dragCutFrac, mechWatts = 350) {
  const savedW = dragWatts(vMs) * Math.max(0, Math.min(0.9, dragCutFrac));
  const raceSec = 42195 / Math.max(1, vMs);
  return (savedW / Math.max(100, mechWatts)) * raceSec;
}
