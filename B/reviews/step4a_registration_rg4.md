# Board B step 4a: registration rg4, the per-layer photo fields (2026-11-30)

Opus; ~322k tokens, 64 tool calls. The agent's final report, saved by the orchestrator. Proposals
`work\B\views\rg4\layers.yaml` and `bottom_parts.yaml`; crops, scripts, the temporary frame copy `Btmp\` in the same
folder. No project file edited. With the fields applied every layer's residuals average ~0.

**Degree 2 on all five layers, padded with zeros to 10.** On every layer the cubic does worse on the independent hole
/ fiducial checks or swings at the board ends (In4 / B.Cu close: leave-one-out equal or slightly better for the cubic,
the independent checks worse).

**Measurement windows** (radius, mil; measure.py's circle method + a radius window per feature, `ringwin.py`; good fit
= rms < 2.6 px, >= 28 rays, >= 80 % of rays):
- B.Cu / F.Cu rings N 6.9-8.6, L 8.0-9.6 (medians 7.73 / 8.75); the 6 L rings inside J3-J9 not used. Holes 2.6-4.6. Method
  check: the F.Cu rings at the `at` positions (median 0.00, sd 0.06).
- In1 / In4 anti-pads 11.0-13.4 (r 12.2 / 12.15); barrels 3.9-5.4.
- In2 / In3: **neither layer has pours**. Pads 8.6-10.6 (r 9.65 / 9.61); rough edges (grinding scratches): kept rms < 4
  px, >= 45 rays, contrast >= 60: 24 of 43 on In2, 26 of 52 on In3. Barrels 3.9-5.4. Inner hole blobs not used.
- Large features: H1-H3 ring 46-50, anti-pad 38.5-42.5; H4 / H5 ring 25.5-27.5, anti-pad 28.5-31.5; TH2 ring 29-31; TH
  anti-pads 28.5-31; TH2's In3 pad 29.5-32.5; FIDs 12.5-15. Unplated H6-H13: copper clearances 22-25.5, bores 13.5-16.5.

| layer | points | deg1 | deg2 | deg3 | checks d1 / d2 / d3 | cubic - deg2 at the outline |
|---|---|---|---|---|---|---|
| B.Cu | 123 rings + 6 H / TH + 3 NPTH | .44 / .45 | .34 / .354 | .33 / .354 | .65 / .43 / .54 | 0.41 |
| In1 | 84 anti-pads + 7 + 4 | .33 / .343 | .32 / .340 | .27 / .308 | .56 / .67 / .77 | 0.99 (right end) |
| In4 | 113 anti-pads + 7 + 5 | .51 / .52 | .40 / .421 | .38 / .413 | .60 / .45 / .50 | 0.58 |
| In2 | 24 pads + 87 barrels + 12 bores | .58 / .63 | .47 / .53 | .44 / .52 | -- | 1.85 (bottom-right) |
| In3 | 26 pads + TH2 pad + 83 barrels + 12 bores | .57 / .61 | .51 / .55 | .48 / .53 | -- | 1.75 (bottom-right) |

(rms / leave-one-out; "checks" = the via-only fit predicting the H, TH, NPTH and FID points.)
- In2 / In3: pads alone too few (deg3 leave-one-out 1.12 / 0.84). On In1 / In4 barrels and artwork follow the same field
  within 0.15-0.18, so the barrels were fitted with one constant offset per layer; the left-end bores added, each
  corrected by its own drill offset (measured on F, In1, In4, B).
- Dropped: In4 VCW028 (+1.5, +0.6), probably a merged anti-pad; In2 VCE020's barrel (+4.1, -3.6).
- Hole offsets (drill - that layer's artwork): F (-0.95, +1.02), B (-0.92, -0.32), In1 (+0.17, -0.05), In2 (-0.04,
  -0.01), In3 (-2.50, -0.31), In4 (-2.20, -0.70).

**Field sizes on the copper** (18 mil in from the outline):

| layer | dx | dy | largest at the corners / ends |
|---|---|---|---|
| B.Cu | -0.33 .. +0.71 | +0.78 .. +2.32 | (+0.98, +2.73) bottom-right corner; (+0.25, +2.28) top-left arc |
| In1 | -1.49 .. -0.80 | +0.50 .. +1.19 | |
| In4 | +0.82 .. +1.76 | +1.33 .. +3.00 | (+1.93, +3.40) bottom-right corner |
| In2 | -0.95 .. -0.20 | +0.46 .. +2.72 | dy +2.4..+2.8 at the left end and top-left arc |
| In3 | +0.96 .. +2.88 | +0.34 .. +1.68 | |

**Check with the fields applied** (all via artwork re-measured through `Btmp`): residual means within 0.1; rms B 0.34,
In1 0.32, In4 0.43, In2 0.54, In3 0.47; no trend across the three thirds of the board except In2's left third (-0.34,
-0.26).

**Left end and bottom-left cut**: B.Cu, In1, In4: the via-only fits predict H4 / H5 and the H6-H13 clearances within
~0.5 (In4 0.7), except B H5 x +0.64 and In1 H5 y -1.25 (In1's H5 ring fit partial, doubtful); these clearances then
added to the B / In1 / In4 fits (H7 / H8 left out: no F.Cu clearance): rms 0.30 / 0.30 / 0.37. In2 / In3: without the
bores the field missed them by rms 1.0 at x < 60, with them the mean miss <= 0.43: +-0.5 there.

**Right edge and corners:**
- The fields contain the fab's per-layer artwork shift, but the routed edge follows the drills. With the fields applied
  the right edge reads F 1383.72, In1 1385.33, In2 1385.12, In3 1383.55, In4 1382.61, B 1383.92 (2.7 spread vs 1.1 raw).
  Corrected for photo shift only (drill to drill): F 1383.72, In1 1384.21, In2 1384.33, In4 1383.89, B 1384.05, In3
  1385.28. **Keep x 1383.89.** Read the outline in the raw / drill frame: with the field applied the edge appears
  ~1.1-1.6 off on In1, In3, In4 (for the zone drafters).
- **One R 9.7 still fits both right corners** within the +-2 reading uncertainty (at the corners the fields only shift,
  <= 0.16 deg, <= 1 % locally). Bottom-right re-read 6.5-13.0 (median 10.0), R 9.7 on the crops for F, B, In1, In2.
  Top-right: B, In2, In3 15-17 = the photo pipeline's black cut corner; F 5.9, biased by the 2.6-mil band above the top
  edge. Crops zoom 8 through `Btmp`, one sheet per corner (`montage_tr.png`, `montage_br.png`, `c_tr_*`, `c_br_*`).

**Bottom parts** (61; the C6 line in `bottom_east_south_e.yaml` is commented out, the live C6 in `_w`): all move about
(-0.6..+0.3, -0.8..-2.1). Largest: J9 (-0.59, -2.11), J3 (-0.13, -2.05), FID4 (-0.20, -1.99), J4 (-0.16, -1.82), J1
(-0.35, -1.73), J5 (-0.20, -1.57), FID5 (-0.20, -1.52), C19 (-0.19, -1.49); U2 (+0.33, -0.85); the smallest ~0.84.
Land re-checks at the new positions with the field: TP1-TP4, TP7-TP9, FID4-FID6 within 0.01-0.06, except TP2 0.33 (a
trace joins). Independent fiducial check: the bottom fiducials now sit over the top ones: FID4 - FID1 (+0.08, -0.08),
FID5 - FID2 (+0.21, +0.02), FID6 - FID3 (+0.36, +0.24) (before: y differences +1.2..+1.9).

**Local misfits**: B.Cu VE012 (-1.28, +0.17); In4 VCW011 (-0.91, +1.00), VW021 (-0.94, +0.38), VW027 (-0.50, -1.01);
In2 VE002 (-1.31, -0.45).

Files (`work\B\views\rg4\`): `layers.yaml`, `bottom_parts.yaml`, `montage_tr.png`, `montage_br.png`, `c_tr_*.png`,
`c_br_*.png`, `Btmp\`, `final.py` (+ `final.txt`, `final_np.txt`), `fit23.py`, `cornerfit.py`, `regcheck.py` (+
`regcheck.txt`), `parts_shift.py`, `landcheck.py`.
