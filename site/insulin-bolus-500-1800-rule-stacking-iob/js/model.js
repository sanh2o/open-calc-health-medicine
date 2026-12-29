export function compute({ totalDailyUnits, mealCarbsG, currentBgMgDl, priorBolusUnits }) {
  const tdd = Math.max(15, Math.min(150, Number(totalDailyUnits)));
  const carbs = Math.max(0, Math.min(180, Number(mealCarbsG)));
  const bg = Math.max(70, Math.min(450, Number(currentBgMgDl)));
  const prior = Math.max(0, Math.min(15, Number(priorBolusUnits)));
  const targetBg = 120;
  // Walsh / Davidson clinical scaling rules
  const icrGramsPerU = 500 / tdd;
  const isfMgDlPerU = 1800 / tdd;
  const mealUnits = carbs / icrGramsPerU;
  const naiveCorrUnits = Math.max(0, (bg - targetBg) / isfMgDlPerU);
  const naiveTotalUnits = mealUnits + naiveCorrUnits;
  // 4-hour duration of insulin action (DIA): at 1.5 hr elapsed, 62.5% remains active IOB
  const iobUnits = prior * 0.625;
  const safeTotalUnits = Math.max(0, naiveTotalUnits - iobUnits);
  const overDoseUnits = naiveTotalUnits - safeTotalUnits;
  const stackedNadirBg = Math.max(25, targetBg - overDoseUnits * isfMgDlPerU);
  return { icrGramsPerU, isfMgDlPerU, iobUnits, naiveTotalUnits, safeTotalUnits, stackedNadirBg };
}
