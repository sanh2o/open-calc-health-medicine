# Results — Hemodialysis Urea Rebound (spKt/V vs. eKt/V): Why Fast 2-Hour Sessions Cheat the Lab

Fast dialysis strips urea from blood faster than toxins can diffuse out of deep muscle cells: after the needles come out, tissue urea rebounds back into blood! By Daugirdas–Schneditz (eKt/V = spKt/V − 0.6·K/V + 0.03), rushing a 70%-URR session from 4.0 h to 2.2 h drops true eKt/V from 1.22 (pass) to 1.01 (fail)!

- Study ID: Tier 3 #1243 (hemodialysis-ktv-urea-rebound-daugirdas)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Uses arterial-access rebound coefficient (0.60); venous catheter access uses coefficient 0.47 because it lacks cardiopulmonary recirculation.
- Applies to thrice-weekly hemodialysis; excludes residual native kidney clearance.
