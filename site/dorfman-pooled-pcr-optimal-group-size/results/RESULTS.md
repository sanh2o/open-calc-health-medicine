# Results — Dorfman Pooled PCR Testing: Why Combining 10 Swabs Saves 80% of Reagents

By Robert Dorfman's 1943 formula (E[T]/N = 1/k + 1 − (1−p)^k), at 1% prevalence a pool of k = 10 cuts PCR tests by 80.4% (196 tests per 1,000 people)! Above 30.7% prevalence, EVERY pool size ≥ 2 wastes more tests than testing individually!

- Study ID: Tier 3 #1241 (dorfman-pooled-pcr-optimal-group-size)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes 100% test sensitivity regardless of pool dilution; real RT-PCR loses ~log₂(k) Ct cycles in large pools.
- Household or outbreak clustering actually IMPROVES pooling efficiency further because positives co-occur in the same pool.
