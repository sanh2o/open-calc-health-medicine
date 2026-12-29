# Results — Cancer Screening Lead-Time Bias: How '5-Year Survival' Jumps From 25% to 87% With Zero Lives Saved

Simply moving the diagnosis clock earlier by lead time L shifts apparent 5-year survival from e^(−5λ) to e^(−(5−L)λ): for a tumor with 2.5-year median clinical survival (25% 5-yr survival), detecting it 4.0 years earlier rockets apparent 5-year survival to 75.8% (+50.8 percentage points) while saving ZERO lives!

- Study ID: Tier 3 #1248 (lead-time-bias-cancer-screening-survival)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes constant hazard and fixed lead time L; real screening also incurs length-time bias (preferentially catching slower-growing tumors).
- Excludes overdiagnosis of non-progressive cancers.
