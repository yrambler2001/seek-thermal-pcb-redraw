# Board C step 4a: research r4s, the x / y scale of the photos -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common step-4a research brief + the r4s task (is y
~0.3 % short against x, uniformly?). Opus, report only.

**Answer: partly.** Around U2 the photos clearly read y shorter than x (U3 confirms y short on the top face): about
0.33 % on the bottom face and about 0.45 % on the top face. It is not shown to be the same across the whole board: the
x half of it does not appear in the long x baselines, and the parts away from U2 are too small to settle it.

**Measured** (`measure.py`, on the drawn whole-mil patterns from `items.py`; s = photo span / design span against
the current frame):
- U2: `circle --rmax 10` at all 100 balls on B.Cu, B.Mask and B.Mask@4Bottom2, then a 6-parameter affine fit; two
  ball filters, strict (73 / 62 / 64 balls) and relaxed (93 / 84 / 82).
- U3: `rect --hint 12.4,3.9` on all 23 lands on F.Cu, F.Mask and F.Mask@3Top2 (y centres only).
- J2, U5, J1, U6, L2, L5, L3, X1, U4, R2, R3, L1, L4: each land centre = the median of 3-7 `cut` profiles across it.
- Holes: `holes` over the whole board on F.Cu and B.Cu (131 matched pairs); `circle --rmax 14` at the 94 small holes
  on both faces (drill and ring centres); H1-H5, TH1 / TH2 and FID1-FID6 by `circle`.

## 1. Local scale factors

(± = standard error from the residuals; the spread across filters and photos in the text)

| pattern (design span) | layer / photo | x range | s_x | s_y | s_y / s_x |
|---|---|---|---|---|---|
| U2 balls (283 / 283) | B.Cu | 584-867 | 1.0014-1.0016 ±0.0002 | 0.9982-0.9983 ±0.0002 | **0.9966-0.9969** ±0.0003 |
| U2 | B.Mask (2Bottom) | | 1.0014-1.0017 | 0.9979-0.9980 | 0.9962-0.9966 |
| U2 | B.Mask@4Bottom2 | | 1.0014-1.0018 | 0.9981-0.9983 | 0.9963-0.9969 |
| U2, left / right 5 columns | B.Cu | | 1.0009 / 1.0022 | 0.9980 / 0.9988 | 0.9971 / 0.9967 |
| U2, top / bottom 5 rows | B.Cu | | 1.0015 / 1.0014 | 0.9975 / 0.9986 | 0.9959 / 0.9972 |
| F.Cu at U2, derived (U2 balls + the B/F via-ring relation, section 3) | F.Cu | 584-867 | 1.0017 ±0.0004 | 0.9972 ±0.0003 | **0.9955** ±0.0005 |
| U3, 23 lands (y 208) | F.Cu | 313 | - | **0.9958** ±0.0005 (reads 207.13) | - |
| U3 | F.Mask (5Top3) | | - | 0.9962 ±0.0005 | - |
| U3 (17 lands) | F.Mask@3Top2 | | - | 0.9971 ±0.0005 | - |
| U5, 8 lands (x 150) | F.Cu / F.Mask | 647-797 | 1.0011 ±0.0010 / 1.0025 ±0.0009 | (rows not whole-mil) | |
| J2 contacts (x 79) | F.Cu / F.Mask | 905-984 | 0.9980 ±0.0011 / 0.9988 ±0.0010 | | |
| J2 tabs (x 137; offsets decided from the photos, not independent) | F.Cu / F.Mask | 876-1013 | 1.0026 / 1.0019 | | |
| J1 (x 150, 4 clean lands; J1.6 / J1.8 in the pour) | B.Cu / B.Mask | 960-1160 | 1.0033 / 1.0002-1.0024 | y 50: 0.9975 ±0.0026 | |
| U6 / L2 / L5 (y 59) | B.Cu | 1014-1105 / 446-491 | | 1.0035 / 1.0036 / 0.9980 (±0.0013-0.0022) | |
| X1 (y 55) / R2 (y 47) | B.Cu | 930-969 / 148-170 | | 1.0042 / 0.9937 ±0.003 | |
| L1 / L4 (x 63, 2 lands each) | B.Cu | 1146-1210 | 1.0047 / 1.0025 | | |

- U2 fit: rms 0.16 mil per axis; shear terms ≤ 0.0006 (about 0.17 mil over 283); quadratic terms ≤ 0.1 mil at the
  corners.
- U2 against an exact 0.8 mm grid: worse (y rms 0.36 against 0.17). This confirms step 1's whole-mil pattern; the
  anisotropy stays the same (0.9970).
- Metric pitches instead of the whole-mil pattern change U3's s_y by -0.03 % and J2's s_x by +0.08 %.

## 2. Is it uniform?

- **Precise evidence only for x ≈ 300-870.** Inside U2 every half gives a ratio of 0.996-0.997. U3 at x 313 also
  reads y short, a bit more than F.Cu at U2 (-0.42 % against about -0.28 %). The three top-face photos disagree on
  U3's y scale by 0.13 % (0.9958 / 0.9962 / 0.9971), more than their ±0.05 % errors: part of the scale is
  photo-dependent and local.
- **No precise evidence for x < 300 or x > 1000.** The only whole-mil patterns there span 50-60 mil; they scatter
  ±0.35 % (+0.36 % to -0.6 %, no trend), too little to resolve a 0.3 % effect.
- **A y scale growing with x is possible but not established.** Inside U2, s_y rises ~0.08-0.11 % from the left to
  the right half (2-3 σ), and U3 fits that trend. As a form: y' = y_c + (y - y_c)·(1 + a + b·(x - x_c)), b ≈ 3-6e-6
  per mil. L2 / L5 do not fit it.
- **Left unexplained by one x / y factor:** U3 0.1-0.16 % shorter in y than F.Cu at U2; J2's contacts x -0.2 %
  against U5 / U2's x +0.1..+0.2 %; the ±0.3 % scatter of the small parts; the long x baselines (section 4).

## 3. F.Cu against B.Cu (B = A·F)

- **Drill holes** (131 `holes` pairs; 94 circle fits): s_x 0.99999-1.00002, s_y 1.00019-1.00038 ±0.0002, offset at
  the board centre (-0.07, 0.00), residual 0.22-0.24 mil. The two faces' photos agree on the drills (what the
  pipeline aligned them on).
- **Via ring artwork** (88 rings): B/F s_x 0.99989 ±0.0001 (by region 0.9994 / 0.9996 / 1.0001), s_y **1.00099**
  ±0.0002 (by region 1.0012 / 1.0008 / 1.0010 for x 0-500 / 500-900 / 900-1400); a small shear a_xy +0.0014 (~+0.6
  mil in x from top edge to bottom edge). B rings sit (+0.20, -1.58) from F rings, the same in every region
  (+0.17..+0.32, -1.45..-1.59).
- Fiducial pairs confirm: FID4-FID5 dy 383.59 against FID1-FID2 383.21 (+0.10 %); FID5-FID6 348.72 against FID2-FID3
  348.43 (+0.08 %); x the same (944.32 / 944.34).
- Mounting-hole rings: B-F y offset -1.1 to -2.0 mil (H2 -1.96, H3 -1.13); large partial rings, less reliable.
- Rings against their own drills: F y +0.06 %; B y +0.15 %.
- **B.Cu does not carry exactly the same anisotropy**: its artwork is 0.10 % longer in y than F.Cu's, uniformly
  across the board (a physical artwork difference between the faces, since the drills agree). So F.Cu, the
  reference, is the more anisotropic face (~0.9955 against ~0.9967). The per-layer registration will absorb the
  difference and the (+0.2, -1.6) offset.

## 4. Long baselines (F.Cu rings / drills; "corrected" = x / 1.0016, y / 0.9969, the F.Cu factors)

| baseline | current frame | corrected |
|---|---|---|
| H1-H2 dx | 1122.41 / 1122.16 = **28.509 / 28.503 mm** | 28.464 / 28.457 mm |
| FID1-FID3 (and FID4-FID6) | 944.98 = **24.002 mm** | 23.964 mm |
| H2-H3 dy | 314.23 / 315.06 = 7.982 / 8.003 mm | 8.006 / 8.027 mm |
| H4-H5 dy | 177.05 / 176.82 = 4.497 / 4.491 mm | 4.511 / 4.505 mm |
| H5-H3 | 31.793 / 31.792 mm | 31.743 mm |
| TH1-TH2 | 8.039 / 8.040 mm | 8.063 mm |
| FID1-FID2 / FID2-FID3 | 12.140 / 18.928 mm | 12.157 / 18.917 mm |
| outline | 1371.84 x 472.01 = 34.845 x 11.989 mm | 1369.65 x 473.48 = 34.789 x 12.026 mm |

- **x points against a board-wide x stretch:** both long x baselines land on round mm in the current frame (within
  0.002-0.009 mm), and both are whole mils too (1122 mil = 28.499 mm, 945 mil = 24.003 mm). If the designer placed
  them from mm values, the frame's x is right at board scale within ~±0.03 %, and U2's +0.14 % x is local.
- **y inconclusive:** the ring-to-drill spread (0.02 mm) is as large as the effect.

## 5. Implications (one correction about U2's centre (725.55, 198.73), U2 stays put)

| point | F.Cu factors (1.0016 / 0.9969) | U2 B.Cu factors (1.0014 / 0.9982) |
|---|---|---|
| left end | x +1.16 | x +1.01 |
| right end | x -1.03 | x -0.90 |
| top edge | y -0.62 | y -0.36 |
| bottom edge | y +0.85 | y +0.49 |
| H4 | (+1.09, 0.00) | |
| H2 | (-0.91, -0.36) | |
| H3 | (-0.91, +0.61) | |
| U3 | (+0.66, +0.33) | |
| outline becomes | 1369.65 x 473.48 | 1369.92 x 472.86 (34.796 x 12.011 mm) |

If it is not uniform, a global factor does not capture it. The simplest candidate is a y scale linear in x (a
bilinear xy term, section 2), not established. A photo-dependent, tile-like local scale (the U3 spread across photos)
would not fit any global field.

## Recommendation: keep one scale, as on A and D

- Even if the effect were uniform, it moves the board ends by at most ~1.0-1.2 mil in x and 0.6-0.85 mil in y (2-3x
  the measurement noise).
- Its board-wide form is not established: the x part is contradicted by the round-mm long baselines; the y part is
  supported only between x ≈ 300 and 870.
- The two faces' artworks differ by 0.1 % in y anyway: no single correction is right for both.
- An unverified correction could add as much error at the ends as it removes.
- If something is corrected anyway, the only consistently supported part is a y-only factor of ~0.997 on F.Cu (top
  edge -0.6, bottom edge +0.85 mil).

## Still open

- The x / y scale at x < 300 and x > 1000 (no long whole-mil pattern there).
- Whether the long baselines really are round-mm design values.
- The 0.13 % disagreement between the top-face photos on U3.
- The B/F shear (+0.0014) and the larger B-F y offsets at the mounting-hole rings: the per-layer registration should
  show both.

## Crops (`work\C\views\r4s\`; red + = measured centre with its offset from the drawn land)

- `crop1_U3_top_FCu.png`: U3.1-U3.4 at zoom 14; the photo lands sit 0.35-0.52 mil below the drawn whole-mil lands.
- `crop2_U3_bottom_FCu.png`: U3.20-U3.23; the photo lands sit 0.1-0.66 mil above them (the 208-mil row reads 207.13).
- `crop3_U2_topleft_BCu.png`: U2 A10 / A9 / B10 / B9 at zoom 12; balls +0.14..+0.32 mil low in y, x within ±0.25.
- `crop4_U2_bottomleft_BCu.png`: U2 J10 / J9 / K10 / K9; K10 / K9 sit 0.51-0.53 mil high (U2's y span 0.8 mil short
  over 283).

Scratch scripts and raw numbers (`mb.py`, `u2*.py`, `u3.py`, `cut*.py`, `rings*.py`, `base.py`, `*.json`,
`holes_*.txt`) in the same folder. No project file edited, no git, no draw.py.

Agent usage: ~221k tokens, 49 tool calls, ~18 min.
