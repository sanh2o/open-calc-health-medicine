export function compute({ doseMg = 350, vMax = 450, km = 4.0 } = {}) {
  const vm = Math.max(250, Number.isFinite(Number(vMax)) ? Number(vMax) : 450);
  const k = Math.max(1.0, Number.isFinite(Number(km)) ? Number(km) : 4.0);
  const R = Math.max(50, Math.min(vm - 10, Number.isFinite(Number(doseMg)) ? Number(doseMg) : 350));
  const cssMgL = (k * R) / (vm - R);
  const satPct = (R / vm) * 100;
  const toxic = cssMgL > 20 ? 1 : 0;
  return { cssMgL, satPct, toxic, headroomMg: vm - R };
}
