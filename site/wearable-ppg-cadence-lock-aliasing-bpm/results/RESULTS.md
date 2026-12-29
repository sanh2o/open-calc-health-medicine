# Results — Smartwatch Optical PPG Cadence Lock: Why Your Wrist HR Jumps to 176 BPM Mid-Jog

Green-LED wrist photoplethysmography reads a tiny ~1% capillary pulse wave that shrinks 3× in cold weather! Once arm-swing motion artifact exceeds true pulse amplitude (motion/PPG = 3.0×, SNR = −9.5 dB), spectral tracking locks 83% onto step cadence — injecting a phantom +33 bpm heart-rate spike!

- Study ID: Tier 3 #1246 (wearable-ppg-cadence-lock-aliasing-bpm)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Phenomenological spectral-pull model; modern watches use 3-axis accelerometer adaptive notch filters that partially cancel motion except when cadence and HR nearly coincide.
- Does not model melanin absorption or tattoo ink optical attenuation.
