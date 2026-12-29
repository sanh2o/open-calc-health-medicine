# Results — ER Fast-Track Split-Flow Queueing: How Separating 15-Min Visits Cuts Wait 34% With Zero New Doctors

Pooling 15-minute ankle sprains behind 90-minute chest-pain workups spikes service-time variance CV² from 0.25 to 0.89 — so splitting capacity proportionally into a dedicated Fast-Track lane cuts overall average ER wait by 33.8% (and slashes minor-care waits from 225 min down to 43 min) with ZERO extra doctors!

- Study ID: Tier 3 #1348 (er-fast-track-split-flow-queue-variance-save)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Workload-matched G/G/1 scaling ignores multi-server pooling loss when splitting a very small 2-doctor rural ER into two 1-doctor rooms.
- Assumes triage nurses classify quick vs. complex patients accurately without significant misclassification rework.
