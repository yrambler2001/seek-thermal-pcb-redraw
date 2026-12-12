# Step 4a via review rvv206h, S206_half (2026-12-02)

Brief: the orchestrator's `S_rv4_common.md` + `S_rv4_rvv206h.md` (scratchpad). Review as given by the agent (saved by
the orchestrator). Build `--work v4a`; scripts and PNGs `work\S206_half\views\rvv206h\`.

**Nothing wrong.** All 49 drawn vias are real through vias at the right places. One borderline position (V007, ~0.5)
and the drill size doubtful.

| Severity | Place | Measured (command) | Drawn | Suggestion |
|---|---|---|---|---|
| doubtful, borderline | V007 (681.49, 137.66) | B.Cu `circle --rmax 12` free ring (-0.48, -0.26) rms 0.9; F.Cu `--rmax 12` (-0.56, -0.20) rms 3.7; F `--rmax 10.5` (+0.04, -0.19) rms 2.2; close-ups `v007_v048.png` centred within ~0.5 | as drawn | keep, or x -0.3 at most (noise) |
| doubtful, type | all 49, drill 7.90 | hole F median 8.23 (n 48, most 8.0-8.4); B median 7.45 (n 46, 7.0-8.2): sanding smears copper into the B hole edge; the F hole edge (gold ring) clean | 7.90 | decide which face gives the finished hole: F says 8.2 |
| ok | V004 (617.14, 57.88) F | `circle` finds no ring (a mask neck); `edges` along 4 lines: (617.08, 57.98), d 16.9-17.4 | as drawn | none |
| ok | V048 (157.15, 592.41), thermal on both faces | F `circle` rms 6.3, (0, 0); B (+0.08, -1.07) rms 4.6; spokes spoil the fit; the close-up shows the gold ring centred within 0.3 | as drawn | none |
| ok | V015 / V020 / V021 on B | B rings 0.74-0.92 above (-y) the F rings (e.g. V020 B `circle --rmax 9.6` (165.04, 337.03) rms 1.4); the F rings centred (`v020_v015.png`) | from F | none (B photo locally warped, below) |

**Specific spots**
- **Under the potting**: exactly three X-ray barrels, all drawn: V002 (412.68, 59.14), V006 (300.46, 124.09), V008
  (372.10, 145.46); their F rings free, fits at the drawn centres (0.00-0.02, d 17.40-17.76). Everything else bright
  there is a land (X1's four, C11's bar, R1's pair). The three match the user's screenshot vias within ~1.
- **C8 / R5 on B**: no via inside a land. V003 sits in the copper island joining C8.1 and U2.1 (its ring overlaps the
  drawn C8.1 land by 0.48; 2.5 from U2.1; the photo shows continuous copper, no land edge). V004 in the copper joining
  C8.2 and U2.2 (overlap 0.31; 2.35 from U2.2). V001 a ring right of C8.2, 2.0 from it. For 4c: V003 with C8.1 / U2.1,
  V004 with C8.2 / U2.2 by that copper.
- **The x 165 column** (V015, V020, V025, V030, V033, V040; x 164.89-165.23, y 302.2-479.8): on F 4-spoke thermal
  reliefs (fits within 0.05 at rmax 12); on B each ring joins its land (C1.2, C2.2, C5.2, C4.2, C7.2, C6.2) by a short
  neck (drawn gap ~1.5); the X-ray shows the six barrels inside one dark clearance band at x 155-185.
- **The die area**: no via under the die (no round barrel in (330, 220)-(470, 395)); elongated dark bars near (385, 320),
  (432, 320), (410, 285), (410, 340) and a curve at (420-440, 360-380): not round, no bright centre: inner-layer
  clearances or die-attach voids, for the 4b X-ray reader. TP1's land (415, 375) under the die has no barrel.

**Position statistics** (`measure.py circle` at every drawn via, rmax 12): F.Cu 46 / 49 fitted (rms < 5), median
|offset| 0.01, max 0.59 (V007), none other above 0.5; a second run at rmax 10.5 moves none by more than 0.6. B.Cu 44
fitted (the three under the potting not measurable), median 0.41, max 1.07 (V004 in copper, V048 a thermal: unreliable),
mean (+0.10, +0.08).

**Registration note** (not a via error; the vias are drawn from F): B - F on the 32 free rings measured on both faces:
dy = 0.09 + 1.56e-3 (x - 365) + 1.66e-3 (y - 323), dx = 0.11 - 0.76e-3 (x - 365) - 0.72e-3 (y - 323); dy rms 0.44 ->
0.28 with the trend. The constant `canvas_B` leaves ~+-0.5 in y at the corners and a local -0.7 near V015 / V020 / V021.
May matter for B-side readings and for parts placed from B.Cu.

**Type**: one type, d 17.40 / drill 7.90. Rings: F median 17.46 (free 16.7-17.8), B median 17.70 (17.2-18.7); rings in
pours or mask gaps read 18-19.3 (halo). 17.4 fits; no via outside the cluster. Small F holes (V002 6.6, V014 6.8, V010
7.1, V038 7.2) all in pours; their B holes normal.

**Completeness: complete.** Quadrant scans at zoom 3 (not 150-mil tiles at zoom 5, to save calls) plus zoom 4-14
close-ups; both faces without overlay, zoom-2 overviews with it. No duplicates; no blind / buried candidates; H1, TH1,
TH2, H2, TP1 are footprints. All 49 X-ray barrels on drawn vias; every other dark spot is H1, TH1, TH2 or H2. Numbers
photo: 45 dots, 43 on vias, 2 on TH1 / TH2 (they read 6 and 8 in the warped photo; the README has 9 / 8); none on a land
or an empty spot. V016, V021, V028 have no dot (bare rings visible, `num_mid.png`); V002, V006, V008 hidden by the
potting in that photo.

PNGs (`work\S206_half\views\rvv206h\`): `ov_F.Cu.png`, `ov_B.Cu.png`, `ov_XRay.png`, `ov_B.Numbers.png`,
`q_{F.Cu,B.Cu,XRay}_{a,b,c,d}.png`, `pot_pair.png`, `c8_pair.png`, `v004_pair.png`, `col165.png`, `die_pair.png`,
`num_mid.png`, `v007_v048.png`, `v020_v015.png`; scripts `meas.py`, `lines.py`, `stats.py`, `bfit.py`, `pair.py`, data
`meas_12.json`, `meas_10.5.json`.

## The orchestrator (2026-12-02)
- V007: kept (noise).
- The drill: decided with the other boards' reviews (the pooled via sizes).
- The `canvas_B` tilt (+-0.5, locally -0.7): not changed in step 4 (connectivity readings are not affected at that
  size); a linear `canvas_B` fitted on the via rings is proposed for G3's method page, before B.Cu is routed.
- TH1 / TH2's numbers (6 or 9 on TH1): for the readers, who read the digits on the original photo.
