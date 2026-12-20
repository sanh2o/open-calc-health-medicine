export function safeMinutes(dba) {
  const nioshMin = 480 * (2 ** ((85 - dba) / 3));
  const oshaMin = 480 * (2 ** ((90 - dba) / 5));
  return { dba, nioshMin, oshaMin, gapRatio: oshaMin / nioshMin };
}
