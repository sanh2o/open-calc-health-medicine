# Results — ECG Sampling Rate & QRS Fidelity: Why 100 Hz Watches Miss Sharp Heartbeat Spikes

If a sharp QRS heartbeat spike carries diagnostic content up to 150 Hz, Nyquist demands >300 Hz minimum — a 100 Hz wearable aliases 120 Hz energy right down onto 20 Hz, warping ST/QRS shape!

- Study ID: Tier 3 #1550 (nyquist-ecg-sampling-qrs-notch-fidelity-hz)
- Bundled hub: sanh2o/open-calc-health-medicine
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Single-tone model illustrating aliasing; real QRS complexes span broadband spectra.
- Does not evaluate analog anti-alias filter roll-off or ADC quantization bits.
