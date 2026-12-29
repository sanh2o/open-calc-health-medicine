export function compute({ casesPerDay, caseMin, turnoverMin }) {
  const N = Math.max(1, Math.round(Number(casesPerDay)));
  const c = Math.max(15, Number(caseMin));
  const t = Math.max(5, Number(turnoverMin));
  const blockMin = 480; // 8-hour staffed OR shift
  const surgMin = N * c;
  const turnTotalMin = Math.max(0, N - 1) * t;
  const totalMin = surgMin + turnTotalMin;
  const overtimeMin = Math.max(0, totalMin - blockMin);
  const surgUtilPct = surgMin / totalMin;
  const overtimeUsd = overtimeMin * 35; // ~$35/min staffed OR overtime cost
  return { totalMin, overtimeMin, surgUtilPct, overtimeUsd };
}
