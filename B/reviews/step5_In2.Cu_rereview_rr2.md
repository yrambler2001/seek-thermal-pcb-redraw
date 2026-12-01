# Board B step 5: In2.Cu re-review rr2 (2026-12-01)

Opus; ~90k tokens, 17 tool calls. The re-reviewer's final message, saved by the orchestrator. Build `--work f2a`.

**T2009's start (I2C0_SDA, from VCW020): ok** (axis, corner and width within 0.05 mil; limit 0.5).
- Diagonal axis: drawn x+y 896.80; 20 cuts 1 mil apart at 45 deg, on the clean part centres 896.55 / 896.82 / 896.87 /
  896.70 / 896.85 / 897.10 (median 896.83); the lower-right edge (no flare) straight x-y 588-602 (fit -44.6 deg, rms
  0.15), median x+y 900.62; the upper-left edge on its clean part (x-y 597-602) median 892.96, opening into the teardrop
  flare nearer the via (891.1-892.7). Photo axis 896.79 vs drawn 896.80.
- Corner: the horizontal after the bend reads y 146.03 (median of 14 vertical cuts, x 754-780; drawn 146.05): photo bend
  (750.78, 146.03) vs drawn (750.75, 146.05), ~0.04.
- Angles: the diagonal (733.5, 163.3) -> (750.75, 146.05) dx 17.25 / dy -17.25, exactly 45 deg; the horizontal and the
  next diagonal (783.55, 146.05) -> (861.3, 68.3) exact.
- Stub: VCW020's centre (732.0, 161.8) -> (733.5, 163.3), 45 deg, 2.12 long (the axis point nearest the via centre;
  within the 6.05 join limit, inside the 9.6 pad radius).
- Width: the diagonal 5.46 raw (cut median; 4.99-5.69), 5.42 from the edges; the horizontal ~4.9 (4.56-5.29): thin, `w 5`
  right.
- Nearby: trackcheck `--box 700 120 800 190`: 3 groups joined, 0 open, 0 extra joins, 0 loose; T2007 / T2008 intact and
  clear (closest ~12, the bend to VCW016's pad).
Check PNG `work\Biewsr2\check_T2009_start.png` (also `spot_photo.png`, `spot_overlay.png`).
