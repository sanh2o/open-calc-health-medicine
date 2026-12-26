export function safeHoursNiosh(db) {
  return 8 / Math.pow(2, (db - 85) / 3);
}
export function safeHoursOsha(db) {
  return 8 / Math.pow(2, (db - 90) / 5);
}
export function dailyDosePct(db, hours, ref = 'niosh') {
  const allow = ref === 'osha' ? safeHoursOsha(db) : safeHoursNiosh(db);
  return (hours / Math.max(1e-9, allow)) * 100;
}
