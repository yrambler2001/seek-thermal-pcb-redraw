# Step 7a survey: board B bottom side, mask and silkscreen (surveyor smbb)

Report only: no decision file written. Crops: `work/B/views/smbb/`.

**Photos used:** `B.Mask` (2Bottom, "photo 1", the main one), `B.Mask@4Bottom2` ("photo 2", every size cross-checked),
`B.Cu` (copper under the mask, board edge), `B.Notes` (the user's red marks; texts and marks only).

**Coordinates:** mil, top view (bottom texts would read mirrored), origin top-left, y down. **The mask photos are not
registered yet** (rgmb is fitting them): every position below is a photo coordinate. On both photos the land openings sit
on average **(-1.7, +1.25)** (photo 1: 0402 median (-1.67, +1.23), 49 / 52 lands; U2 balls (-1.83, +0.91); TPs (-1.72,
+1.40); FIDs (-1.58, +1.29)) and **(-1.72, +1.31)** (photo 2) from their drawn lands: photo misregistration plus the fab's
mask shift. Sizes (opening widths, expansions = (opening - land) / 2 per axis, line widths) are registration-free; the
windows are also given relative to their land fields.

**How the numbers were taken:** only `measure.py` (`cut`, `circle`, `edgeline`, `edges`, `level`), batched at points and
segments I chose by small helper scripts (no region extraction or thresholding of my own). Mask edges: **s channel, fixed
threshold 120** (mask s 165-223, everything inside an opening s 0-75); `cut --dark` through the land centre at 4-6
offsets per axis, keeping only cuts whose both crossings face plain mask (s >= 165 at 1.5 mil outside each edge) and
lying within 1.0 of the cut median. Confirmed with `--mark` on crops (`r10_2_marks.png`: the crossings fall on the thin
light rim at the outer edge of the dark band round each opening; `u4_marks.png`: the fitted window corners sit on the
window corners). Threshold sensitivity (5 lands): thr 85 / 120 / 150 changes the expansion by -0.35 / 0 / +0.4.
Silk: gray channel, local Otsu (`cut` light plateaus); a fixed gray 170 gives ~0.4 narrower lines.

## Main findings in short

- **Land openings are smaller than on C and fairly uniform: ~2.6 per side for the 0402s** (both photos, ~50 lands each,
  sd 0.2-0.3), **2.2 for U2's balls** (opening d 19.8), 2.5-2.9 for the rest (TP 2.9, FID 2.7, J1 2.6, J ovals 2.7, J3
  ~3.2, L1 / L4 2.7, L8 2.85, Q1 2.5, H1-H3 3.1, H4 / H5 2.65, TH2 2.65).
- **U2.A1 is NOT larger** (d 18.7 / 19.1, the smallest), unlike C. Photo 1 shows a row gradient over the BGA (row A 19.3
  -> row K 20.3) that photo 2 does not (19.7-20.0): a photo effect, not print.
- **J1.1's opening is an octagon** (32.5 x 24.2, ~7-mil 45-degree chamfers) while J1.2-J1.10 have oval openings that
  follow the lands. **TH1's opening fits its F.Cu pad size** (62.0 x 53.6 + 2.65 / 2.4), not its smaller B.Cu pad.
- **Windows (no mask inside, brown laminate between the lands):** X1 (4 lands), L3 (8, base rectangle with y margin ~0
  plus 4 small tabs), R2 (8), U1 (5), R3 (8 + the exposed VDD track), U4 (7, margins 4.55 x / 4.0 y), U6 (one window per
  column of 4). **No necks** from X1's window to C20 / C21 (unlike C).
- **Vias:** all tented except the six inside the J oval lands (J3, J4, J5, J7, J8, J9). Openings next to tented vias are
  **not trimmed** (straight edges; the via ring reaches the opening edge).
- **Silk: no designator, value, board text, logo or fab mark is printed on the bottom** (both photos). What is printed:
  **U2's body outline** (closed 9.0 mm square, line ~5.2-5.6, no pin-1 mark), **two corner brackets at Q1**, **L
  brackets at U1 and U4** (pin-1 corners), **pin-1 dots at X1, L3, U6 and J1** (d ~6). All match the user's red marks.
- **Silk is not cut back at tented vias** (U2's outline crosses / touches 7 via rings; U1's and U4's L marks run onto
  vias; J1's dot touches a via). **The printed silk sits ~(-0.9, +3.2..3.6) from the mask** on both photos (U2's outline
  centre is (-2.6, +4.4) from U2 on photo 1, the mask (-1.7, +1.25)).
- **Board edge:** the mask stops ~4.8 short of the left end and 0.2-1.5 short of the drawn right edge (2.8-4.1 short of
  photo 1's visible board edge); it reaches the top and bottom edges.

## 0. Appearances (for maskcheck)

`measure.py level B.Mask X Y --r 0.5-0.8` medians, gray / s / h / v (OpenCV HSV, h 0-180).

| appearance | what it is | sample points (x, y) | gray | s | h |
|---|---|---|---|---|---|
| dark green | mask over laminate | (1000, 20), (300, 290), (1100, 450), (850, 450), (620, 320), (1015.5, 288) | 68-92 | 184-219 | 81-85 |
| lighter green | mask over copper (traces, pours) | (420, 100), (700, 440), (1180, 320), (1035, 325), (1015.5, 309) | 109-141 (v 149-190) | 165-223 | 71-76 |
| light green ring with a thin light rim | tented via ring (the hole shows dark: (1017, 301) 71 / 80) | (1015.5, 295.5), (1020.5, 300), (1010.5, 301); rim (1017, 296.5) | 124-183; rim 208 | 97-112; rim 44 | 68-73 |
| silver (solder left on the lands) | finish in openings | (351.7, 155.3), (1000, 300.9), (874.2, 51.6), (1105.9, 340.2), (1027, 301) | 210-255 | 0-58 | -- |
| saturated white / cream | lands never soldered: J ovals, TPs, FIDs, hole rings, U4's EP | (565.5, 418.9), (298.6, 398.6), (290, 432.6), (225, 74.1), (1300, 218) | 252-255 | 0-7 | -- |
| brown / dark brown | bare laminate inside a window | (956.4, 96.9) X1, (1050.3, 216.1) L3, (374.5, 255.7) R2, (1280, 195) U4, (958, 322.7) R3 | 83-112 | 39-74 | 22-74 |
| white, matte grey, stair-stepped edges | silk ink (only on mask) | (552, 200), (700, 21), (907.5, 200), (700, 373) U2 outline; (103, 266) Q1; (397.8, 275) U1; (1245, 264) U4; (991, 46.7) X1 dot; (938.3, 388.8) J1 dot | 194-235 | 9-49 | 51-91 |
| light band at the right end | board side / edge bevel (not ink) | (1385, 250), (1384.5, 330) | 200-229 | 29-50 | -- |
| black | outside the board | (1388, 120) | 0 | 0 | -- |

How to tell them apart on B:
- Mask (over laminate or copper) is s >= 165 everywhere except the tented via rings (s 97-112) and the thin light rims at
  opening edges. **Everything inside an opening is s <= ~75**, so one s threshold (~120) splits mask / not-mask.
- **Bare laminate in a window has h 22-74** (C's laminate was h 77-94): an h-based laminate rule from C would miss it;
  on B a plain `s <= ~90` (any h) catches laminate, finish and ink, and stays clear of mask (165+); the via rings (97-112)
  are excluded by maskcheck's via discs anyway.
- Silk vs silver: they overlap in s (9-49 vs 0-58) and gray; silk lies only on mask, silver only inside openings.
- Mask over copper is not separable from mask over laminate by s; v / gray separates them (v 149-190 vs 92-119).

## 1. Mask openings per land type

### 0402 (`SMD0402_P1.0mm`, land 17.70 x 17.70; 64 lands)

Expansion per side, x / y, photo 1 | photo 2 ("-" = no clean cut on that axis: trace exit, via, neighbour):

```
C5.1    2.28  2.11 |  2.22  2.43   C5.2    2.51  2.39 |  2.28  2.17   C17.1   2.34  2.38 |  2.30  2.70
C17.2   2.55  2.09 |  2.32  2.37   C10.1   2.87  2.79 |     -  2.63   C10.2   3.08     - |  2.84  2.98
R9.1    2.31  2.05 |  2.46  2.70   R9.2    2.52  2.30 |  2.69  2.46   C11.1   2.47  2.07 |  2.38     -
C11.2   2.81     - |  2.55  2.34   C27.1   2.54  2.04 |     -  2.38   C27.2   3.11  2.47 |  2.44  2.41
R22.1      -  2.02 |     -  2.10   R22.2   2.37  2.24 |  2.25  2.34   C14.1   2.45     - |  2.47  2.31
C14.2   3.13  2.39 |     -  2.40   L27.1      -  2.64 |  2.93  2.49   L27.2   2.35     - |  2.21     -
C7.1       -     - |  2.56  2.57   C7.2    2.70  2.58 |  2.55  2.41   R8.1       -     - |     -  2.40
R8.2    2.52  2.68 |  2.28  2.47   C3.1    2.87  2.99 |  2.66  2.81   C3.2    2.93  2.63 |  2.63  2.47
C4.1    2.92  2.93 |  2.65  2.97   C4.2    3.08  2.54 |  3.03  2.50   C15.1   2.77  2.68 |  2.77  2.50
C15.2   3.00  2.64 |  2.81  2.53   C16.1   2.53  2.80 |  2.38  2.73   C16.2   3.10  2.42 |  2.71  2.21
C28.1   2.49  2.68 |  2.69  2.76   C28.2   2.97  2.44 |     -  2.66   R28.1   2.47  2.34 |  2.42  2.59
R28.2   2.89  2.49 |  2.79  2.60   C26.1      -  3.02 |     -  2.81   C26.2      -  3.00 |  2.69  2.72
C24.1      -  2.93 |  2.31  2.65   C24.2   3.13  3.01 |  2.79  2.79   C19.1   2.86     - |  2.57     -
C19.2   2.97  3.09 |  2.72  3.13   C9.1       -  2.75 |     -  2.68   C9.2       -  3.05 |     -  2.93
C8.1       -  2.70 |     -  2.47   C8.2       -  2.95 |  2.97  2.91   C6.1       -  2.87 |     -  2.68
C6.2       -  2.91 |     -  2.80   C18.1   2.77     - |     -  2.50   C18.2   2.56  2.47 |  2.57  2.54
C20.1   2.54     - |  2.73  2.64   C20.2   2.32     - |  2.82  2.69   C21.1   2.66  2.40 |  2.56  2.51
C21.2   2.70  2.52 |  2.37  2.70   R10.1   2.50  2.04 |  2.86  2.58   R10.2   2.41  2.31 |  2.78  2.65
R11.1      -  2.29 |  2.27  2.60   R11.2   2.42  2.43 |  2.63  2.73   R24.1   3.87  2.51 |  2.43  2.30
R24.2   2.95  2.29 |     -  2.21   R19.1   2.38  2.83 |  2.22  2.77   R19.2   2.69  2.81 |  2.54     -
C23.1   2.67     - |  2.41  2.51   C23.2   3.01  3.01 |  3.09     -   C1.1    2.82  2.56 |  2.95     -
C1.2       -     - |  2.40  2.60
```

- Photo 1: **x 2.72** (n 49, sd 0.30, 2.28-3.87), **y 2.57** (n 52, sd 0.31, 2.02-3.09).
- Photo 2: **x 2.58** (n 50, sd 0.23, 2.21-3.09), **y 2.58** (n 58, sd 0.21, 2.10-3.13).
- **Mean ~2.6** (opening ~22.9 square). Groups: the left group C3 / C4 / C15 / C16 and the bottom row C26 / C24 / C19 read
  ~2.8-3.0, the R9 / C11 / C27 / R22 column and R10 / R11 ~2.1-2.5: within the spread on both photos.
- Outliers (one photo only): R24.1 x 3.87 (photo 1; 2.43 on photo 2). Without the plain-mask filter, R19.2 / C23.1 / C23.2
  read y 3.3-4.2: their cuts run into the VDD / BUCK_FB trace exits; not real.
- Corners rounded, r ~2-3 by eye (`r10_2_marks.png`). No land has an opening smaller than the land.

### U2 balls (round, drawn d 15.45; all 100)

`circle --ch s --thr 120 --rmax 15` at every ball (clean = rms <= 3 px and >= 75 % of rays):

| ball | photo 1 d / exp | photo 2 d / exp | | ball | photo 1 | photo 2 |
|---|---|---|---|---|---|---|
| A1 | 18.67 / 1.61 | 19.10 / 1.83 | | F6 | 19.78 / 2.17 | 19.87 / 2.21 |
| A5 | 19.62 / 2.09 (rms 4.0) | 20.22 / 2.39 | | H8 | 19.81 / 2.18 | 19.36 / 1.96 |
| A10 | 19.21 / 1.88 | 19.68 / 2.12 | | J2 | 20.38 / 2.47 | 20.19 / 2.37 |
| C3 | 19.32 / 1.94 | 19.68 / 2.12 | | K1 | 20.45 / 2.50 | 20.15 / 2.35 |
| C8 | 19.41 / 1.98 | 19.78 / 2.17 | | K6 | 19.98 / 2.27 | 19.63 / 2.09 |
| E5 | 20.27 / 2.41 (rms 3.7) | 19.99 / 2.27 | | K10 | 19.88 / 2.22 | 19.72 / 2.14 |

- Clean fits: photo 1 **n 82, d 19.78, exp 2.17 sd 0.22**; photo 2 **n 85, d 19.80, exp 2.18 sd 0.14** (exp to d 15.45).
- Row means photo 1: A 19.34, B 19.34, C 19.44, D 19.70, E 19.80, F 19.77, G 19.88, H 20.03, J 20.22, K 20.31; photo 2:
  19.97, 19.80, 19.74, 19.78, 19.75, 19.81, 19.77, 19.74, 20.01, 19.93. The gradient is photo 1's only.
- **U2.A1 (pin 1) is not enlarged** (18.67 / 19.10). U2.E1 fits badly on both photos (rms 11-12 px): its finish has run
  out onto the trace beyond the opening (`u2e1_none.png`, yellow at (884, 180)); the opening itself looks normal.
- Ball openings sit ~0.35 higher in y than the 0402 openings on both photos (offset y +0.91 / +0.98 vs +1.23 / +1.31).
- Web between ball openings: pitch 31.5 - 19.8 = **11.7**.

### Test lands TP (round d 17.25) and fiducials FID (d 27.44)

| land | photo 1 d / exp | photo 2 d / exp | | land | photo 1 | photo 2 |
|---|---|---|---|---|---|---|
| TP1 | 23.50 / 3.13 | 22.85 / 2.80 | | TP8 | 23.14 / 2.94 | 23.03 / 2.89 |
| TP2 | 23.72 / 3.24 | 23.66 / 3.21 | | TP9 | 22.53 / 2.64 | 22.56 / 2.65 |
| TP3 | 21.81 / 2.28 (rms 4.8) | 22.46 / 2.61 | | FID4 | 28.91 (rms 4.3, bad) | 32.41 / 2.48 |
| TP4 | 22.94 / 2.84 | 22.43 / 2.59 | | FID5 | 33.70 / 3.13 | 32.90 / 2.73 |
| TP7 | 23.81 / 3.28 | 23.52 / 3.14 | | FID6 | 32.64 / 2.60 | 32.81 / 2.69 |

- TP: photo 1 (without TP3) 3.01, photo 2 2.84 -> **~2.9** (opening d ~23.0). FID: **~2.7** (opening d ~32.9).

### J1 (2 x 5 oval lands 24.75 x 17.75 at 50 mil)

| land | exp x ph1 / ph2 (cuts near the long axis) | exp y ph1 / ph2 |
|---|---|---|
| J1.1 | 3.83 / 3.49 (octagon, below) | 3.29 / 3.19 |
| J1.2 | - / 2.29 | 2.46 / 2.28 |
| J1.3 | 2.87 / 2.60 | 2.53 / 2.51 |
| J1.4 | 2.83 / 2.56 | 2.64 / 2.32 |
| J1.5 | 2.72 / 2.58 | 2.69 / 2.31 |
| J1.6 | 3.52 / 2.80 | - / 2.40 |
| J1.7 | - / - (VE032 next to its left end) | 2.39 / 2.14 |
| J1.8 | 3.94 / 3.26 | 2.63 / 2.31 |
| J1.9 | 2.65 / 2.31 | 2.59 / 2.31 |
| J1.10 | 2.95 / 2.76 | 2.46 / 2.32 |

- J1.2-J1.10: **x ~2.7 / y ~2.5 -> 2.6**; the openings are ovals following the lands (`j1_none.png`). J1.6 / J1.8 x read
  larger (GND lands: copper joins their left ends).
- **J1.1 (pin 1): an octagonal opening** (`j1_1_none.png`): across x 32.9 / 32.1, across y 24.3-24.6 / 23.8-24.1, both
  45-degree diagonals 30.4-30.65 / 30.1 -> a rectangle ~32.5 x 24.2 with ~7-mil chamfered corners (photo 1 7.1, photo 2
  6.75), while the J1.1 land itself is oval like the others (`j1_1_cu.png`).
- J1.7's left end: the tented via VE032 (1096.1, 384.6) sits at its left end; J1.7's opening is not cut round it.

### Oval contact lands J3-J9 (each with an L via inside)

| land | across (exp) ph1 / ph2 | along (exp) ph1 / ph2 |
|---|---|---|
| J4 (49.55 x 17.35) | - / 2.66 | - / 1.95 (2 cuts) |
| J5 | 3.01 / 2.78 | - / 2.17 |
| J7 | 3.55 (3 cuts) / 2.94 | - / 2.79 |
| J8 (vertical) | 3.09 / 2.81 | 2.52 / 2.54 |
| J9 (57.48 x 17.73) | 2.82 / 2.71 | 2.72 / 2.55 |
| J3 (76.2 x 17.2 at 45 deg) | photo 2 23.45 -> 3.1 | photo 2 82.8 -> 3.3 |

- **~2.7** for J4-J9 (2.0-3.55); **J3 ~3.2** (photo 1's cuts are split by the via hole). Their vias are open inside
  the land openings (they are part of the lands).

### Other two-terminal lands and Q1

| land type | per land exp x / y, photo 1 | photo 2 | mean |
|---|---|---|---|
| L1 / L4 (0603, 33.05 x 29.00) | L1.1 2.70 / 2.40, L1.2 2.75 / 2.38, L4.1 2.78 / 2.99, L4.2 3.03 / - | 2.43 / 2.43, 2.90 / 2.59, 2.57 / 3.10, 2.99 / - | **2.7** |
| L8 (0805, 44.75 x 52.97) | L8.1 3.13 / 2.72, L8.2 3.04 / 2.95 | 2.67 / 2.64, 2.87 / 2.69 | **2.85** |
| Q1 (SOT523, 18.40 x 11.60) | Q1.1 2.20 / 2.98, Q1.2 2.09 / 2.49, Q1.3 2.76 / 2.97 | 2.49 / 2.92, 2.00 / 2.43, 2.31 / 2.84 | **2.5** (x 2.3 / y 2.8) |

- L4.2's bottom edge is scuffed (mask damage, below).

### Holes (`circle --ch s --thr 120`)

| hole | ring / pad | opening d ph1 / ph2 | exp | remark |
|---|---|---|---|---|
| H1 | 95.73 | bad fit / 101.46 | 2.87 | photo 1 fit fails (stain) |
| H2 | 95.73 | bad fit / 101.97 | 3.12 | photo 1: hazy residue on the ring (1300-1330, 25-60) |
| H3 | 95.73 | 102.53 / 102.33 | 3.40 / 3.30 | |
| H4 | 52.64 | bad fit / 58.05 | 2.70 | |
| H5 | 52.64 | 58.09 / 57.68 | 2.73 / 2.52 | |
| TH2 | 60.03 | bad fit / 65.36 | 2.66 | |
| TH1 | B.Cu oval 58.9 x 52.7 (F.Cu 62.0 x 53.6) | x 480.2-547.5 = 67.3, y 20.0-78.4 = 58.4 (both photos, `edges` x 3 / y 3) | vs B.Cu pad 4.2 / 2.85; **vs F.Cu pad 2.65 / 2.4** | the opening follows the F.Cu pad size |
| H6-H13 (NPTH, drill 29.53) | -- | photo 2 first edge: 37.3, 36.2, 39.6, 35.2, 34.4, 35.3, 35.1, 33.3 | ~2-5 | rough: frayed white hole edge; a second faint ring at r ~19-22 (`h13_none.png`) may be the real mask edge |

- **H1-H3 ~3.1, H4 / H5 ~2.65, TH2 2.65; TH1: F.Cu pad + ~2.5.**
- TH1's opening right edge (547.5) is only ~2 from the outer edge of U2's silk outline (549.5).

### Lands next to tented vias, webs, mask-defined lands

- **Not trimmed round tented vias** (unlike D): C10.1 / C9.1 at VE024 (1017.0, 300.8): gray `edges` at y 294-307 give
  straight opening edges at x 1008.4-1008.9 (C10.1 right) and 1021.1-1021.6 (C9.1 left); the via ring (photo centre
  ~1015.3, r 7.75) reaches the edges (0-1 overlap) (`c9via_none.png`). The same along the C10-C6 row (VE025, VE026), at
  C26.2 / VCW030, J1.7 / VE032, and U4's window bottom / VE021, VE022 (rings touch the straight edge, `u4_vias.png`).
- **No land has an opening smaller than its land.** L3's window base has ~0 margin in y (section 2).
- **Lands sharing one opening:** X1 (4), L3 (8), R2 (8), U1 (5), R3 (8), U4 (7), U6 (4 + 4, one window per column).
- **Narrowest mask webs** (photo, between openings / windows):

| place | width |
|---|---|
| TH1 opening right edge to U2's silk outline (not an opening) | ~2 |
| R3 window right (977.7) to C10's openings (left ~987.1) | ~9.4 |
| X1 window bottom (142.8) to C21's openings (top ~153; C21.1 bumps up to ~148 at x 930) | ~5-10 |
| X1 window top (54.6) to C20's openings (bottom ~43.6; C20.2's V-stub to ~44) | ~10.6-11 |
| BGA ball openings | 11.7 |
| 0402 rows at 35 pitch (C27/C11/R9 column, R24/R19/C23, R10/R11, C3/C4) | 11.6-12.2 |
| C10-C6 row openings (with tented vias VE024-VE026 in the webs) | 12.6 |
| R2 window right (392.8) to U1 window left (406.0) (U1's silk L between) | 13.2 |
| X1 window right (989.9) to U6 left window (1003.9) (X1's dot between) | 14.0 |
| U6 column windows | 58 apart |

## 2. Windows and other openings

Edges by `edgeline --ch s --thr 120 --len 4 --step 0.5` (10-200 points per edge, rms 0.03-0.9), photo 1 [photo 2 in
brackets]. "Field" = the drawn lands' outer extents; margins = (window - field) / 2 per axis; offset = window centre -
field centre (photo + fab, not final). Corners square (r ~1 by eye) unless said.

| window | left | right | top | bottom | size | field | margins x / y | offset |
|---|---|---|---|---|---|---|---|---|
| **X1** (4 lands) | 919.8 [919.6] | 989.9 [990.1] | 54.6 [54.5] | 142.8 [143.0] | 70.2 x 88.3 | 64.3 x 82.0 (924.2-988.5, 55.9-137.9) | **2.95 / 3.15** | (-1.5, +1.9) |
| **R2** (8 lands) | 352.8 [352.5] | 392.8 [392.7] | 227.7 [227.6] | 286.3 [286.1] | 40.0 x 58.6 | 35.55 x 55.2 | **2.2 / 1.7** | (-2.3, +1.3) |
| **U1** (5 lands) | 406.0 [405.4] | 467.15 [467.4] | 233.8 [233.6] | 277.1 [276.85] | 61.2 x 43.3 | 56.5 x 37.4 | **2.35 / 2.95** | (-2.2, +1.7) |
| **R3** (8 lands) | 937.4 [937.7] | 977.7 [977.8] | 294.6 [294.9] | 353.5 [353.7] | 40.3 x 58.9 | 35.5 x 55.2 | **2.4 / 1.85** | (-2.0, +1.35) |
| **U4** (7 lands) | 1242.2 [1242.4] | 1359.4 [1359.6] | 183.1 [183.55] | 254.1 [254.3] | 117.2 x 71.0 | 108.1 (side lands' ends) x 63.0 (EP) | **4.55 / 4.0** | (-1.75, +0.9) |
| **U6 left** (U6.1-4) | 1003.9 [1003.8] | 1036.3 [1036.5] | 34.5 [34.2] | 108.0 [107.9] | 32.4 x 73.5 | 26.8 x 69.0 | **2.8 / 2.25** | (-1.4, +1.6) |
| **U6 right** (U6.5-8) | 1094.6 [1094.4] | 1126.5 [1126.6] | 34.2 [34.2] | 108.2 [107.8] | 31.9 x 74.0 | 26.8 x 69.0 | **2.55 / 2.5** | (-1.5, +1.5) |
| **L3** base (8 lands) | 1014.6 [1014.6] | 1083.0 [1083.1] | ~181.6 | ~252.9 | 68.4 x 71.3 | 64.3 x 71.0 (1018.2-1082.5, 180.6-251.55) | **2.05 / ~0.15** | (-1.5, +1.0) |

What shows inside and special shapes:
- **X1** (`x1_none.png`, `x1_cu.png`): brown laminate round the 4 silver lands; no webs. **No necks**: C20.2's opening
  has a V-shaped stub down along the XTAL1 trace to y ~44 (x 966-977; `x1_tr.png`) and C21.1's opening a bump up to y
  ~148 at x ~929-934 (photo 1; ~152 on photo 2; `x1_bl.png`), but mask (~5-10) stays between them and the window. Left of
  X1.3 at (910-920, 118-124) photo 1 shows a bright patch on the XTAL2 trace: a reflection (photo 2: mask; `x1_left.png`).
- **L3** (`l3_none.png`, `l3_top.png`, `l3_bot.png`): base rectangle whose top / bottom edges lie at the lands' outer
  edges (y margin ~0), plus **four tabs ~4 deep** at the inner ends of the corner lands:
  - top, over L3.8's right end: y **177.1-178.5** at x **1030-1042** (vertical sides);
  - top, over L3.1's left end: sloping from 181.4 (x 1055) to **177.0 at x 1062-1065**, back to 180.6 at x 1067;
  - bottom, under L3.5's right end: y **256.7 [256.25]** at x **1031.3-1042.7 [1031.5-1041.6]** (left side slanted 1031-1034);
  - bottom, under L3.4's left end: y **256.7 [256.3]** at x **1054.9-1065.3 [1056.1-1064.8]**.
  - top edge samples (photo 1, `edges` V-profiles): x 1016 181.9, 1020 182.4, 1026 180.9, 1030 178.5, 1034 177.1, 1038
    177.9, 1042 178.2, 1046 181.4, 1050 181.4, 1054 181.3, 1056 180.5, 1058 179.5, 1060 178.4, 1062 177.5, 1064 177.0,
    1066 178.4-179.2, 1068 181.3, 1072 181.5, 1076 181.6, 1080 181.8, 1082 182.0.
  - Inside: brown laminate between all lands; L3.5's silver reaches into the bottom-left tab. The left edge is rough (rms
    0.76) where L3.7 / L3.6's traces leave.
- **R2** (`r2_none.png`): one window, brown laminate, **no webs** (not even stubs); the bottom edge sits ~0.5-1 lower
  (286.7-287.5) at x 356-370 where R2.1's trace leaves.
- **U1** (`u1_m1.png`): brown laminate between the lands; the GND copper from U1.2 to the centre land shows silver. The
  top edge rises ~1.7 (to ~232.1) at x ~412-420 where U1.2's trace leaves.
- **R3** (`r3_none.png`): brown laminate; the right column R3.5-R3.8 (all VDD) is one continuous silver strip: the VDD
  track TBF022 (x 970.9) runs along them inside the window.
- **U4** (`u4_none.png`, `u4_marks.png`): one window over all 7 lands with margins **4.55 (x) / 4.0 (y)** (on C the
  window height was the EP's). Inside: EP + U4.6 + the GND copper between them = one silver area; U4.4 + U4.5 joined by
  VIN copper (silver); brown laminate between U4.1-U4.3 and the EP, round the VIN copper (x ~1320-1335) and in the
  diagonal gap below the EP's left side. Small notch at the top-right corner (1352-1359, 183-187).
- **U6** (`u6_none.png`): one window per column, brown laminate between the lands, no webs; traces leave through the
  inner sides. A light patch on the laminate between U6.7 and U6.8 (1104-1124, 85-93): residue.

**Vias in openings:** only the six vias inside the J oval lands (VW003 in J3, VW001 J4, VW032 J5, VE001 J7, VE010 J8,
VE036 J9; ring s 0-17). `level --ch s` at 8 points on every via ring (r 5.5, 138 vias): every other via reads s >= 36
(median), all tented by eye where checked (lowest: VE020 36 and VW018 54 lie under U4's / U1's silk L; VE027,
VCE015, VCE013, VCW027 etc. 57-80 touch an opening edge or a silk line; `ve027.png`, `vce015.png`). No via has an
opening of its own; none lies inside a window (VE021 / VE022 touch U4's window bottom from outside).

**Board edge** (`edges --ch s --thr 120`, `level` profiles, `leftend_none.png`):
- **Left end:** the mask starts at x **4.3-5.1** (photo 1, y 220-330) / **4.4-5.4** (photo 2); the copper photo's board
  starts at x ~-1.0; between: bare laminate (gray 60-105, s 70-125). **Bare strip ~4.8 from the drawn outline.**
- **Right end:** the mask ends at x **1382.4-1383.7** (photo 1, 6 rows) / **1383.2-1383.6** (photo 2); drawn outline
  1383.89; beyond it a light band (board side, gray 200-229, s 30-50) to 1386.5 (photo 1) / ~1385 (photo 2), then black.
  **0.2-1.5 short of the drawn outline, 2.8-4.1 short of photo 1's visible edge.**
- **Top / bottom:** the mask reaches the outline (top: s > 150 from y ~0; bottom: to y ~472-473; outline 0 / 472.39).

## 3. Silkscreen inventory

**No designator, value, board text, logo or fab mark is printed on the bottom** (both mask photos, all 8 tiles at zoom
4, and the report-only maskcheck WHITE list: every white blob outside the openings is one of the items below or damage).

| # | kind | place (photo, ink) | rot | notes photo |
|---|---|---|---|---|
| 1 | U2 body outline, closed rectangle | line centres x 552.06 / 907.55, y 21.31 / 374.31 | 0 | outline visible, no red mark |
| 2 | Q1 corner bracket (top-right corner of the body) | horizontal bar y 265.9, x 89.7-117.0; vertical bar x 111.2, y 262.9-279.3 | -- | red bracket on it |
| 3 | Q1 corner bracket (bottom-right corner) | horizontal bar y 330.45, x 88.75-115.1; vertical bar x 111.2, y 316.3-333.5 | -- | red bracket on it |
| 4 | U1 pin-1 L (bottom-left corner, U1.1) | vertical bar x 397.8, y 263.55-290.3; horizontal bar y 287.0, x 396.7-415.1 (ends on via VW018's ring; a little ink round that via's right side ~(422-426, 285-289)) | -- | red L on it |
| 5 | U4 pin-1 L (bottom-left corner, U4.1), wrapped round the tented via VE020 (1239.4, 259.9) | vertical bar x 1234.6, y 246.7-258.7 (into the via); horizontal bar y 263.3, x 1233.1-1257.3 | -- | red L on it |
| 6 | X1 pin-1 dot (by X1.1, right of C20.2, above the window's top-right corner) | (991.0, 46.7) | -- | red dot |
| 7 | L3 pin-1 dot (above L3.1, just above the window's top edge) | (1070.8, 178.0) | -- | red dot |
| 8 | U6 pin-1 dot (below U6.1, on a trace) | (1020.7-1021.4, 118.8-119.9) | -- | red dot |
| 9 | J1 pin-1 dot (left of J1.1, touching via VCE030's ring) | (937.0-938.8, 388.9-389.2) | -- | red dot |

Nothing at R2, R3, L1, L4, L8, J3-J9, the TPs or the passives (no red marks there either).

## 4. Silkscreen sizes

**Texts:** none printed (no cap height / advance to give).

**U2 body outline** (`cut` gray Otsu, 8 spots per side, photo 1 [photo 2]):

| side | centre | widths | mean |
|---|---|---|---|
| left | x 552.06 sd 0.35 [552.11] | 3.25, 5.15, 3.00, 6.58, 5.59, 6.30, 6.15, 4.59 | 5.08 (5.73 without the < 4 spots) |
| right | x 907.55 sd 0.41 [907.47] | 6.06, 5.32, 5.55, 5.74, 4.74, 4.93, 3.35, 5.70 | 5.17 (5.43) |
| top | y 21.31 sd 0.27 [21.69] | 5.37, 6.06, 4.91, 3.47, 5.23, 5.92, 5.84, 6.00 | 5.35 (5.62) |
| bottom | y 374.31 sd 0.29 [374.77] | 5.97, 5.70, 6.59, 5.32, 3.55, 4.49, 5.32, 5.77 | 5.34 (5.59) |

- Fixed gray 170: 4.68 / 4.83 / 4.56 / 5.12 (photo 2 4.67 / 4.85 / 5.30 / 5.03). The < 4 readings are spots where the ink
  is thin / partly missing.
- **Size (line centres) 355.5 x 353.0** (9.0 mm = 354.3); outer ink box ~x 549.5-910.1, y 18.6-377.0.
- **Centre (729.8, 197.8) [729.8, 198.2]; U2's centre (items.py) (732.43, 193.38): (-2.6, +4.4) [(-2.6, +4.85)].**
  With the openings at (-1.7, +1.25) [(-1.7, +1.3)] the silk sits ~(-0.9, +3.2) [(-0.9, +3.55)] from the mask, if the
  outline is centred on U2 by design (as on A and C).
- Closed, no gaps (`edges --thr 150` along each centreline: no crossing longer than 0.4); **square corners** (outer r <= 1,
  `u2tr2.png`, `u2bl2.png`); no pin-1 mark at any corner; ink edges stair-stepped.

**Marks** (`cut` gray Otsu, photo 1 [photo 2]):

| mark | bar / dot | widths | |
|---|---|---|---|
| Q1 top bracket | horizontal (3 cuts) / vertical (2) | 6.67 [7.04] / 8.77 [8.62] | |
| Q1 bottom bracket | horizontal (3) / vertical (2) | 6.74 [6.78] / 7.47 [7.80] | |
| U1 L | vertical (3) / horizontal (3) | 5.27 [5.27] / 5.60 [5.88] | |
| U4 L | vertical (2) / horizontal (3) | 4.31 [4.80] (3.4-6.1, uneven) / 6.38 [6.49] | |
| X1 dot | x / y cut | 6.15 x 5.87 [6.05 x 5.64]; `circle` d 6.72 [6.58] | round |
| L3 dot | x / y cut | 5.88 x 3.42 [5.89 x 3.35]; `circle` d 4.46 [4.53] | flattened against the window edge |
| U6 dot | x / y cut | 7.14 x 4.50 [6.34 x 4.58]; `circle` d 6.3 [6.6] (rms 7-8 px) | irregular, on a trace |
| J1 dot | x / y cut | 8.17 x 6.75 [5.25 x 6.22]; `circle` d 7.37 [6.76] | |

- **Line width class ~5.3-5.6 printed** (U2 outline, U1 L; 38 spots); Q1's brackets are bolder (6.7-8.8); dots ~6.
- **Q1's brackets** are mirror images about y ~298.1 (bars 265.9 / 330.45; vertical ends 279.3 / 316.3), i.e. +5.7 below
  Q1's centre on the photo (silk shift +4.4 accounts for most of it).

**Silk vs openings and vias:**
- No silk on any land or opening. Closest: U2's outline 2 from TH1's opening; U1's L vertical bar 2.3 from R2's window
  (5.6 from U1's); the L3 dot ~1.8 above L3's window; the X1 dot 4.8 above X1's window; U4's L 5-6 outside U4's window;
  U2's outline 4.5 from the C27 / C11 / R9 column's openings and 8.3 above C26 / C24 / C19's.
- **Not cut back at tented vias** (unlike C): U2's outline crosses the rings of VCE013 (912.7, 225.6), VCE015 (914.6,
  249.4) and VCW027 (561.9, 350.3), touches VCE001 (899.3, 30.9; in the top-right corner) and VCW013 / VCW017 / VCW021
  (x 558.6; `u2l_via.png`); U1's L ends on VW018; U4's L runs over VE020's ring; J1's dot touches VCE030.

## 5. Free room for the added designators (hard spots only)

A ~13-mil text needs ~14 of ink height plus clearance; these places have less between openings / silk:
1. **C27 / C11 / R9 / R22 / C14 / L27 column** (x 486-545, y 88-281): 12.1 of mask between rows, U2's outline 4.5 to the
   right, TH1 / TP9 and a via column (x ~470) on the left.
2. **C10 / C9 / C8 / C6 rows** (x 986-1118, y 286-355): 12.6 between openings in a row (vias in the webs); between the
   two rows a 16-tall band (y ~313-329) over traces; below the second row a ~21 band (y ~353-374) above J1's top row.
3. **R24 / R19 / C23 column** (x 1142-1205, y 171-264): 11.6 between rows; to the right TP8's opening (d 23 at 1225.3,
   232.6) and U4's L / via VE020.
4. **R10 / R11** (x 1137-1200, y 19-78): 11.7 between; U6's right window on the left (1126.5), J7 and FID6 on the right.
5. **X1 / U6 / C20 / C21 cluster**: X1's window to U6's left window 14 (X1's dot in it); C20 / C21 rows 10-11 from the
   window; C20 openings ~20 from the board's top edge.
6. **R2 / U1** (x 350-470, y 225-290): 13.2 between the windows with U1's L in it.
7. **U2**: no room inside the outline; outside, 4.5 (left, to the 0402 column), ~10-12 (right, to X1 / R3), 8.3 (bottom,
   to C26 / C24 / C19), 18.6 (top, to the board edge).
8. **L3 / C18 / U6 right column** (x 1040-1130, y 110-180): C18's openings 13-25 from L3's window and U6's.

## 6. What the rules would not reproduce (with places)

1. **J1.1's octagonal opening** (~32.5 x 24.2, ~7 chamfers) at (965.5, 385.5) vs oval openings for J1.2-J1.10.
2. **TH1's opening sized from its F.Cu pad** (67.3 x 58.4 at ~(513.9, 49.2)), larger than B.Cu pad + 2.6.
3. **L3's window**: base with ~0 y margin plus four ~4-deep tabs (section 2).
4. **U4's window** margins 4.55 / 4.0 with the copper between the lands exposed.
5. **R3's window** exposes the VDD track TBF022 along R3.5-R3.8; **U1's window** the GND neck U1.2 - centre land.
6. **Windows per land column at U6**; one window each for X1, R2, R3, U1 (lands' own expansion 0 there).
7. **Small opening stubs**: C20.2's V-stub down along XTAL1 (to y ~44 at x 966-977), C21.1's bump up to ~148-152 at x
   ~930 (doubtful), U1's top edge bump at x 412-420, R2's bottom edge 0.5-1 lower at x 356-370.
8. **Silk not cut back at tented vias** (section 4) and the **silk ~3.2-3.6 lower than the mask** (photo); KiCad clips
   silk at openings only if told to, and the silk drafter needs the side's silk shift from rgmb.
9. **Damage / non-design** (not to draw):
   - (52, 318): white blob on the pour edge by H8 (both photos, also on the notes photo): stray ink or lifted mask.
   - (268, 335) and (349, 281): white blobs on photo 1 only (debris).
   - (183, 412) and (205-215, 410): copper-coloured scratches through the mask (near VW029 / H11).
   - (1188-1205, 355-362): scuffed mask under L4.2's opening, debris ring at (1190, 349) (`l4_2.png`).
   - (1104-1124, 85-93): residue on the laminate in U6's right window.
   - U2.E1 (874.2, 177.6): finish run out along its trace.
   - H2's ring (1300-1330, 25-60): hazy residue (photo 1).
   - (910-920, 118-124): reflection on the XTAL2 trace (photo 1 only).
   - Photo 1's BGA row gradient (A 19.3 -> K 20.3; photo 2 flat).

## Proposed values

- **Land openings (expansion per side, centred on the lands):**

| land type | expansion | spread / note |
|---|---|---|
| 0402 `SMD0402_P1.0mm` | **2.6** | photo 1 x 2.72 / y 2.57, photo 2 2.58 / 2.58; sd 0.2-0.3 |
| U2 balls (d 15.45) | **2.2** | d 19.8; sd 0.14-0.22; A1 not enlarged |
| TP (d 17.25) | **2.9** | 2.6-3.3 |
| FID (d 27.44) | **2.7** | 2.5-3.1 |
| J1 ovals | **2.6** | x ~2.7 / y ~2.5; **J1.1 octagon** (part level) |
| J3-J9 ovals | **2.7** (J3 ~3.2) | 2.0-3.55 |
| L1 / L4 (0603) | **2.7** | 2.4-3.1 |
| L8 (0805) | **2.85** | 2.6-3.1 |
| Q1 (SOT523) | **2.5** | x 2.3 / y 2.8 |
| H1-H3 | **3.1** | 2.9-3.4 |
| H4 / H5, TH2 | **2.65** | 2.5-2.7 |
| TH1 | F.Cu pad (62.0 x 53.6) + **~2.5** | x 2.65 / y 2.4 |
| H6-H13 (NPTH) | ~2.5-3.5 (doubtful) | frayed edges |
| X1, L3, R2, R3, U1, U4, U6 | **0** (in windows) | |

  If one value for all ordinary lands: ~2.6-2.7; the BGA is smaller (2.2).
- **Windows** (photo coordinates; subtract the registration, or place by the margins / offsets of section 2):
  X1 (919.8, 54.6)-(989.9, 142.8); R2 (352.8, 227.7)-(392.8, 286.3); U1 (406.0, 233.8)-(467.15, 277.1); R3 (937.4,
  294.6)-(977.7, 353.5); U4 (1242.2, 183.1)-(1359.4, 254.1); U6 (1003.9, 34.5)-(1036.3, 108.0) and (1094.6,
  34.2)-(1126.5, 108.2); L3 base (1014.6, 181.6)-(1083.0, 252.9) + top tabs to 177.5 (x 1030-1042; 1058-1066 sloped) +
  bottom tabs to 256.7 (x 1031.3-1042.7, 1054.9-1065.3). Corners square (r ~1).
- **Vias:** tented; none needs an opening of its own (the six in the J ovals are inside their lands).
- **Silk lines:** printed ~5.3-5.6 -> drawn ~4.8-5.1 (U2 outline, U1 L); Q1 brackets 6.7-8.8 printed; U4 L 4.3-6.4.
  **Dots:** printed ~6 (Otsu) / 6.6-7.4 (`circle`) -> drawn d ~5.5-6.5; L3's ~5.9 x 3.4.
- **U2 outline:** 9.0 mm square centred on U2 (photo: 355.5 x 353.0, centre U2 + (-2.6, +4.4)); no pin-1 mark.
- **Text classes:** none printed on the bottom (the added designators use C's bottom class, the user's 4b).
- **Board ends (step 9 notes):** left ~4.8 bare; right 0.2-1.5 to the drawn outline (2.8-4.1 to the photo's edge);
  top / bottom none.

## Doubtful places (for the orchestrator)

- **Silk registration**: the silk reads ~3.2-3.6 lower than the mask (U2 outline, Q1 brackets); rgmb's fit decides.
- **L3's tabs** (sizes from 3-5 edge points each; the top-right one is sloped).
- **C21.1's bump** toward X1's window (photo 1 ~148, photo 2 ~152) and C20.2's V-stub: solder smear or opening?
- **J1.1's octagon** chamfer size (6.75-7.1).
- **NPTH openings H6-H13** (frayed hole edges, two candidate rings).
- **FID4 / H1 / H2 / H4 / TH2 on photo 1** (fits fail: stains, residue); photo 2 values used.
- **U4's L vertical bar** width (3.4-6.1, uneven, merges into via VE020).
- **The white blob at (52, 318)** (both photos): probably not a designer mark.
- **The right-end bare strip** depends on where the board edge is taken (photos differ by ~1.5).
