# Results — Why Hospitals Melt Down Past 85% Bed Occupancy (Erlang-B)

Exact Erlang-B blocking probability proves small units face brutal variance! At 85% utilization (a = 0.85·c), a 5-bed ICU turns away 22.1% of arrivals — a 10-bed ICU turns away 14.5% — a 40-bed ICU drops all the way to 4.4%!

- Study ID: Tier 3 #1045 (hospital-bed-occupancy-erlang-turnaway-85pct)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Real ICUs queue patients in ER hallways (Erlang-C) rather than pure loss blocking.
- Elective surgeries can be scheduled and smoothed unlike Poisson emergencies.
