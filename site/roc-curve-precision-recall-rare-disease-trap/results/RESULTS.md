# Results — Why a 99%-Accurate AI Fails on Rare Diseases (ROC vs. Precision)

Bayes base-rate math! With prevalence = 0.1% (1/1,000), a 99%/99% test catches ~1 true case and triggers ~10 false alarms — Positive Predictive Value (Precision) collapses to just 9.0%, even though ROC looks spotless!

- Study ID: Tier 3 #1046 (roc-curve-precision-recall-rare-disease-trap)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Confirmatory second-stage tests dramatically raise final combined PPV.
- Sensitivity and specificity often trade off along a threshold curve.
