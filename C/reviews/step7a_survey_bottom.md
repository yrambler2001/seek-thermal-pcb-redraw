# Step 7a survey: board C bottom side mask and silkscreen (surveyor smb)

Report only: no decision file written. Crops: `work/C/views/smb/`.

**Photos used:**
- `B.Mask` (2Bottom): the main photo.
- `B.Mask@4Bottom2`: cross-checks of the 0402 openings and the BGA openings.
- `B.Cu`: to check whether a profile runs out over copper.
- `B.Notes`: texts only.

**Coordinates:** mil, top view, origin top-left, y down.

**B.Mask is not registered yet** (`rgm` is fitting it). Read the positions here with that in mind:
- Every position below is a **photo coordinate** on the unregistered photo.
- The single-land openings sit on average about (-1.5, -1.0) from their drawn lands on this photo: BGA (-1.51, -1.38), 0402s x -0.5..-2.1, y -0.2..-1.6. That offset is the photo's misregistration plus the fab's mask shift.
- Sizes are registration-free: widths, expansions per axis, heights, strokes and lengths.
- For the windows, the outline is also given relative to the drawn lands, so it can be placed after registration.

**How the numbers were taken:**
- Every number comes from `measure.py` on `B.Mask`, unless another layer is named.
- Helper scripts only batched `measure.py` commands at points and segments the surveyor chose: `edgeline`, `edges`, `cut`, `circle` and `level`. They called measure.py's own functions in one process.
- There was no region extraction and no thresholding of the photo by the surveyor's own code.

## Main findings in short

- **Land openings are larger here than on A / D.**
  - **0402 lands (18.95 square, all three types P39 / P40 / P41): 25.3 x 24.6.** That is an expansion of **x 3.28, y 2.82** (mean of 25 / 36 axes). The second photo gives about x 3.2 / y 2.6.
  - BGA balls: opening d 19.6 on lands of 14.68, so an **expansion of 2.45 ± 0.30**.
  - Test spots: 2.94.
  - L2 / L5, L4, L8 and R2 / R3 (y): 2.6–3.4.
  - **J1 is the exception at 1.76 (x) / 2.03 (y).**
  - Corners are rounded, r about 2 (by eye).
- **Shared windows** (no mask web inside; bare laminate shows brown, lands silver):
  - **X1:** one window round its 4 lands, with two **necks** along the traces to **C20.2** and **C21.1**.
  - **L3 (the 8-land part; not U6):** one window with two tabs at the bottom and two raised parts at the top.
  - **U4:** one window over all 7 lands. In y it is exactly the exposed pad's height (EP expansion 0); in x it is 4.5 beyond the side lands.
  - **U6:** one window per land column (4 lands each), margins 4.0–4.7.
  - **L2 / L5:** one window per land column.
  - **R2 and R3:** one window round each whole array. R2 keeps only stubs of webs.
- **Vias:** tented, as the user chose. A land opening next to a tented via is **not trimmed** (C10.1: straight edge, the via ring starts at the opening edge).
- **Silk:**
  - 50 designators, all horizontal (rot 0) and mirrored, in one size class: **ink cap height 15.8 (50 % edge; about 17–18 by eye), stroke about 5.4, string length 23.9 (2 characters) / 33.9 (3 characters).** The ink is very blobby: counters are filled.
  - L5 / L2 (and maybe L3, C1) run vertically.
  - No designator for **TP9** or **FID4–6**. **TP6** is printed (label only).
  - Part marks:
    - U2's body outline: about a 9.0 mm square, line about 5.5. Its **top side reads about 9 wide**.
    - Ink fill in U2's top-right (A1) corner merged with "U2".
    - **X1 pin-1 dot** d 7.5.
    - Probably dots merged into "U6", "U4" and "J1" (doubtful).
  - The silk keeps off openings and is cut back round tented vias.
- **Fab marks:** none found on this side.
- **Board edge:** the mask runs out to the board edge (no pull-back visible).

## 0. Appearances (for maskcheck)

Values are `measure.py level B.Mask --r 0.6–0.8` medians: gray / s / h. Points without values were picked by eye on crops.

| appearance | what it is | sample points (x, y) | gray | s | h |
|---|---|---|---|---|---|
| dark green | mask over laminate | (199, 256) measured; (600, 325), (1005, 52), (1230, 178), (960, 156) | 83 | 164–166 | 82 |
| olive / cream (more yellow on the left half, greener on the right) | mask over copper: traces, pours, tented via rings | (230, 250), (1290, 265) measured; (470, 155) the trace between L5's columns, (1235, 150), (889, 37) the via ring | 184–185 | 58–77 | 37 (left) / 83 (right) |
| silver-white | solder on lands inside openings | (215, 250), (614, 341), (1300, 220), (964, 38) | 249–255 | 0–20 | – |
| dark brown-grey, darker than the windows | copper without solder inside an opening (e.g. C5.2's lower band) | (215, 259.5) | 97 | 70 | 75 |
| brown | bare laminate inside an opening | (950, 100) in X1's window; (1047, 225) in L3's; (204, 257) a narrow band beside C5.2; (1240, 240) in U4's; (160, 280) in R2's | 82–127 | 52–71 | 35–68 |
| thin light rim, 0.5–1 wide | the mask edge (meniscus) round every opening; belongs to the opening edge | (214, 238.7) | 104 | 93 | 77 |
| white, blobby, cyan tint | silk ink (only on mask) | (850, 21) U2's outline; (890, 8) "U2"; (1000, 128) "U6"; (917, 389) "J1"; (290, 116) "TP5"; (985.7, 47.8) X1's dot | 208–243 | 38–51 | 85–92 |
| cream / gold disc or ring (not silver) | lands never soldered: fiducials FID4–6, the rings of H1, H4, H5 | (272.8, 42.9), (558.1, 426.2), (1217, 78) | – | – | – |
| dark disc in an olive / cream ring | a tented via (hole seen through the tent) | (889, 37), (924, 390), (1243, 150), (1008.5, 306.5) | – | – | – |
| black | outside the board (right end) | (1376, 120) | 0 | – | – |

**How the parts are told apart:**
- Silk vs silver: s is about 45 vs below 20, and gray about 220 vs about 250.
- Opening vs mask: in s, mask over laminate is about 165; everything inside an opening is 70 or less.
- Mask over copper (s 58–77) is **not** separable from the opening's laminate / bare copper in s. Where an opening edge lies on copper, use gray instead: silver 250 against mask over copper 185.

**The edge rule used here:** `--ch s --thr 115` (midway between 70 and 165).
- The crossing falls on the outer side of the light rim. That was confirmed with `--mark` on `c10_1_marks.png` (C10.1: all 8 marks on the rim's outer edge) and `bga_k9_marks.png`.
- Threshold sensitivity (K9, horizontal cut): thr 90 / 115 / 145 gives width 18.9 / 19.4 / 20.2, so ±0.3 per side.

## 1. Mask openings per land type

**Method (`lands.py`):**
- `edgeline B.Mask --ch s --thr 115`, 3 mil outside each drawn land side, search ±4. Rising / falling direction outward; the first crossing from the land.
- Two windows per side, at -0.42..-0.17 and +0.17..+0.42 of the side length.
- A window was dropped where `B.Cu` shows copper 3.5 or 6 mil outside the side (trace / pour under the mask, gray > 150).
- Kept windows need at least 4 points and rms ≤ 0.5.
- exp (per side) = mask edge minus drawn land edge, outward positive.
- exp x = (R - L - w) / 2 and exp y the same way. These are registration-free.
- off = opening centre minus land centre: photo plus fab, not final.

### 0402 (P39 / P40 / P41, land 18.95 x 18.95)

Columns: land | L R T B (exp per side) | exp x | exp y | off x | off y. A "-" means the side was not measurable (copper outside the side, or no clean edge).

```
C20.1  5.23 1.20 4.66 -    | 3.22 | -    | -2.02 | -        C20.2  4.88 1.37 4.21 2.32 | 3.13 | 3.26 | -1.76 | -0.94
C21.1  4.66 1.36 4.21 1.69 | 3.01 | 2.95 | -1.65 | -1.26    C21.2  5.02 1.35 4.21 1.46 | 3.18 | 2.84 | -1.84 | -1.38
R19.2  4.91 1.60 -    -    | 3.26 | -    | -1.66 | -        C23.2  5.02 1.55 -    1.51 | 3.28 | -    | -1.74 | -
C10.1  5.51 -    3.57 2.23 | -    | 2.90 | -     | -0.67    C10.2  5.43 -    3.58 2.35 | -    | 2.96 | -     | -0.62
C9.1   -    -    3.60 2.23 | -    | 2.91 | -     | -0.69    C9.2   -    -    3.62 2.15 | -    | 2.88 | -     | -0.73
C8.1   -    -    3.22 2.63 | -    | 2.92 | -     | -0.30    C8.2   -    -    3.29 2.63 | -    | 2.96 | -     | -0.33
C6.1   -    -    3.72 2.28 | -    | 3.00 | -     | -0.72    C6.2   -    -    3.79 2.39 | -    | 3.09 | -     | -0.70
C11.1  4.60 1.37 -    1.42 | 2.98 | -    | -1.62 | -        C11.2  -    -    3.68 2.51 | -    | 3.10 | -     | -0.58
R9.1   5.08 2.64 3.95 1.81 | 3.86 | 2.88 | -1.22 | -1.07    R9.2   5.23 1.92 -    2.12 | 3.58 | -    | -1.66 | -
R4.1   4.48 1.82 3.13 2.64 | 3.15 | 2.88 | -1.33 | -0.24    R4.2   -    1.91 3.01 2.64 | -    | 2.82 | -     | -0.19
R1.2   -    2.80 3.69 2.53 | -    | 3.11 | -     | -0.58    R8.1   4.56 2.88 3.65 2.32 | 3.72 | 2.98 | -0.84 | -0.67
R8.2   4.57 1.75 3.52 2.04 | 3.16 | 2.78 | -1.41 | -0.74    C3.1   4.43 1.50 3.08 1.92 | 2.97 | 2.50 | -1.47 | -0.58
C15.1  4.24 1.81 3.04 1.81 | 3.03 | 2.42 | -1.22 | -0.62    C18.2  4.37 1.91 3.59 1.59 | 3.14 | 2.59 | -1.23 | -1.00
R10.1  4.76 1.89 4.12 2.52 | 3.33 | 3.32 | -1.44 | -0.80    R10.2  5.13 1.48 3.04 1.99 | 3.30 | 2.52 | -1.82 | -0.52
R11.1  5.11 1.85 3.62 2.23 | 3.48 | 2.92 | -1.63 | -0.70    R11.2  5.26 1.43 4.75 -    | 3.35 | -    | -1.91 | -
R24.1  -    -    3.94 2.32 | -    | 3.13 | -     | -0.81    C24.1  -    -    3.56 1.97 | -    | 2.76 | -     | -0.80
C24.2  5.44 -    3.57 2.46 | -    | 3.02 | -     | -0.55    R5.1   4.67 2.35 3.62 2.19 | 3.51 | 2.91 | -1.16 | -0.71
R5.2   4.45 1.76 3.71 2.42 | 3.11 | 3.06 | -1.34 | -0.64    C2.2   -    -    3.59 1.37 | -    | 2.48 | -     | -1.11
C5.2   4.97 2.09 3.35 0.36 | 3.53 | 1.86 | -1.44 | -1.49    C17.2  4.53 1.72 3.45 0.33 | 3.12 | 1.89 | -1.40 | -1.56
C16.2  4.57 2.07 3.09 1.75 | 3.32 | 2.42 | -1.25 | -0.67    C4.2   4.51 1.85 3.17 1.81 | 3.18 | 2.49 | -1.33 | -0.68
C26.1 (P41) -  -  3.85 2.34 | -   | 3.09 | -     | -0.76    C26.2 (P41) 5.42 - 3.62 1.90 | - | 2.76 | -    | -0.86
```

- **exp x:** 25 axes, mean **3.28**, range 2.97–3.86. Without R9.1 / R8.1 (3.86 / 3.72) the mean is 3.23.
- **exp y:** 36 axes, mean **2.82**, range 1.86–3.32. Without C5.2 / C17.2 it is 2.87.
- The left group (C2, C3, C15, C4, C16, C5, C17) reads lower in y, 1.9–2.5.
- Opening mean size: **25.5 x 24.6**.
- **Second photo** (`B.Mask@4Bottom2`, 16 lands): exp x 2.96–3.81, mean about 3.2; exp y 2.21–3.03, mean about 2.6. The x > y difference is the same on both photos.
- `B.Cu rect` at 5 of these lands reads 19.1–20.3 x 18.4–20.2, so the land drawn at 18.95 is not the cause of the larger x.
- No difference between P39, P40 and P41.
- **Corners:** rounded, r about 2 (by eye on `c10_1_marks.png`); not measured.

### U2 BGA (round land d 14.68)

`circle B.Mask --ch s --thr 115 --rmax 14` on all 100 balls (`bga_circ115.txt`).

- 49 clean fits (rms ≤ 3 px and at least 75 % of rays): **d 19.58, exp 2.45, sd 0.30**, range 2.02–3.83.
- All 100 balls give d 18.6–22.3.
- Spread over the array:
  - Rows **A / B** (y about 59 / 90) read larger, d 20.2–20.7.
  - Rows **J / K** (y about 310 / 342) read smaller, d 18.7–19.7.
  - Examples: K10 19.17, K6 19.33, K1 19.68, J2 19.66, H8 19.36, F10 19.16, F6 19.36, E5 20.38, E1 19.57, C3 18.87, B9 19.61, A10 19.40, A5 20.05.
- **A1 (866.9, 58.9): d 22.33 (exp 3.83).** It is 22.16 on the second photo: a real outlier. It is U2's pin-1 ball, next to the ink-filled corner (section 5b).
- Second photo: A3 19.9, A5 20.3, A8 19.6, K3 19.9, K6 19.6, K9 19.5, E5 20.6. That is about 0.2–0.4 larger than 2Bottom.
- Offset of the openings: mean (-1.51, -1.38), photo plus fab.

### Test spots (round, d 18.94 BW / 19.14 BE) and fiducials (d 28.34)

`circle --ch s --thr 115`:

| land | opening d | exp | | land | opening d | exp |
|---|---|---|---|---|---|---|
| TP1 | 24.81 | 2.94 | | TP7 | 25.54 | 3.20 |
| TP2 | 25.41 | 3.24 | | TP8 | 25.23 | 3.05 |
| TP3 | 24.58 | 2.82 | | TP9 | 25.14 | 3.10 |
| TP4 | 24.17 | 2.62 | | FID5 | 34.97 | 3.32 |
| TP5 | 24.09 | 2.58 | | FID6 | 35.46 | 3.56 |

- Test spots: mean **2.94**.
- FID4 (272.8, 42.9) did not fit (rms 7.8 px). It sits near the top edge and shows gold, not silver: **doubtful, not measured**.

### J1 (26.19 x 18.70, 2 x 5 at 50 mil)

| land | exp x | exp y |
|---|---|---|
| J1.2 | 1.86 | 1.99 |
| J1.3 | 1.85 | 1.86 |
| J1.4 | 1.64 | 2.30 |
| J1.5 | 1.62 | 2.39 |
| J1.6 | – | 1.78 |
| J1.7 | – | 2.03 |
| J1.8 | – | 1.84 |
| J1.9 | 1.84 | – |

- J1.1 x reads 3.46: copper / trace at its left; dropped.
- **exp x 1.76, exp y 2.03.** Openings about 29.9 x 22.6.
- The right side reads only 0.2–0.6, the left 2.8–3.4 (offset about -1.45).
- **J1 has clearly less expansion than the 0402s.**

### Arrays and other two-terminal lands

| land type | exp x (per land) | exp y | window (photo coordinates) |
|---|---|---|---|
| L5 (22 x 9.3, 8 lands) | right column per land 3.06 / 3.30 / 3.35 | per window 3.3 | **one window per column** (no webs between the column's lands): left column x 430.5–457.9, right column 474.7–503.1, y 116.6–191.4. The column widths give 2.7 (left) / 3.2 (right) |
| L2 (22 x 9.3) | right column 3.46 / 3.34 / 3.34 | per window 2.35 | one window per column: x 429.3–457.75 and 474.0–503.0, y 212.5–285.5; column widths 3.2 / 3.5 |
| R3 (12.15 x 7.70) | – | per land 2.76 / 2.84 / 2.83 / 2.71 / 3.16 / 2.99 / 2.78 (webs between lands present where measured) | outer outline x 930.2–971.0, y 298.3–359.25 = 40.8 x 60.95 (margin 3.3 x / 2.6 y); webs not looked at on a crop |
| R2 (12.15 x 6.88) | – | per land 2.60 / 2.76 / 2.72 / 2.59 (R2.5–8) | **one window round the array**: x 137.3–178.3, y 251.0–310.2 = 41.0 x 59.2 (margin 3.4 x / 2.7 y). Inside is brown laminate, **no web between the columns**, and only **stubs of webs** between the lands (right column: from the outer edge to x about 163–166, about 2 wide; left column: very short). See `r2_none.png` |
| L1 / L4 (34.8 x 30.9) | L4.1 3.17 | L1.2 2.63, L4.2 2.88 | own openings |
| L8 (46.35 x 54.3) | 3.34 / 3.08 | 2.59 / 2.97 | own openings, about 53 x 60 |

The edge points behind the window values are in the helper output (`segs` / `pts` runs). Each edge is the mean of 10–40 points with rms 0.2–0.5.

### Mask-defined openings and the narrowest webs

- **No land has an opening smaller than the land.** The only near-zero side is the U4 exposed pad's top and bottom (window = EP height).
- **Lands sharing one opening:** X1 (4), L3 (8), U4 (7), U6 (2 x 4), L2 and L5 (4 per column), R2 (8; web stubs only).
- **Narrowest webs between neighbouring openings:**

| place | width |
|---|---|
| R2's web stubs (x 163–180, y 264 / 281 / 297) | about 2 (by eye) |
| X1 window bottom (150.8) to C21's openings (top 156.5), apart from the neck | 5.7 |
| C5.2 to C17.2 (227.4 to 238.4) | 11.0 |
| C16.2 to C4.2 (227.0 to 238.3) | 11.3 |
| BGA (pitch 31.5 minus d 19.6) | about 11.9 |
| C20.1 to C20.2 (935.9 to 949.9) | 14.0 |
| L5 / L2 mask strip over the trace between the columns | 16.8 |

- **Vias next to lands:**
  - **C10.1's** right side faces a tented via at about (1008.5, 306.5). The opening edge (1003.6) is straight and the via ring starts right at it (`c10_1_marks.png`), so the opening is **not trimmed** round the via (unlike board D).
  - The same applies at C9.1 / C10.x, whose right sides were unmeasurable because of the ring.

## 2. Shared windows and other openings

All corner points below are **photo coordinates**. Edges come from `edgeline --ch s --thr 115`, step 1, 10–90 points, rms 0.1–0.5, unless gray is named. "rel." gives the edge relative to the drawn lands (registration-free).

### X1 window: 4 lands, bare laminate inside

`x1_cu.png`, `x1_top.png`, `x1_bot.png`.

**Edges (photo):**
- Left: x **909.25** (y 61–151, 90 points, rms 0.1).
- Right: x **985.7** (y 60–112). It reads 984.0 at y 117–144, where the VDD pour lies 1.3 outside under the mask; probably the same straight edge.
- Top: y **59.9** (x 910–958). There is a 1.3 local dip to 58.6 at x 931–938.
- Bottom: y **150.8** (x 910–978).

Relative to the lands:
- Left: 11.85 outside X1.3 / X1.4's left edge (916.9).
- Right: 3.3 outside X1.1 / X1.2's right edge (982.4).
- Top: 2.8 above the top lands' top edge (62.7).
- Bottom: 4.3 below the bottom lands' bottom edge (146.5).

With the area's opening offset of about (-1.7, -1.3) this is roughly **left 10.2 / right 5.0 / top 4.1 / bottom 3.0**. The window is therefore *not* centred on the lands: it reaches about 7 farther left.

Corners: square to slightly rounded (r about 2 by eye).

**Necks** (openings along the traces, no mask web):

| neck | where | width |
|---|---|---|
| top right | from the window top at x about 963–972 up to **C20.2's** opening bottom (about 49.9), along the XTAL1 trace C20.2 to X1.1; centre about (966.5, 55) | 8.3–10.3 (`cut s 115` at y 53 / 55 / 57) |
| bottom left | from the window bottom at x about 922–930 down to **C21.1's** opening top (about 156.5), along the XTAL2 trace X1.3 to C21.1, diagonal; centres (926.1, 152.5), (924.9, 154) | 7.6 / 7.3 |

### L3 window (the 8-land part at 1000–1075, 180–260 is L3, QFN8; not U6)

`l3_none.png`, `l3_cu.png`, `l3_top.png`, `l3_bot.png`; point profiles `l3.txt`.

**Edges (photo):**
- Left: x **1006.1** (y 186–259; traces at y 206–214 and 226–231).
- Right: x **1077.0** (y 196–259).
- Bottom: y **259.3**, with **two tabs down to 263.45**:
  - Tab 1: x **1022.5–1037.5**.
  - Tab 2: x **1045.8–1060.5**.
  - The tab sides are vertical.
- Top:
  - y **184.8** at x 1007–1017.
  - The L3.8 trace (GND, going up) at x 1018–1027 leaves the window. There is no mask edge there; the window opens onto the trace.
  - A **raised part at y 181.0** at x 1028–1031, sloping down to 184.5 at x 1037.
  - y **186.0** at x 1038–1049.
  - A **raised part at y 183.4** at x 1053–1058.
  - y **186.3** at x 1060–1077.

Relative to the lands:
- Left: 5.1 outside L3.8 / L3.5's left edge (1011.2).
- Right: 0.0 at L3.1 / L3.4's right edge (1077.2). With an offset of about -1.5 that is about 1.5.
- Bottom: 2.7 below L3.5 / L3.4's main bottom (256.6).
- The bottom tabs end 3.2 below L3.5's corner tab (260.3). Tab 1 spans L3.5's tab (1028.7–1035.5) plus 6 on the left. Tab 2 lies between L3.4's tab and the middle.

Inside: brown laminate, the 8 silver lands, and a lighter mottled patch in the middle (about (1040–1055, 200–240): residue).

### U4 window: all 7 lands, copper between them exposed

`u4_none.png`, `u4_cu.png`, `u4_top.png`, `u4_bot.png`.

**Edges (photo):**
- Left: x **1234.1** (y 203–254, rms 0.1).
- Right: x **1352.1** (y 188–263).
- Top: y **187.4** (s at x 1236–1268: 187.6; gray 215 at x 1290–1340: 186.4–187.3).
- Bottom: y **259.0** (s at x 1236–1247: 258.9; gray 215 at x 1293–1338: 259.3–260.0; 258.3 by eye on `u4_bot.png`).

Relative to the lands:
- x: 6.4 / 2.6 outside the side lands' outer ends (1240.5 / 1349.5). That is **4.5 each side** when centred.
- y: top 1.0 above the EP top (188.4), bottom 1.4 above the EP bottom (260.4). With the offset of about -1 this is **0 / about 0.5**, so **the window's height equals the EP's height** (EP expansion 0 in y).

Inside:
- The EP, U4.6 and the GND copper joining them are silver (one exposed area).
- U4.4 and U4.5 are joined by VIN copper, exposed in an hourglass shape.
- There is brown laminate between U4.1–U4.3 and round the VIN copper.
- The window's bottom edge lies on the BUCK_SW and GND copper, which is under the mask (olive) below 259.

### U6 windows: one per land column (U6.1–U6.4 left, U6.5–U6.8 right)

`x1u6_none.png`.

| | left column (photo) | right column (photo) |
|---|---|---|
| left edge | x **994.85** (y 40–100) | x **1086.0** (y 36–56, 71–80, 98–113) |
| right edge | x **1030.2** (y 39–113) | x **1121.1** (y 75–100) |
| top | y **37.4** (x 996–1030) | y **37.1** (x 1088–1121) |
| bottom | y **113.6** (x 997–1010, 1021–1030) | y **113.5** (x 1088–1121) |
| width (lands 25.9 long) | 35.35, so x margin **4.7** | 35.1, so **4.6** |
| height (lands span 68.1) | 76.2, so y margin **4.05** | 76.4, so **4.15** |

- Inside: brown laminate between the 4 lands; no webs.
- Traces leave through the window edges at U6.2 / U6.1 (left column, right side y 82–87 and 100–110) and at the right column's left side (y 57–70, 81–97, near the vias).

### Holes and other openings

`circle` / `edges` rays from the hole centres, s 115.

| hole | ring d | opening d (photo) | exp | remark |
|---|---|---|---|---|
| H1 | 96.93 (gray edge about 97.5) | about 101 | about 2.1 | ring cream / gold |
| H2 | 96.93 | 103.2 | 3.1 | ring silver |
| H3 | 96.93 | 103.4 | 3.25 | ring silver |
| H4 | 56.73 | about 62.8 (8 rays, r 30.7–32.4) | about 3.0 | ring cream / gold |
| H5 | 56.6 (gray) | opening not measured | – | ring cream / gold |
| TH1 | 61.23 | about 67.4 (5 rays) | about 3.1 | ring silver |
| TH2 | 61.23 | about 67.0 (8 rays, r 32.5–34.2) | about 2.9 | ring silver |

The holes are rougher (±1). The rings are drawn by the hole parts' own pads.

### Board edge

- The mask runs out to the board's edge on the photo, with no pull-back visible. Gray crossings to the outside: top y 0.0–0.9; bottom 472.7–473.5; right x 1374.7–1376.7.
- The photo is unregistered, so the numbers relative to the outline are only ±3.
- The right end shows a lighter band about 6–10 wide along the edge (x about 1360–1370, `u4_none.png`). It is probably copper or the edge bevel under the mask; not examined.

### Damage and non-design marks

- Scratches / chipping along the top edge at x about 1100 (several crossings y 3–11).
- Two small dark spots with light centres beside C1.1's lower corners, about (1259, 160) and (1283, 163): no via there (`items.py`). Likely pinholes or debris (`c1_none.png`).
- A residue patch in L3's window (above).
- The X1 window's laminate is mottled at (960–980, 95–105).

## 3. Silkscreen inventory

All texts are **mirrored** (bottom silk seen from the top) and, unless noted, **horizontal (rot 0)**. The place is the ink-box centre (photo coordinates, ±3). W is the ink length along the text. Boxes come from the `texts.py` runs: gray, Otsu of the surroundings, profiles across the box.

| ref | ink-box centre | W | | ref | ink-box centre | W |
|---|---|---|---|---|---|---|
| C11 | (396.4, 14.6) | 32.9 | | C20 | (947.0, 14.7) | 33.9 |
| R9 | (433.2, 16.4) | 24.2 | | X1 | (988.6, 26.9) | 20.3 |
| TP5 | (289.9, 117.3) | 30.4 | | U6 | (1005.7, 125.4) | 35.9 * |
| TP4 | (292.7, 174.4) | 32.2 | | C18 | (1006.7, 150.9) | 37.2 |
| TP6 | (147.3, 196.2) | 34.3 | | L3 | about (1048, 170) | rotation unclear * |
| C5 | (214.2, 187.6) | 24.1 | | C21 | (945.6, 194.0) | 31.6 |
| C17 | (253.6, 185.3) | about 36 * | | R10 | (1214.3, 36.3) | 33.9 |
| C2 | (118.7, 237.5) | 23.7 | | R11 | (1159.3, 94.4) | 35.0 |
| R2 | (167.5, 235.6) | about 26 * | | L1 | (1221.1, 117.1) | 18.4 |
| TP3 | (290.7, 241.4) | 33.7 | | C1 | (1334.8, 148.0) | 27.6, rotation unclear * |
| C4 | (281.8, 294.6) | 27.8 | | R24 | (1110.4, 185.9) | about 36 * |
| TP2 | (291.8, 312.1) | about 36 * | | R19 | (1114.4, 222.6) | 35.7 |
| C16 | (186.6, 320.4) | 27.3 | | C23 | (1114.7, 256.3) | 35.5 |
| TP1 | (290.2, 378.9) | about 36 * | | TP8 | (1219.1, 210.8) | 37.0 |
| C3 | (213.9, 409.0) | about 28 * | | U4 | (1219.2, 261.2) | 31.7 * |
| C15 | (252.4, 409.0) | 34.1 | | L8 | (1211.9, 282.3) | 26.8 |
| L5 | about (410, 153), **vertical** | – | | L4 | (1204.8, 309.6) | 24.0 |
| L2 | about (410, 247), **vertical** | – | | TP7 | (1136.7, 297.0) | 33.9 |
| R5 | (400.5, 319.6) | 23.2 | | C6 | (1097.0, 283.2) | 24.1 |
| R8 | about (522, 324) | 22.1 | | C8 | (1062.7, 285.6) | 23.8 |
| R4 | (437.5, 404.8) | 24.0 | | C9 | (1027.0, 283.9) | 24.4 |
| R1 | about (431, 432) | about 18–24 * | | C10 | (993.5, 283.7) | 34.0 |
| C26 | (626.7, 422.8) | about 36 * | | R3 | (963.3, 286.1) | 23.7 |
| C24 | (739.0, 425.3) | 34.4 | | J1 | about (925, 389) | two blobs 911–919 / 930–939 round a tented via at (924, 390) * |
| C19 | (868.1, 427.5) | 35.9 | | U2 | about (890, 11) | merged into the outline's top-right corner * |

\* = box contaminated by a neighbour, or the shape is unclear; place it with the notes photo.

- **Printed designators (50):** every bottom part except **TP9, FID4, FID5, FID6**, which have **no printed designator**. **TP6** is printed (label only, as decided in step 3).
- Every printed string matches `B.Notes` and the part list.
- Board texts, logos, fab marks: **none found on this side**.
- **Part marks:**
  - U2's body outline (section 5b).
  - The ink fill in U2's A1 corner.
  - **X1 pin-1 dot** at (986.8, 48.1), d **7.48** (`circle`, gray).
  - Possible pin-1 dots merged into the ink of "U6" (right end about (1017, 122)), "U4" and "J1": the user's red dots in `B.Notes` sit there; **doubtful**.
  - No outlines round any other part (U4, U6, L3, X1, R2 / R3, J1 have none).

## 4. Silkscreen sizes

### Designators (one class)

**Cap height** (`heights.py`): the p90 of the vertical ink plateaus through the text, gray Otsu (50 % edges).

| text | cap height | | text | cap height | | text | cap height |
|---|---|---|---|---|---|---|---|
| C11 | 16.31 | | C17 | 15.76 | | C20 | 15.99 |
| R9 | 16.33 | | C2 | 15.31 | | C21 | 15.48 |
| R10 | 16.00 | | C3 | 15.64 | | C24 | 15.81 |
| TP5 | 15.82 | | C15 | 15.38 | | C26 | 15.18 |
| TP4 | 16.33 | | R5 | 15.45 | | R19 | 15.38 |
| TP3 | 16.10 | | R8 | 16.02 | | R24 | 15.69 |
| TP7 | 15.67 | | | | | | |
| C5 | 15.79 | | | | | | |

- **Mean 15.77** (20 texts). The per-text maximum is 15.6–16.9 (mean about 16.2).
- By eye on crops the ink looks about 17–18 tall: the blur outside the 50 % edge (`t_r10.png`: 28.1–45.2).

**Stroke** (`cut` across stems at 0.3 / 0.7 of the height, plateaus 3–8.5 wide):
- Values: 4.48, 4.48, 4.74, 4.79, 4.80, 4.83, 4.91, 4.98, 4.98, 5.00, 5.12, 5.21, 5.26, 5.27, 5.32, 5.34, 5.36, 5.37, 5.40, 5.45, 5.45, 5.50, 5.59, 5.62, 5.69, 5.70, 5.93, 5.96, 5.96, 6.06, 6.09, 6.15, 6.36, 6.37.
- **Median 5.4.**
- The ink is blobby: the counters of C, 0, 6, R, P are mostly filled.

**Lengths (ink W):**
- 2 characters: C5 24.1, C2 23.7, R5 23.2, R9 24.2, R4 24.0, R3 23.7, C9 24.4, C8 23.8, C6 24.1, L4 24.0. **Mean 23.9.**
- 3 characters: C11 32.9, R10 33.9, TP4 32.2, TP3 33.7, TP7 33.9, C15 34.1, C20 33.9, C24 34.4, C10 34.0, R11 35.0, R19 35.7, C23 35.5, C19 35.9. **Mean 33.9.**
- So the **advance is about 10.0** per character. Single "1" characters are narrower: "X1" 20.3, "L1" 18.4.

**Rotation:**
- Every measured text is horizontal (rot 0) and mirrored.
- L5 and L2 run vertically (`t_l5l2.png`, `tile_520.png`). Whether they are 90 or 270 cannot be read from the blobs; B.Notes writes them horizontally.
- L3 and C1 look vertical or blobbed: **doubtful**.

**One size class for all designators.** Board texts: none.

### Lines and marks

**U2 body outline** (`lines.py` and fixed-threshold cuts, gray 170):

| side | position (centre of line, photo) | width |
|---|---|---|
| left | x **547.6** (y 100 / 200 / 300) | 5.31 / 5.87 / 5.04 |
| right | x **902.4** (y 60–360, 6 spots) | 5.52 / 5.42 / 5.30 / 7.42 (at a via) / 5.34 / 5.61 |
| bottom | y **375.0** (x 600 / 650 / 700) | 5.83 / 5.16 / 5.17 |
| top | y **23.2** (x 650 / 760) | **9.33 / 8.78**; Otsu at x 570–850: 5.8–8.4 |

- **Line class: about 5.5** (left, right and bottom, 12 spots).
- **The top side reads about 9**: a doubled or smeared print, or a wider line by design; it cannot be told which.
- X1's dot: d 7.5.

**Silk vs openings:**
- No silk lies on any land or opening.
- The nearest gaps: "R2" text bottom (246.5) to R2's window (251.0) is 4.5. "X1" text to C20.2 / X1's openings is more than 5.
- The silk is **cut back round tented vias**: "J1" ink stops about 1–2 outside the via ring at (924, 390), and U2's corner ink stops round the via at (889, 37). The ink keeps about r 8–9 clear of the via centre.

## 5b. U2's body outline and the other part marks

- **U2's centre** (`items.py`): (725.40, 200.39).
- **The outline on the photo:** line centres x 547.6 / 902.4 and y 23.2 / 375.0. That is **354.8 x 351.8**, centred at (725.0, 199.1).
  - 9.0 mm = 354.3, so the x size matches 9.0 mm.
  - The y size reads 3 less. The top line is thick: its inner edge is about 27.8 and the bottom's 372.4.
  - Relative to U2's centre: (-0.4, -1.3) on the photo. With the area's opening offset of about (-1.5, -1.4) it is **centred on U2 within about 1** (registration pending).
- **Corners:** square, no gaps.
  - Bottom-left at about (545, 378) (`u2_bl.png`).
  - Top-right merged into a large ink area (`u2corner.png`, `u2a1.png`). The "U2" text at about (877–904, 0–22) and ink filling the corner to about (878–903, 20–55) round the tented via at (891, 38).
  - That area lies by **A1** (the ball with the large opening). It is probably the designer's pin-1 mark merged with the text and outline; **doubtful** what its drawn shape is.
- **The outline's right side at x 902.4 runs over a via** at y 240 (width 7.4 there).
- **Other part marks:**
  - X1: pin-1 dot (986.8, 48.1), d 7.5. It is right of X1's window, near X1.1 (969.15, 77.08) / C20.2.
  - U6, U4, J1: possibly dots inside their text blobs (above).
  - No outlines for U6, U4, L3, X1, R2 / R3, J1.
- **Fab marks:** none on this side.

## Proposed values

- **Land openings (expansion per side, centred on the lands):**

| land type | expansion | spread / note |
|---|---|---|
| 0402 (P39 / P40 / P41) | **3.0** (x 3.28 / y 2.82) | x 2.97–3.86, y 1.86–3.32 |
| BGA U2 | **2.45** | ± 0.30 |
| TP | **2.95** | 2.6–3.2 |
| FID | **3.4** | FID4 unmeasured |
| L2 / L5 | **3.3** (x) | windows per column |
| R2 / R3 | **2.8** (y) | |
| L1 / L4 | **3.0** | |
| L8 | **3.0** | |
| J1 | **1.9** | x 1.76 / y 2.03 |
| H2 / H3 / H4 / TH1 / TH2 | **about 3** | |
| H1 | **about 2** | rough |

  - Outliers: U2.A1 (d 22.3, exp 3.8); R9.1 / R8.1 x 3.7–3.9; C5.2 / C17.2 bottom side 0.35 (y 1.9).
  - If one value for all ordinary lands: about 3.0. The BGA is smaller (2.45) and J1 smaller still (1.9).
- **Windows** (photo coordinates; subtract the registration once `rgm`'s frame is in, or place them relative to the lands as given):
  - **X1:** rectangle (909.25, 59.9) – (985.7, 150.8), plus necks: about 9 wide at x about 963–972 to C20.2's opening, and about 7.5 wide at (926, 151–156) to C21.1's opening.
  - **L3:** left 1006.1, right 1077.0, bottom 259.3 with tabs to 263.45 at x 1022.5–1037.5 and 1045.8–1060.5; top 184.8 (x up to 1017), open onto the L3.8 trace at 1018–1027, raised to 181.0 at 1028–1031 sloping to 184.5 at 1037, 186.0 at 1038–1049, raised 183.4 at 1053–1058, 186.3 at 1060–1077.
  - **U4:** (1234.1, 187.4) – (1352.1, 259.0): the side lands' ends + 4.5 in x, the EP's height in y.
  - **U6:** left column (994.85, 37.4) – (1030.2, 113.6); right column (1086.0, 37.1) – (1121.1, 113.5).
  - **L5:** (430.5, 116.6) – (457.9, 191.4) and (474.7, 116.4) – (503.1, 190.8).
  - **L2:** (429.3, 212.5) – (457.75, 285.5) and (474.0, 212.5) – (503.0, 285.5).
  - **R2:** (137.3, 251.0) – (178.3, 310.2), web stubs only.
  - **R3:** (930.2, 298.3) – (971.0, 359.25); its inner webs need a look.
- **Text class (designators):** printed ink cap height **15.8** (50 % edge; about 17–18 by eye), stroke **5.4**, advance **about 10.0**, 2-character length 23.9, 3-character 33.9. Mirrored, rot 0; L5 / L2 vertical.
- **Line class:** **5.5** (U2 outline left, right, bottom); U2's top side about 9. X1 pin-1 dot d 7.5.
- **No designator printed:** TP9, FID4, FID5, FID6.

## 6. What the rules would not reproduce (with places)

1. **X1's necks to C20.2 and C21.1** (openings along the traces), about (966.5, 55) and (926, 153).
2. **L3's window shape:** the two bottom tabs, the uneven top edge, and the open top over the L3.8 trace at x 1018–1027.
3. **U4's window:** the EP has no expansion in y, while the side lands have 4.5 beyond their ends. The copper between the EP, U4.6 and U4.4–U4.5 is exposed.
4. **U6, L2, L5:** windows per land column. **R2:** one window with only web stubs (about (163–180, 264 / 281 / 297)). **R3:** inner webs not checked.
5. **U2.A1** opening d 22.3 (others 19.6), at (866.9, 58.9).
6. **J1's** expansion is smaller than the rest's (1.9 vs about 3).
7. **The BGA openings' size gradient:** rows A / B about 20.4, J / K about 19.2. This is on both photos; photo or print, it cannot be told.
8. **C5.2 / C17.2** bottom sides only 0.33–0.36 beyond the land (at about (216, 261) and (252, 261)).
9. **U2 outline's top side** about 9 wide vs 5.5 elsewhere. **U2's top-right corner** is filled with ink merged with "U2" (pin-1 mark?).
10. **Silk is cut back round tented vias** ("J1" at (924, 390), U2's corner at (891, 38)). KiCad will not clip silk at tented vias unless told to.
11. **Blobby ink:** counters filled, the J1 / U4 / U6 / L3 / C1 texts barely legible. Possible dots merged in "U6" (about (1017, 122)), "U4" and "J1".
12. **Fiducials and H1 / H4 / H5** show gold / cream finish, not silver: never soldered. **FID4's** opening was not measurable.
13. **Damage:** spots beside C1.1 (1259, 160) and (1283, 163); scratches along the top edge at x about 1100; residue in L3's and X1's windows.

## Doubtful places (for the orchestrator)

- **X1 window right edge:** 985.7 above y 114 vs 984.0 below (next to the VDD pour).
- **L3's top edge:** the raised parts and the open part over L3.8's trace.
- **U4's top / bottom:** taken partly in gray over copper (±0.5).
- **The rotation of L5 / L2 / L3 / C1.**
- **Possible dots in U6 / U4 / J1.**
- **U2's top line width and corner shape.**
- **FID4.**
- **H1 / H5 openings.**
- **R3's inner webs.**
- **The board-edge numbers:** the photo is unregistered.
