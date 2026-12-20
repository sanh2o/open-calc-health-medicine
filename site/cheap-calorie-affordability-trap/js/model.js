export function dietBudget(i, { baseUsd = 1.85, family = 4 } = {}) {
  const ratio = i.usd_2000 / baseUsd;
  const familyMoUsd = i.usd_2000 * family * 30;
  return { ...i, ratio, familyMoUsd };
}
