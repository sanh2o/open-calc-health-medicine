# Results — Clinical Trial Sample Size: The Brutal 1 / d² Law

Two-arm 80% power, α = 0.05 (two-sided): n per arm ≈ 15.7 / d²! Large effect (d = 0.8) → just 25 patients/arm; medium (d = 0.5) → 63/arm; small (d = 0.2) → 393/arm; tiny (d = 0.1) → 1,570/arm!

- Study ID: Tier 3 #1042 (clinical-trial-sample-size-power-cohen-d-sq)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Cluster-randomized trials, dropouts, and unequal variances increase required N further.
- Binary rare-event outcomes use proportion variance rather than continuous d.
