export function blinkStats(years, ratePerMin = 15, wakeH = 16, durMs = 150) {
  const blinks = ratePerMin * 60 * wakeH * 365.25 * Math.max(0, years);
  const darkSec = blinks * (durMs / 1000);
  const darkYr = darkSec / (365.25 * 86400);
  const darkMinDay = (ratePerMin * 60 * wakeH * durMs) / 60000;
  return { blinks, darkYr, darkMinDay };
}
