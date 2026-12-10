# Step 7a survey, board D top side (F.Mask / F.Cu / F.Notes): mask openings and silkscreen

Surveyor `dmt`. Report only: no decision file written. All coordinates in mil, board frame (x right, y down).
Tools: `view.py` crops (bare photo, with `--overlay F.Cu`, with `--mark`), `measure.py` (`level`, `edges`, `cut`,
`circle`, `rect`, `width`), and small helpers that only batch the `measure.py` profile code at points I chose
(per land side 7 profiles from the land centre outwards; per via 16 rays; ink boxes = outermost crossings of
horizontal / vertical profiles inside a box I chose on a crop). No region / contour extraction.

**How the mask edge was found.** As on board A, the HSV saturation (`--ch s`) separates the materials: silver
finish s 0-50, bare laminate inside an opening s ~55-95, the (dark) mask s 158-198. The opening edge = the first
rising crossing of **s 130** going outwards from the land. Checked on crops with `--mark` at C21.1, U2.B8, X1.1,
L5.8 and VL070: the marks sit where the pale laminate band ends and the dark mask starts. Limitation: a land side
where a trace leaves under the mask (F.Cu light 1.5 mil outside the drawn land edge on that profile) is left out,
and so is any side whose 7 profiles disagree (fewer than 4 within 1.2 of their median).

## 0. Appearance table (for the compare tool)

`measure.py D level F.Mask X Y --r 0.8..1 --ch gray|s|h|r|b` (medians); F.Cu gray at the same point tells copper
(>200) from laminate (<90).

| appearance | look | gray | s | h | other | sample points (x, y): gray / s |
|---|---|---|---|---|---|---|
| mask over copper pour | dark teal-blue | 63-97 | 158-198 | 94-97 | r 22-48, b 86-132 | (60, 290) 81 / 167; (309.75, 875) 69 / 198; (520, 700) 69 / 195; (100, 530) 79 / 187; (470, 580) 74 / 197 |
| mask over bare laminate | dark blue (bluer than over copper) | 60-89 | 163-178 | 104-106 | r 32-49, b 105-144 | (108, 307) 71 / 174; (300, 200) 61 / 178; (420, 800) 89 / 167; (319.6, 915) 74 / 163 (web between fingers) |
| mask over a thin trace (some spots) | lighter grey-blue, bright rims along the copper edges | 120-145 | 95-110 | 88-101 | b 150-160, r ~94 | (80.5, 301) 136 / 102 (trace below C21.1); (330, 440) ~138 / ~107; (323.1, 531) 125 / 103 (below VL033, F.Cu laminate there: doubtful which) |
| opening: silver finish on a land | silver-white, bluish streaks | 195-255 | 0-51 | ~90 | r 172-255 | C21.1 (79.9, 288) 226 / 41; C21.2 (122, 285) 239 / 32; C6.2 (100.9, 160.8) 228 / 44; U2.B8 (214.6, 184.3) 220 / 46; B7 finger (309.75, 936) 254 / 1 |
| opening: bare laminate band between land and mask edge | pale grey-blue band ~1-3 wide | 113-151 | 54-95 | ~90-100 | b 124-185 | C21.1 left (69.0, 285) 113 / 63; (68.5, 285) 130 / 54; U2.B8 below (214.9, 192.3) 119 / 82; FB6 gap (113.5, 478) 127 / 63; finger B7 below (309.75, 940) 125 / 75 |
| open via: copper ring | orange / cream ring, r out to ~7.8 | 211-248 | 19-69 | 21-31 | r-b +18..+64 (orange) | VL070 (568.6, 708.9); VL049 (266.3, 617.3); VL073 (209.7, 722.9); VU056 (38.7, 283.6); VL010 (199.2, 388.8) (paler) |
| covered via: ring seen through the mask | ring a little lighter than the mask, thin light rim | 80-170 | 86-170 | 89-97 | r-b -55..-93 | VU023 (198.1, 169.2) 85 / 156; VU051 (323.7, 261.8) 115 / 114; VL016 (450.9, 419.2) 80 / 158; VL055 (575.4, 639.2) 81 / 162 |
| via hole | dark centre (covered: median gray 82, 80 of 88 below 120); open vias often grey-mottled (median 138) | 60-227 | | | | dark: VU026 68, VU044 66, VL055 65; light: VL046 222, VU003 217, VL010 214 |
| silk ink | bluish white, blobby, spread edges | 220-240 | 48-67 | 89-94 | r 184-206, b 247-255 | R24 "R" (121, 575) 240 / 49; R24 "4" (148, 583.5) 239 / 50; C8 (31, 129) 224 / 65; (128.5, 560) 229 / 67 |
| silk printed over a covered via | ring covered by ink | 142-185 | 64-92 | | | VU057 (151.8, 287.4) (U2 outline); VL052 (458.9, 633.3) (board text); VU072 (531.5, 337.7) (C9) |
| board outside | black | 0-20 | | | | (309.75, 959); (320, -1) |
| odd spots | | | | | | FB6 land gap bright spot (117.5, 465) s 40; U7 pin-1 blob (274.8, 774.6) (item 4) |

Compare-tool hints: silk and silver are hard to tell apart on D (both gray 220-255, s 30-65); silk has b >= ~245 and
is outside every drawn opening. Mask edge = s 130 on a profile from the land outwards. Open via ring vs covered
via ring: r-b positive (+18..+64) vs strongly negative (-55..-93), or s < 70 vs s > 85.

## 1. Mask openings per land type

Raw side = opening edge minus drawn land edge, outward positive (median of the agreeing profiles). Pair values
(ex = (L + R) / 2, ey = (T + B) / 2) only where both sides of the pair are free; they are free of the mask shift.
"Single sides" = every free side corrected by the mean mask shift (+0.4, -0.4) (item 1e), kept if 0.8-4.6.

### 1a. 0402 lands

| land | raw L | raw R | raw T | raw B | ex | ey | offset (x, y) |
|---|---|---|---|---|---|---|---|
| C21.1 (P39) | 2.45 | 2.56 | 3.68 | 2.89 | 2.50 | 3.29 | (+0.05, -0.40) |
| C1.2 | 2.61 | 2.41 | -- | -- | 2.51 | | (-0.10, ) |
| C1.1 | 2.85 | -- | 4.13 | 2.26 | | 3.19 | (, -0.94) |
| C10.1 | -- | 3.69 | 3.59 | 2.47 | | 3.03 | (, -0.56) |
| C20.2 | 2.66 | -- | 3.31 | 2.54 | | 2.92 | (, -0.39) |
| C26.1 / C26.2 | -- / 3.05 | -- | 3.43 / 3.57 | 2.58 / 2.55 | | 3.00 / 3.06 | (, -0.43 / -0.51) |
| C27.2 | 2.99 | -- | 3.55 | 3.40 | | 3.47 | (, -0.07) |
| C6.1 / C6.2 | -- / 2.91 | -- | 3.47 / 3.58 | 2.34 / 2.44 | | 2.91 / 3.01 | (, -0.57 / -0.57) |
| C8.2 | 3.04 | -- | 3.51 | 2.55 | | 3.03 | (, -0.48) |
| C9.1 | -- | 3.32 | 3.29 | 3.08 | | 3.19 | (, -0.10) |
| C13.1 (P36) | 2.76 | 2.81 | 3.71 | -- | 2.79 | | (+0.03, ) |
| C13.2 | -- | -- | 3.43 | 2.37 | | 2.90 | (, -0.53) |
| C4.1 | 2.28 | 2.16 | 4.00 | -- | 2.22 | | (-0.06, ) |
| C4.2 | -- | -- | 3.48 | 2.36 | | 2.92 | (, -0.56) |
| C22.1 | -- | 3.26 | 3.05 | 2.73 | | 2.89 | (, -0.16) |
| R2.2 | 1.94 | 3.07 | -- | 3.46 | 2.50 | | (+0.56, ) |
| R24.2 | -- | 3.01 | 3.72 | 2.48 | | 3.10 | (, -0.62) |
| R2.1 | -- | 3.23 | 6.29 | 2.79 | | (4.54) | outlier: top runs into the R2 text / via area |
| FB1.1 (P34) | 2.13 | 2.83 | 3.60 | -- | 2.48 | | (+0.35, ) |
| FB2.1 | 2.45 | 3.17 | 3.72 | -- | 2.81 | | (+0.36, ) |
| FB2.2 | 2.45 | -- | 2.87 | 3.38 | | 3.12 | (, +0.25) |
| FB4.1 | 2.31 | 3.17 | 3.40 | 3.45 | 2.74 | 3.42 | (+0.43, +0.03) |
| FB4.2 | 2.47 | 3.33 | 3.30 | 2.43 | 2.90 | 2.87 | (+0.43, -0.43) |
| FB6.2 | -- | 3.29 | 3.52 | 2.86 | | 3.19 | (, -0.33) |

- **P39** (C1 C6 C8 C9 C10 C20 C21 C26 C27): ey **3.10** (sd 0.17, n 11, 2.91-3.47); ex 2.51 (n 2); single sides
  median 3.04 (sd 0.34, n 40, 2.01-3.80).
- **P36** (C4 C13 C22 R2 R24): ex **2.50** (n 3, 2.22-2.79); ey 2.95 (n 4, 2.89-3.10; R2.1 left out); single sides
  median 2.84 (sd 0.46, n 22).
- **P34** (FB1 FB2 FB4 FB6): ex **2.73** (sd 0.18, n 4, 2.48-2.90); ey **3.15** (sd 0.23, n 4); single sides median 2.85.

### 1b. U2 BGA (lands d 16.8), all 100 balls

`measure.py D circle F.Mask --at <ball> --ch s --thr 130 --rmax 14 --quiet`: 75 good fits (rms <= 3 px, >= 50
rays); round openings. Samples:

| ball | opening centre offset | d |
|---|---|---|
| A2 (183.15, 373.27) | (+0.41, -0.38) | 19.86 |
| B8 (214.65, 184.29) | (+0.30, -0.25) | 20.29 (marks checked on a crop) |
| C3 (246.14, 341.77) | (+0.35, -0.10) | 20.15 |
| D7 (277.64, 215.79) | (+0.26, -0.16) | 20.20 |
| E6 (309.13, 247.28) | (+0.45, +0.04) | 20.54 |
| F2 (340.63, 373.27) | (+0.07, -0.20) | 20.45 |
| G6 (372.13, 247.28) | (+0.18, -0.32) | 20.25 |
| H4 (403.62, 310.28) | (+0.20, -0.14) | 20.35 |
| J9 (435.12, 152.80) | (+0.61, -0.23) | 20.31 |
| K8 (466.61, 184.29) | (+0.25, -0.84) | 19.20 (min) |
| B7 (214.65, 215.79) | (+0.09, -0.30) | 20.86 (max) |

**BGA: opening d 20.16 (sd 0.34, n 75, 19.20-20.86) -> 1.68 per side** over the 16.8 land (0.512 mm opening);
mean centre offset **(+0.25, -0.20)** (sd 0.18 / 0.23). Column K reads smaller (19.56) and higher (-0.67).
`width F.Mask --ch s --thr 130 --dark --len 14` across 17 balls: x 16.1-21.2, y 19.3-22.3 (single cuts, noisier).

### 1c. Other land types

| land(s) | drawn land | ex (pairs) | ey (pairs) | offset | note |
|---|---|---|---|---|---|
| L2.1-L2.8, L5.1-L5.8 (0804 arrays) | 10.45 x 21.8 | 2.65 (sd 0.11, n 12, 2.53-2.91) | 2.73 (sd 0.04, n 8) | x +0.71 (L2 +0.50..+0.76, L5 +0.91..+0.97), y -0.12 | inner ends: see 1d |
| X1.1-X1.4 | 28.2 x 29.7 | 2.79 (sd 0.26, n 4) | 3.23 (sd 0.29, n 4) | (+0.20, -0.25) | openings rounded, r ~7 (1d) |
| L8.1 / L8.2 | 55.15 x 47.6 | 2.59 (n 1) | 3.37 (n 1) | (+0.44, -0.15) | single sides 2.55-3.62 (n 6) |
| U7 (UQFN10) | 9.75 x 22.8 | 1.69 (sd 0.37, n 7, 1.15-2.24) | 2.27 (sd 0.44, n 8, 1.77-2.80) | (+0.35, -0.37) | single sides median 1.87 (0.99-3.75); webs 1.7-2.5 (1d) |
| U3.2 U3.3 U3.6 U3.7 (narrow) | 8.65 x 23.6 | 2.56 (n 4, 2.45-2.65) | 3.10 (n 4, 3.05-3.29) | (+0.52, -0.78) | |
| U3.1 U3.4 U3.5 U3.8 (GND, L-shaped) | 12.85 x 23.6 bbox | raw sides 0.0-1.05 | T 4.2-4.9, B 2.1-2.7 | | **opening only 0.0-1.0 beyond the drawn land in x** (item 6) |
| J1.1 (octagon) | 35.9 x 35.8 | 2.62 | 2.61 | (+0.53, -0.58) | |
| J1.2-J1.10 (round d 35.2) | d 35.2 | `circle F.Mask --ch s --thr 130 --rmax 26`: d 41.36-41.67 (6 good fits; J1.6 / J1.8 GND spokes spoil theirs) -> **3.1-3.2 per side** | | vs `circle F.Cu`: (+0.68, -0.55) mean of 7 | |
| P1 fingers B2-B11 | 13.1 x 49.5 | ~2.0 (12 fingers at y 900, L 1.2-3.3, R 1.6-2.6) | top raw 3.1, bottom raw 3.7 | x ~+0.4 | item 3 |

Raw land data (all 77 non-BGA lands, 7 profiles per side) were taken with the batch helper; the free-side values
are in the tables above.

### 1d. Corners, mask-defined lands, shared openings, webs

- **Corners** (shortfall of the s-130 edge along the corner bisector, r = shortfall / 0.414): rectangular lands
  give near-sharp openings, r ~1-3 (C21.1 1.3 / 0.8 / 3.3 / 3.3; L5.8 1.1 / 1.1 / 1.0; FB2.1 1.5 / 2.0 / 2.7 / 2.4;
  C9.1 1.8 / 0.8 / 2.1 / 2.7; U3.7 1.0 / 1.2 / 1.5; FB4.1 1.2 / 1.6 / 2.4) = photo blur. **X1's openings are
  rounded, r 6.0-8.4** (X1.1 6.8 / 6.0, X1.2 7.0 / 6.7 / 7.1 / 6.8, X1.4 7.1 / 8.4): the X1 copper corners may be
  rounded too (not checked on F.Cu).
- **Mask-defined lands: none clearly**; U3's GND lands come close (item 6).
- **Shared openings: none for the lands** (each land has its own opening and a web), except possibly **FB6**, whose
  land gap shows no web at s 130 (`cut F.Mask 117.32 469.45 --angle 0 --ch s --thr 130`: no mask plateau; s
  105-144 across the gap, a bright spot s 40 at (117.5, 465)). Doubtful (item 6).
- **Narrowest webs** (`cut F.Mask --ch s --thr 130`, mask plateaus):

| place | between | web |
|---|---|---|
| U7 column, x 250 / 258 / 310 / 318 at y 710.3 and 726.1 | U7.8-9, U7.9-10, U7.3-4, U7.4-5 | **1.69-2.48** (narrowest 1.69 at (318, 710.6)) |
| U7 top / bottom pairs, x 284 | U7.7-6 (y 692 / 700), U7.1-2 (y 735 / 745) | 3.4-3.6 / 2.8 |
| FB4 land gap (217.05, 491.7) | FB4.1-FB4.2 | 1.57 + 1.44 (cracked web) |
| FB1 gap (198.5, 630.0) / FB2 gap (449.5, 723.3) | | 2.51 / 3.33 |
| P1 fingers, y 900 | finger to finger | 2.4-3.3 (B10-B9 0.7, B9-B8 1.9; B9-B8 merged at y 905-941) |
| L2 columns, y 478 / 509 | L2 lands | 3.35-5.10 |
| L5 rows, x 544 / 588 | L5 lands | 3.61-4.02 |
| U3 narrow lands, y 540 / 590 | U3.7-U3.6, U3.2-U3.3 etc. | 5.7-6.1 (U3.6-U3.5 ~3.5) |
| U2 | orthogonal neighbours | 31.5 - 20.2 = ~11.3 |

- **L2 / L5 inner ends**: raw T of the L2 bottom row 3.77-4.62 and raw B of the top row 2.46-2.86, against the
  sides 1.9-3.5: the openings reach a little further at the inner ends than at the outer ends (bottom row
  ey-like (T+B) not measurable: traces). Small; noted only.

### 1e. The fab's mask shift (opening centre minus land centre)

| land type | offset (x, y) | n |
|---|---|---|
| BGA | (+0.25, -0.20) | 75 |
| J1 round lands | (+0.68, -0.55) | 7 |
| L5 / L2 | x +0.93 / +0.60; y -0.12 | 12 / 8 |
| P34 (FB) | (+0.38, -0.20) | 6 / 7 |
| 0402 P39 | (-0.02, -0.42) | 2 / 12 |
| X1 | (+0.20, -0.25) | 4 |
| U7 / U3 narrow | (+0.35, -0.37) / (+0.52, -0.78) | 7 / 4 |
| P1 fingers | x ~+0.4 | 12 |

**Mean about (+0.35, -0.35), below 1 mil everywhere.** It varies a little over the board: x grows from ~+0.2 on
the left / middle to +0.7..+0.9 at the right (J1, L5, x 540-590); y is -0.2..-0.6 (BGA rows: +0.03 at y 405 to
-0.30 at y 121..216). Openings also read **taller than wide by ~0.5 per side** for most types (P39, P34, X1, L8,
U7, U3: ey - ex = 0.4-0.8): either the fab's artwork or a small x / y scale difference between the F.Mask and
F.Cu photos after registration.

## 2. Vias (all 153)

Commands: ring colour from 12 samples at r 6 (`level` code, channels h s gray r b), hole gray (r 1 disc), and for
the open ones 16 rays from the centre (r 5.5-16): copper end (r channel falls below 150) and mask start (s rises
above 130); also `circle F.Mask --ch s --thr 130` fits (offset). Classes checked on crops (BGA field, VL033/VL034,
VL010/VL011, VU035, VU065, VU073/VL007, VL036/VL041, VL070, J1 area, tongue).

**Pattern: 94 covered, 58 open, 1 partly open.**
- **Covered (tented, hole dark)**: almost the whole U2 ball field (VU004-VU034, VU039-VU054, VU057-VU072 except
  VU059, VL003-VL018 except VL010 / VL011), the left column beside C8-C27 (VU010, VU019, VU030, VU039), the J1 area
  (VL021, VL022, VL029, VL031, VL040, VL044, VL055), the right column (VU017, VU029, VU037), and VU001, VU074,
  VL026, VL030, VL035, VL039, VL042, VL043, VL051, VL052, VL057, VL059, VL061, VL066, VL067, VL071.
- **Open (copper-coloured ring in its own round opening)**: most vias below the BGA (VL019-VL079 area: the U3 / U7 /
  L2 / board-text region and the trace vias towards P1), VL001 / VL002 by X1, VU002 / VU012 / VU016 / VU036 / VU038 /
  VU047 / VU055 along the right, VU056 at the left edge, and **six inside the U2 outline: VU003, VU013, VU059, VL010,
  VL011, VL019** (no net pattern: J3_*, I2C, VDDA / VSSA, GND).
- **Open inside a land opening**: VU073 (C9.2), VL007 (C10.2), VU065 (C22.2): each sits at the land's right end and
  the land's opening bulges round it (dark hole inside the silver); VL041 joins U3.5's opening; VL036 sits at L2.1's
  lower end, ring half silver / half orange (doubtful).
- **Partly open**: VU035 (524.4, 201.3): orange ring, mask over its top-right quarter (opening shifted down-left).
- **Open via openings** (53 plain open vias): copper ring ends at r **7.83** (sd 0.23; d 15.7, the drawn ring
  15.82), mask starts at r **10.42** (sd 0.49, 9.14-11.46) -> **opening d 20.8, 2.5 per side over the ring**, with a
  bare-laminate band ~2.6 wide. Where a trace or pour leaves the via the s-130 edge is not found (mask over copper):
  those directions are left out (n dirs in the table). Centre offset of the clean circle fits (n 28): (+0.30, +0.16),
  sd 0.5 / 0.9: centred within the noise.
- **Holes**: covered vias dark (median gray 82; 80 of 88 below 120): no visible fill; open vias often grey /
  mottled (median 138; only 13 of 53 dark): possibly filled or showing the finish; not decidable from the photo.
- Silk over covered vias: VU057 (U2 outline), VL051 / VL052 (board text), VU072 (C9), VU010 (C8). Silk stops at open
  via openings (VL046 cuts the "C" of PCB5070, VL058 / VL062 the "R" of REV8, VL028 touches FB6's text).

Full list (ring: gray / s / r-b at r 6, number of orange samples of 12; opening d = 2 x mask-start radius median,
open vias only):

| via | x | y | class | ring (gray / s / r-b, orange spots of 12) | hole gray | opening d (mask edge, s 130) | n dirs | note |
|---|---|---|---|---|---|---|---|---|
| VU001 | 167.9 | 80.8 | covered | 101 / 167 / -93, 0/12 | 74 |  |  |  |
| VU002 | 560.9 | 80.2 | open | 237 / 63 / +63, 12/12 | 138 | 20.9 | 14/16 |  |
| VU003 | 380.9 | 92.3 | open | 247 / 36 / +37, 11/12 | 217 | 21.3 | 14/16 |  |
| VU004 | 229.7 | 96.7 | covered | 84 / 152 / -66, 0/12 | 98 |  |  |  |
| VU005 | 262.3 | 97.1 | covered | 84 / 158 / -68, 0/12 | 79 |  |  |  |
| VU006 | 301.4 | 97.2 | covered | 82 / 164 / -70, 0/12 | 79 |  |  |  |
| VU007 | 356.5 | 97.6 | covered | 81 / 159 / -66, 0/12 | 92 |  |  |  |
| VU008 | 418.6 | 96.9 | covered | 85 / 157 / -65, 0/12 | 88 |  |  |  |
| VU009 | 167.8 | 108.7 | covered | 88 / 156 / -70, 0/12 | 75 |  |  |  |
| VU010 | 42.0 | 123.6 | covered | 143 / 92 / -67, 0/12 | 140 |  |  | C8 designator ink beside / over the ring |
| VU011 | 119.5 | 123.2 | covered | 92 / 149 / -71, 0/12 | 66 |  |  |  |
| VU012 | 558.1 | 122.0 | open | 240 / 54 / +53, 12/12 | 143 | 20.3 | 8/16 |  |
| VU013 | 197.7 | 137.6 | open | 241 / 26 / +27, 10/12 | 205 | 22.4 | 9/16 |  |
| VU014 | 230.4 | 134.6 | covered | 86 / 147 / -64, 0/12 | 95 |  |  |  |
| VU015 | 356.9 | 135.8 | covered | 81 / 156 / -62, 0/12 | 74 |  |  |  |
| VU016 | 504.6 | 136.1 | open | 231 / 48 / +45, 12/12 | 110 | 22.9 | 15/16 |  |
| VU017 | 587.3 | 131.4 | covered | 156 / 86 / -56, 0/12 | 74 |  |  | L5 designator ink near the ring |
| VU018 | 415.6 | 148.4 | covered | 102 / 127 / -63, 0/12 | 116 |  |  |  |
| VU019 | 41.8 | 160.8 | covered | 97 / 140 / -67, 0/12 | 139 |  |  |  |
| VU020 | 119.4 | 160.8 | covered | 88 / 156 / -71, 0/12 | 83 |  |  |  |
| VU021 | 520.4 | 163.3 | covered | 94 / 142 / -61, 0/12 | 77 |  |  |  |
| VU022 | 167.8 | 168.3 | covered | 85 / 159 / -68, 0/12 | 99 |  |  |  |
| VU023 | 198.1 | 169.2 | covered | 85 / 156 / -63, 0/12 | 93 |  |  |  |
| VU024 | 230.8 | 168.6 | covered | 100 / 137 / -63, 0/12 | 82 |  |  |  |
| VU025 | 260.7 | 170.1 | covered | 120 / 121 / -60, 0/12 | 88 |  |  |  |
| VU026 | 325.2 | 168.2 | covered | 96 / 134 / -61, 0/12 | 68 |  |  |  |
| VU027 | 387.8 | 168.3 | covered | 88 / 151 / -64, 0/12 | 74 |  |  |  |
| VU028 | 422.0 | 170.4 | covered | 105 / 126 / -61, 0/12 | 81 |  |  |  |
| VU029 | 611.3 | 173.6 | covered | 116 / 121 / -61, 0/12 | 76 |  |  |  |
| VU030 | 41.9 | 197.8 | covered | 87 / 156 / -71, 0/12 | 86 |  |  |  |
| VU031 | 119.3 | 197.5 | covered | 97 / 144 / -68, 0/12 | 70 |  |  |  |
| VU032 | 167.9 | 200.0 | covered | 78 / 158 / -63, 0/12 | 88 |  |  |  |
| VU033 | 199.1 | 200.0 | covered | 84 / 156 / -63, 0/12 | 68 |  |  |  |
| VU034 | 230.9 | 200.0 | covered | 120 / 113 / -61, 0/12 | 78 |  |  |  |
| VU035 | 524.4 | 201.3 | partly | 211 / 60 / +44, 7/12 | 71 | 18.0 | 12/16 | orange ring, mask covers the ring's top-right quarter (opening shifted down-left) |
| VU036 | 488.1 | 209.2 | open | 227 / 53 / +52, 12/12 | 109 | 21.5 | 13/16 |  |
| VU037 | 608.5 | 212.3 | covered | 135 / 104 / -61, 0/12 | 71 |  |  |  |
| VU038 | 520.1 | 220.6 | open | 235 / 55 / +55, 12/12 | 181 | 19.9 | 13/16 |  |
| VU039 | 41.6 | 237.3 | covered | 88 / 163 / -70, 0/12 | 84 |  |  |  |
| VU040 | 119.6 | 236.9 | covered | 104 / 130 / -66, 0/12 | 80 |  |  |  |
| VU041 | 203.4 | 233.4 | covered | 110 / 126 / -60, 0/12 | 119 |  |  |  |
| VU042 | 230.8 | 231.3 | covered | 115 / 115 / -61, 0/12 | 75 |  |  |  |
| VU043 | 325.1 | 232.3 | covered | 119 / 113 / -61, 0/12 | 112 |  |  |  |
| VU044 | 357.9 | 231.2 | covered | 135 / 102 / -61, 0/12 | 66 |  |  |  |
| VU045 | 395.8 | 227.3 | covered | 118 / 117 / -58, 0/12 | 90 |  |  |  |
| VU046 | 450.7 | 231.3 | covered | 84 / 154 / -64, 0/12 | 110 |  |  |  |
| VU047 | 580.8 | 245.0 | open | 232 / 47 / +46, 12/12 | 117 | 21.9 | 15/16 |  |
| VU048 | 200.7 | 263.5 | covered | 114 / 114 / -59, 0/12 | 76 |  |  |  |
| VU049 | 262.1 | 262.7 | covered | 125 / 109 / -64, 0/12 | 111 |  |  |  |
| VU050 | 294.1 | 262.7 | covered | 110 / 131 / -66, 0/12 | 107 |  |  |  |
| VU051 | 323.7 | 261.8 | covered | 115 / 114 / -59, 0/12 | 76 |  |  |  |
| VU052 | 355.6 | 262.2 | covered | 123 / 113 / -61, 0/12 | 105 |  |  |  |
| VU053 | 385.9 | 261.6 | covered | 135 / 100 / -58, 0/12 | 103 |  |  |  |
| VU054 | 451.7 | 263.7 | covered | 97 / 141 / -65, 0/12 | 97 |  |  |  |
| VU055 | 516.2 | 259.9 | open | 228 / 52 / +51, 11/12 | 146 | 20.9 | 9/16 |  |
| VU056 | 38.7 | 283.6 | open | 238 / 45 / +44, 12/12 | 156 | 20.3 | 13/16 |  |
| VU057 | 151.8 | 287.4 | covered | 185 / 64 / -58, 0/12 | 153 |  |  | U2 body outline printed over the ring |
| VU058 | 169.6 | 294.3 | covered | 88 / 172 / -79, 0/12 | 72 |  |  |  |
| VU059 | 234.3 | 294.6 | open | 246 / 22 / +22, 10/12 | 195 | 22.8 | 9/16 |  |
| VU060 | 326.0 | 289.5 | covered | 129 / 108 / -58, 0/12 | 96 |  |  |  |
| VU061 | 360.7 | 281.7 | covered | 131 / 110 / -60, 0/12 | 81 |  |  |  |
| VU062 | 417.9 | 295.8 | covered | 112 / 121 / -61, 0/12 | 96 |  |  |  |
| VU063 | 453.2 | 287.5 | covered | 124 / 119 / -64, 0/12 | 159 |  |  |  |
| VU064 | 528.8 | 292.2 | covered | 126 / 115 / -63, 0/12 | 227 |  |  |  |
| VU065 | 600.3 | 289.1 | open | 170 / 54 / -37, 0/12 | 60 |  |  | inside C22.2's land opening (bulge at the land's right end) |
| VU066 | 230.7 | 325.7 | covered | 137 / 101 / -60, 0/12 | 94 |  |  |  |
| VU067 | 262.1 | 325.8 | covered | 127 / 110 / -59, 0/12 | 69 |  |  |  |
| VU068 | 297.8 | 325.1 | covered | 134 / 103 / -60, 0/12 | 81 |  |  |  |
| VU069 | 326.7 | 326.8 | covered | 104 / 126 / -61, 0/12 | 72 |  |  |  |
| VU070 | 481.4 | 326.7 | covered | 82 / 156 / -64, 0/12 | 81 |  |  |  |
| VU071 | 360.6 | 335.3 | covered | 123 / 119 / -61, 0/12 | 76 |  |  |  |
| VU072 | 531.5 | 337.7 | covered | 142 / 92 / -62, 0/12 | 202 |  |  | C9 designator ink over part of the ring |
| VU073 | 600.5 | 337.0 | open | 202 / 43 / -35, 0/12 | 76 |  |  | inside C9.2's land opening (opening bulges round the via at the land's right end) |
| VU074 | 26.6 | 345.8 | covered | 112 / 122 / -61, 0/12 | 95 |  |  |  |
| VL001 | 103.1 | 352.8 | open | 245 / 40 / +40, 12/12 | 164 | 21.8 | 10/16 |  |
| VL002 | 139.1 | 351.6 | open | 239 / 44 / +45, 12/12 | 147 | 21.8 | 12/16 |  |
| VL003 | 199.6 | 356.4 | covered | 133 / 104 / -60, 0/12 | 79 |  |  |  |
| VL004 | 356.3 | 357.2 | covered | 133 / 109 / -62, 0/12 | 83 |  |  |  |
| VL005 | 450.7 | 357.1 | covered | 111 / 133 / -66, 0/12 | 78 |  |  |  |
| VL006 | 482.3 | 357.3 | covered | 84 / 157 / -65, 0/12 | 87 |  |  |  |
| VL007 | 599.9 | 370.4 | open | 231 / 32 / -27, 0/12 | 208 |  |  | inside C10.2's land opening (bulge at the land's right end) |
| VL008 | 531.4 | 375.3 | covered | 107 / 125 / -67, 0/12 | 197 |  |  |  |
| VL009 | 167.5 | 388.8 | covered | 86 / 164 / -73, 0/12 | 109 |  |  |  |
| VL010 | 199.2 | 388.8 | open | 242 / 19 / +18, 8/12 | 214 | 19.7 | 9/16 |  |
| VL011 | 230.7 | 388.8 | open | 243 / 27 / +29, 10/12 | 165 | 21.6 | 8/16 |  |
| VL012 | 387.5 | 388.5 | covered | 134 / 103 / -61, 0/12 | 77 |  |  |  |
| VL013 | 450.8 | 388.6 | covered | 89 / 148 / -63, 0/12 | 83 |  |  |  |
| VL014 | 482.4 | 388.6 | covered | 84 / 156 / -64, 0/12 | 75 |  |  |  |
| VL015 | 167.4 | 420.6 | covered | 87 / 158 / -67, 0/12 | 138 |  |  |  |
| VL016 | 450.9 | 419.2 | covered | 80 / 158 / -61, 0/12 | 75 |  |  |  |
| VL017 | 482.6 | 420.4 | covered | 82 / 163 / -64, 0/12 | 78 |  |  |  |
| VL018 | 60.9 | 422.1 | covered | 104 / 126 / -64, 0/12 | 224 |  |  |  |
| VL019 | 202.7 | 431.4 | open | 234 / 47 / +45, 12/12 | 157 | 19.8 | 15/16 |  |
| VL020 | 403.8 | 447.1 | open | 230 / 41 / +36, 11/12 | 104 | 22.0 | 12/16 |  |
| VL021 | 511.3 | 445.4 | covered | 83 / 150 / -69, 0/12 | 76 |  |  |  |
| VL022 | 613.6 | 448.5 | covered | 111 / 121 / -62, 0/12 | 61 |  |  |  |
| VL023 | 425.2 | 452.0 | open | 229 / 49 / +45, 11/12 | 111 | 21.5 | 10/16 |  |
| VL024 | 323.1 | 456.9 | open | 236 / 31 / +31, 12/12 | 129 | 20.2 | 14/16 |  |
| VL025 | 457.8 | 465.1 | open | 224 / 55 / +51, 11/12 | 130 | 22.2 | 12/16 |  |
| VL026 | 65.0 | 467.8 | covered | 84 / 169 / -75, 0/12 | 94 |  |  |  |
| VL027 | 494.9 | 471.6 | open | 221 / 53 / +48, 12/12 | 198 | 22.1 | 11/16 |  |
| VL028 | 117.2 | 492.0 | open | 241 / 36 / +36, 12/12 | 166 | 21.1 | 9/16 |  |
| VL029 | 522.3 | 489.9 | covered | 84 / 153 / -64, 0/12 | 88 |  |  |  |
| VL030 | 43.3 | 498.4 | covered | 80 / 186 / -87, 0/12 | 81 |  |  |  |
| VL031 | 610.6 | 495.9 | covered | 115 / 119 / -60, 0/12 | 106 |  |  |  |
| VL032 | 149.1 | 517.8 | open | 230 / 36 / +28, 10/12 | 136 | 21.8 | 15/16 |  |
| VL033 | 323.1 | 519.3 | open | 228 / 59 / +54, 12/12 | 163 | 18.3 | 11/16 |  |
| VL034 | 344.6 | 517.9 | open | 241 / 48 / +48, 12/12 | 97 | 19.9 | 14/16 |  |
| VL035 | 228.6 | 525.0 | covered | 86 / 158 / -66, 0/12 | 74 |  |  |  |
| VL036 | 368.8 | 526.1 | open | 232 / 34 / +0, 5/12 | 119 | 19.7 | 12/16 | at L2.1's lower end: ring half silver / half orange, opening joined to L2.1's (doubtful) |
| VL037 | 477.8 | 527.8 | open | 230 / 50 / +48, 12/12 | 99 | 20.5 | 9/16 |  |
| VL038 | 426.4 | 537.6 | open | 246 / 46 / +46, 12/12 | 125 | 20.0 | 13/16 |  |
| VL039 | 39.8 | 544.4 | covered | 88 / 170 / -79, 0/12 | 163 |  |  |  |
| VL040 | 557.2 | 542.4 | covered | 98 / 137 / -60, 0/12 | 86 |  |  |  |
| VL041 | 342.2 | 550.7 | open | 238 / 37 / -34, 1/12 | 90 | 19.7 | 13/16 | joined to U3.5's opening (silver ring, ring meets the land) |
| VL042 | 227.1 | 560.9 | covered | 87 / 162 / -79, 0/12 | 98 |  |  |  |
| VL043 | 419.7 | 595.1 | covered | 81 / 165 / -68, 0/12 | 78 |  |  |  |
| VL044 | 530.0 | 592.8 | covered | 87 / 155 / -67, 0/12 | 67 |  |  |  |
| VL045 | 43.7 | 603.7 | open | 252 / 24 / +22, 8/12 | 153 | 20.7 | 9/16 |  |
| VL046 | 388.0 | 604.8 | open | 228 / 56 / +51, 12/12 | 222 | 20.2 | 16/16 |  |
| VL047 | 122.3 | 607.2 | open | 239 / 44 / +45, 12/12 | 134 | 21.3 | 15/16 |  |
| VL048 | 333.7 | 609.0 | open | 229 / 47 / +46, 12/12 | 159 | 19.6 | 13/16 |  |
| VL049 | 266.3 | 617.3 | open | 241 / 44 / +44, 12/12 | 161 | 20.1 | 16/16 |  |
| VL050 | 235.5 | 620.5 | open | 228 / 60 / +59, 12/12 | 136 | 20.8 | 16/16 |  |
| VL051 | 519.3 | 629.1 | covered | 86 / 147 / -62, 0/12 | 81 |  |  | under the last '0' of PCB5070 |
| VL052 | 458.9 | 633.3 | covered | 154 / 89 / -60, 0/12 | 85 |  |  | board text ('5'/'0' of PCB5070) printed over the ring |
| VL053 | 32.8 | 637.3 | open | 242 / 58 / +58, 12/12 | 118 | 20.4 | 15/16 |  |
| VL054 | 303.2 | 639.4 | open | 234 / 54 / +52, 12/12 | 152 | 20.3 | 13/16 |  |
| VL055 | 575.4 | 639.2 | covered | 81 / 162 / -70, 0/12 | 65 |  |  |  |
| VL056 | 355.3 | 641.5 | open | 227 / 55 / +54, 12/12 | 127 | 19.7 | 15/16 |  |
| VL057 | 256.1 | 647.4 | covered | 106 / 145 / -68, 0/12 | 148 |  |  |  |
| VL058 | 389.4 | 659.5 | open | 238 / 43 / +42, 12/12 | 193 | 20.9 | 11/16 |  |
| VL059 | 149.5 | 662.7 | covered | 90 / 166 / -77, 0/12 | 75 |  |  |  |
| VL060 | 330.3 | 663.5 | open | 219 / 61 / +54, 12/12 | 117 | 20.7 | 12/16 |  |
| VL061 | 122.4 | 673.5 | covered | 86 / 157 / -71, 0/12 | 87 |  |  |  |
| VL062 | 405.8 | 671.1 | open | 215 / 69 / +64, 12/12 | 125 | 19.6 | 13/16 |  |
| VL063 | 505.4 | 672.7 | open | 243 / 43 / +43, 12/12 | 173 | 22.2 | 16/16 |  |
| VL064 | 311.6 | 675.3 | open | 226 / 57 / +54, 12/12 | 130 | 20.3 | 12/16 |  |
| VL065 | 374.8 | 674.1 | open | 223 / 67 / +61, 12/12 | 177 | 20.7 | 11/16 |  |
| VL066 | 570.1 | 674.2 | covered | 76 / 173 / -65, 0/12 | 66 |  |  |  |
| VL067 | 37.5 | 679.5 | covered | 92 / 155 / -69, 0/12 | 85 |  |  |  |
| VL068 | 184.9 | 694.4 | open | 233 / 54 / +52, 12/12 | 206 | 20.8 | 13/16 |  |
| VL069 | 124.2 | 703.3 | open | 240 / 44 / +44, 12/12 | 187 | 19.9 | 13/16 |  |
| VL070 | 568.6 | 708.9 | open | 248 / 45 / +45, 12/12 | 121 | 20.4 | 16/16 |  |
| VL071 | 503.6 | 712.2 | covered | 78 / 176 / -68, 0/12 | 81 |  |  |  |
| VL072 | 168.5 | 722.8 | open | 223 / 54 / +53, 12/12 | 199 | 21.5 | 11/16 |  |
| VL073 | 209.7 | 722.9 | open | 233 / 63 / +63, 12/12 | 100 | 19.5 | 16/16 |  |
| VL074 | 428.0 | 750.6 | open | 231 / 56 / +55, 12/12 | 125 | 22.1 | 13/16 |  |
| VL075 | 209.8 | 753.6 | open | 225 / 58 / +56, 12/12 | 125 | 21.0 | 15/16 |  |
| VL076 | 335.1 | 762.3 | open | 232 / 58 / +56, 12/12 | 100 | 20.0 | 14/16 |  |
| VL077 | 318.9 | 776.2 | open | 230 / 65 / +62, 12/12 | 107 | 19.6 | 14/16 |  |
| VL078 | 251.9 | 779.5 | open | 230 / 53 / +49, 11/12 | 109 | 21.5 | 15/16 |  |
| VL079 | 368.9 | 783.1 | open | 227 / 58 / +57, 12/12 | 127 | 21.4 | 14/16 |  |

## 3. Other openings, board edge, damage

**P1 finger field: NOT one shared opening on this photo.** Each finger has its own opening with mask webs between:
- `edges F.Mask Y=900 x 150..490 --ch s --thr 130` (and y 876, 880, 884, 887, 889, 920, 935, 941, 944, 950):
  per-finger openings at y 900: B12 203.4-219.7, B11 222.8-239.3, B10 242.5-259.8, B9 260.5-279.4, B8 281.3-298.4,
  B7 301.6-318.5, B6 321.6-338.2, B5 341.1-357.8, B4 360.9-377.9, B3 380.7-397.2, B2 400.5-416.9, B1 420.2-435.7;
  webs 2.4-3.3 (B10-B9 0.7, B9-B8 1.9 and merged at y 905-941: worn web). Crop: dark-blue webs (s ~163, like mask
  over laminate (319.6, 915)) with a pale laminate margin ~1-1.5 along each finger.
- **Top**: B2-B11 openings start at **y 886.3-887.0** (`edges` down each finger axis; copper tops at y 889.9,
  `edges F.Cu 309.75`): 3.1 above the copper. A mask band (over the GND pour, which ends at y ~882.5) runs across
  above them. B1 / B12 start at y 872.9 / 877.0 and S3 / S4 at 874.4-875.1 (their copper tops 878.5).
- **Bottom**: B2-B11 openings end at **y 943.45-943.89** (copper ends 940.0) and **a mask strip ~14 wide covers the
  tongue tip** (s 143-197 from y 943.5 to the edge at 957.9, `prof` at x 309.75). B1, B12, S3, S4 openings run to
  the tip edge (s-130 bottom crossings 955.7-959.3).
- **Sides**: the S4 opening runs out to the tongue's left edge (x 156.2; profile y 900: s < 95 from the edge to the
  pad) and S3 to the right edge: no mask at the tongue sides beside S3 / S4.
- So the finger field is 12 + 2 land openings: fingers ~2.0 per side in x, ~3 at the top, ~3.7 at the bottom.

**Board edge**: the mask runs to the edge on the convex edges (top x 320: s > 150 to y ~1.0; left y 500: s 148-180
to x ~1.5, a faint light line at x 2.5-3). At the notches / steps the photo edge is irregular (lit sides); not
measured further.

**Other openings: none found** (no test pads, fiducials or bare copper areas) besides the lands, the open vias and
the finger field, unless the U7 pin-1 blob is one (item 4).

**Damage / worn**: B9-B8 finger web worn through (y 905-941); FB4 land-gap web cracked (217, 491); FB6 gap web
missing (117, 465-478, doubtful); bottom line of the U2 outline thin / broken at x ~395-465 (y ~441); the R of
"REV8" mostly lost round VL058 / VL062.

## 4. Silkscreen inventory

Ink boxes: my helper on `--ch b --thr 238` (tight to the bright ink) or 190-215 (mid level), boxes chosen on crops;
+-2. Rotations: rot 0 = reading left to right; rot 90 = reading bottom to top; rot 270 = top to bottom (rotated
texts read from the crops and the user's F.Notes labels; the blobby ink makes the direction doubtful).

| kind | text | ink box x | ink box y | centre | rot | note |
|---|---|---|---|---|---|---|
| designator | C8 | 11.0-41.4 | 107.1-139.1 | (26.2, 123.1) | 0 | "C" 10-25, "8" 25-40 |
| designator | C6 | 11.0-41.2 | 148.1-176.7 | (26.1, 162.4) | 0 | |
| designator | C26 | ~10-42 | ~176-218 | (~26, ~197) | 270? | blobby, VU030 / VU031 nearby |
| designator | C27 | ~10-40 | ~218-258 | (~25, ~238) | 270? | blobby, merges with C26 |
| designator | C21 | 12.5-55.5 | 295.0-328.0 | (34.0, 311.5) | 0 | |
| designator | X1 | X 19.6-38.9 ("1" at x ~46-54) | 365.7-397.4 | (~36, 381.5) | 0 | the "1" merges with a trace rim (x 47-55) |
| designator | C20 | 12.0-62.5 | 407.5-441.0 | (37.3, 424.2) | 0 | clean; "C" 12-27, "2" 29.5-46, "0" 47-62 |
| designator | U2 | 152.0-194.0 | 461.0-492.4 | (173.0, 476.7) | 0 | below the outline's lower-left corner, right under the pin-1 dot |
| designator | FB6 | 86.7-141.5 | 492.0-522.3 | (114.1, 507.1) | 0 | top touches VL028's opening |
| designator | FB4 | 164.9-221.8 | 532.3-562.0 | (193.4, 547.1) | 0 | |
| designator | L8 | 41.4-73.9 | 532-558 | (57.7, 545.1) | 0 | "L" faint |
| designator | R24 | 117.6-173.4 | ~555-588 | (145.5, ~571) | 0 | the "4" stem merges with a trace rim at x 168-172 |
| designator | C13 | ~232-265 | ~522-573 | (~248, ~548) | 270? | blobby; a row of small dots at y 553, x 233-262 |
| designator | C4 | ~313-338 | ~467-505 | (~325, ~486) | 90? | blobby |
| designator | L2 | 377.0-418.0 | 534.0-569.0 | (397.5, 551.5) | 0 | |
| designator | U3 | ~300-335 | ~603-640 | (~317, ~620) | 0? | **mostly illegible** (one blob at 300-318 x 603-628; VL054 / VL048 near) |
| designator | U7 | 235.5-277.0 | 642.5-676.0 | (256.3, 659.3) | 0 | |
| designator | FB1 | 166.5-218.6 | 669.6-700.0 | (192.5, 684.8) | 0 | VL068 (open) inside the "B" |
| designator | C1 | ~100-130 | ~695-737 | (~115, ~716) | 90? | blobby; VL069 above |
| designator | FB2 | 431.4-482.0 | 676.0-702.8 | (456.7, 689.4) | 0 | just below "V8" of REV8 |
| designator | R2 | ~463-505 | ~447-475 | (~484, ~461) | 0 | partly legible; VL027 (open) cuts the "2" |
| designator | L5 | ~570-592 | ~100-125 | (~581, ~112) | 0? | **mostly illegible** blob |
| designator | C22 | ~510-537 | ~275-322 | (~523, ~298) | 90 | blobby |
| designator | C9 | ~510-537 | ~323-358 | (~523, ~340) | 90 | VU072 ring partly under the ink |
| designator | C10 | ~510-537 | ~360-410 | (~523, ~385) | 90 | "C" at the bottom, "0" at the top on the crop |
| part mark | U2 body outline | centrelines x 147.5 / 498.9, y 88.1 / 441.6 | | (323.2, 264.85) | | closed rectangle, item 5b |
| part mark | U2 pin-1 dot | 156.8-167.0 | 449.3-~462 | (~161.9, ~456) | | d ~10 (`edges --ch b --thr 200`); below-left of the outline corner, next to A1 (183.15, 404.76) side |
| part mark | U7 pin-1 blob | 265.4-284.2 | 764.5-784.8 | (274.8, 774.6) | | d ~19.5, over copper (F.Cu 252); silk-coloured; F.Notes puts a red dot here; **doubtful** (silk dot or exposed copper) |
| board text | PCB5070 | ~349.5-~527 | ~600-635.5 | (~438, ~618) | 0 | item 5b |
| board text | REV8 | ~392-~490 | ~636.5-670.5 | (~441, ~653) | 0 | the "R" mostly lost round VL058 / VL062 |

**Parts with no printed designator: J1 and P1** (none on the photo or in F.Notes). Every other top part (25) has
ink where F.Notes puts its label; U3 and L5 are not legible on the photo, C26 / C27 / C13 / C4 / C1 / C22 / C9 / C10 are
blobby rotated texts.
**No outlines** for any part except U2; no pin-1 marks except U2 and U7. No logos, no fab marks on this side.

## 5. Silkscreen sizes

**Designators (one class).** Ink cap height (`--ch b`, thr 190-215 = mid level; thr 238 hugs the bright core and
reads 1.5-3 smaller):

| text | cap height thr 190 / 215 (238) | ink width | advance | strokes (`cut --ch b --thr 200`, ink) |
|---|---|---|---|---|
| X1 ("X") | 31.8 / 31.4 (28.0) | X 19.4-19.6 | | |
| C20 | 33.7 / 32.5 (31.1) | 50-51 | C 12 -> 2 29.5 -> 0 47: 17.5 | "0" right 4.98; "2" top bar 5.51; bottom bar 3.37 |
| C21 | 33.0 / 32.9 (30.0) | 42.8-43.5 | ~15 | |
| U2 | 31.4 / 31.3 | 40.9-42.0 | ~20 | "U" left 4.74 |
| U7 | 34.0 / 32.5 (30.0) | 40.4-42.7 | ~19.7 | "U" left 4.71, "U" bottom 4.95 |
| L2 | 35.0 / 34.8 (30.1) | 40.1-41.0 | ~20 | "L" stem 5.29 |
| C6 / C8 | (28.6 / 31.9) | 30.2 / 30.4 | ~15 | |
| FB6 / FB4 / FB1 | (30.3 / 29.6 / 30.4) | 54.8 / 56.9 / 52.1 | ~19 | FB4 "F" top bar 5.24 |
| FB2 / L8 / R24 | (26.8 / 26.2 / ~33) | 50.6 / 32.5 / 55.8 | ~19-20 | |

**Designator class: ink cap height ~32 (31.3-35.0 at mid level; 28-31 at the bright core), ink stroke ~5.0
(4.7-5.5, n 7), advance ~18-20 (C-texts ~15-17.5); stroke-centreline height ~27.** Much larger than board A's
(~18). All rot 0 except the rotated 0402 labels (C26 C27 C13: 270?; C4 C1 C22 C9 C10: 90).

**Board text class** ("PCB5070 REV8", two lines, left edges ~349.5 / ~392, rot 0): line 1 ink y ~600-635.5
(height ~35; tops 599.4-601.5, bottoms 633.7-636.3 from `edges --ch b --thr 200` down x 362, 440, 466, 486),
line 2 ~636.5-670.5 (~34; E 636.8-670.1, 8 636.0-670.2); line pitch ~35; advance line 1 ~24.8 (P 351 -> last 0
~500), line 2 ~27 (E 413 -> V 440 -> 8 469); stroke ~4.4-7 (the "5" 4.36; E bars 3.0 / 7.7: blobby, doubtful).
The text is printed over traces and vias; it ends ~2 above FB2's text.

**Lines** (U2 outline; `cut F.Mask --thr 150 / 185` gray, across each side): top 7.23 / 6.47 / 6.02 / 6.78 / 9.01
(185: 6.76 / 6.13 / 5.12 / 6.19 / 7.90); left 4.46 / 5.87 / 4.32 / 5.92 (185: 3.66 / 5.29 / 3.64 / 5.26); right 6.46 /
4.86 / 5.52 / 4.73 (185: 5.59 / 4.54 / 4.85 / 4.09); bottom 7.24 / 7.51 / 6.37 (x 260 / 310 / 350; thinner, broken
at x 400 / 460). **One line class, ink ~5-6** (gray 185: median 5.1; gray 150: median 6.0). Pin-1 marks: U2 dot
d ~10, U7 blob d ~19.5.

**Silk vs openings**: no ink inside any land opening; texts keep several mil from the land openings (C8 right edge
41.4 vs C8.1's opening ~48.5). Ink is printed over covered vias but stops at the open vias' openings (item 2).

**The fab's silk shift**: the U2 outline (closed rectangle, centrelines x 147.5 / 498.9, y 88.1 / 441.6 -> 351.4 x
353.5) has its centre at **(323.2, 264.85), i.e. (-1.7, +1.8) from U2's centre (324.88, 263.03)**. But the outline
is not square: left 177.4 and right 174.0 from U2's centre in x, top 174.9 and bottom 178.6 in y. If the outline
was drawn 9.0 mm (354.3) centred on U2, its left / top / bottom sides would be 0.2 / 2.2 / 1.4 off and the right
3.1 short; so the shift is about (-1.7 +- 1.5, +1.8 +- 0.4) and the outline's own size is uncertain (doubtful).
No other centred silk exists on this side to cross-check.

### 5b. Board text and U2's outline

- **Text: "PCB5070" (line 1) and "REV8" (line 2)**, as in the README. Line 1: P (349.5-372.5), C (~378-402, its top
  cut by VL046's opening at 380-396 x 597-613), B (403-428), 5 (430-451), 0 (455-471), 7 (476-500), 0 (500-~527, over
  VL051). Line 2: R (~392-420, mostly lost round the open vias VL058 (389.4, 659.5) and VL062 (405.8, 671.1): **the
  R is uncertain on the photo**), E (413-433), V (440-458), 8 (468-487). Two lines, left-aligned-ish (line 2 starts
  ~42 right of line 1). Overlaps: covered vias VL051, VL052 under line 1; open vias VL046, VL058, VL062 cut it; FB2's
  text 2-6 below line 2.
- **U2 outline**: closed rectangle, square-ish corners (crop of the top-right corner shows a slightly rounded turn,
  r ~5 or less); line ink ~5-6; extents x 147.5-498.9, y 88.1-441.6 (centrelines); centred (-1.7, +1.8) off U2
  (above). The U2 designator and pin-1 dot sit below its lower-left corner.

## 6. Things the general rules would not reproduce

1. **Vias mixed**: 58 open (own opening d ~20.8, 2.5 over the ring), 94 covered, VU035 partly. Not one class.
2. **C9.2 / C10.2 / C22.2**: the land opening bulges round VU073 / VL007 / VU065 at the land's right end (a
   land-plus-via opening). VL041 joins U3.5's opening; VL036 at L2.1's end (doubtful).
3. **P1 finger field**: separate openings per finger with webs (not one window); B2-B11 openings stop 3.7 below the
   copper with a mask strip over the tongue tip; B1 / B12 / S3 / S4 run to the tip, S3 / S4 to the tongue sides. B9-B8
   web worn through at y 905-941.
4. **BGA expansion 1.68** (opening d 20.2) vs ~2.5-3.2 elsewhere; **U7 ~1.7-2.3** (fine pitch); **J1 round lands
   ~3.1-3.2**.
5. **U3 GND lands** (U3.1 / 4 / 5 / 8): openings only 0.0-1.0 beyond the drawn L-shaped lands in x (U3.5 L 0.03, U3.4
   L 0.02, U3.8 L -0.04, U3.1 R 0.96, U3.5 R 0.87) while the narrow U3 lands get 2.5: either the drawn GND lands are
   wider than the copper or these openings are mask-defined there. Check U3's GND land width on F.Cu.
6. **FB6**: no mask web found in the land gap (bright spot s 40 at (117.5, 465)); FB4's web cracked. Doubtful.
7. **Openings taller than wide** by ~0.5 per side for most land types (item 1e).
8. **X1 openings rounded** (r 6-8.4) while other rectangular openings are sharp.
9. **Silk**: U3 and L5 designators illegible; rotated 0402 labels blobby (reading direction doubtful); the "R" of
   REV8 lost round two open vias; U2 outline bottom side thin / broken at x ~395-465; the U7 pin-1 blob is large
   (d ~19.5) and may be exposed copper rather than ink.
10. The designator text class (~32 ink height) is ~1.8 x board A's; the board text is about the same height (~35).

## Proposed values

- **Mask expansion per side** (pairs, free of the shift; mean, spread, n):
  - **0402 P39 3.1** (ey 3.10 sd 0.17 n 11; ex 2.51 n 2), **P36 2.7** (ex 2.50 n 3, ey 2.95 n 4), **P34 2.9** (ex 2.73
    sd 0.18 n 4, ey 3.15 sd 0.23 n 4).
  - **L2 / L5 2.7** (ex 2.65 sd 0.11 n 12; ey 2.73 sd 0.04 n 8).
  - **X1 3.0** (ex 2.79, ey 3.23, n 4 each; rounded r ~7).
  - **L8 3.0** (2.59 / 3.37, n 1 each).
  - **U3 narrow lands 2.8** (ex 2.56, ey 3.10, n 4); U3 GND lands ~0-1 in x (doubtful, item 6.5).
  - **U7 2.0** (ex 1.69 sd 0.37 n 7, ey 2.27 sd 0.44 n 8; webs 1.7-2.5).
  - **J1.1 2.6**; **J1 round lands 3.15** (opening d 41.4-41.7).
  - **U2 BGA 1.68** (opening d 20.16, sd 0.34, n 75; round).
  - **P1 fingers**: own openings, ~2.0 per side in x, top 3.1 / bottom 3.7 (raw); S3 / S4 / B1 / B12 open to the tip.
  - In short: most lands **~2.7-3.1** (x ~0.5 smaller than y), BGA **1.7**, U7 **~2.0**, J1 rounds **~3.15**.
- **Fab's mask shift**: about **(+0.35, -0.35)** (BGA (+0.25, -0.20) n 75; J1 (+0.68, -0.55); L5 x +0.93); x grows
  towards the right side. Below 1 mil: not drawn.
- **Vias**: 94 covered, 58 open, VU035 partly open (list in item 2); open-via opening **d ~20.8** (2.5 per side over the
  15.82 ring), centred on the via; VU073 / VL007 / VU065 inside their land openings.
- **Special openings**: the finger field as per-finger openings (item 3), no other openings; mask to the board edge.
- **Text classes**: designators ink cap height **~32** (31-35 mid level), stroke **~5.0** (4.7-5.5), advance
  **~18-20**; board text ink height **~35 / ~34** (two lines), advance ~25 / ~27, stroke ~4.4-7 (doubtful).
- **Line class**: ink **~5-6** (U2 outline, gray 185 median 5.1 / gray 150 median 6.0); U2 pin-1 dot d ~10; U7 mark
  d ~19.5.
- **Fab's silk shift**: **about (-1.7, +1.8)** from the U2 outline (uncertain by +-1.5 in x: the outline is 351.4
  wide, not 354.3).

## Doubtful places

- (117.3, 469.5) FB6 land gap without a mask web; (217, 491.7) FB4 web cracked.
- (275-335, 545-585) U3's GND lands: openings nearly equal to the drawn lands in x.
- (368.8, 526.1) VL036 half silver / half orange at L2.1's end; (342.2, 550.7) VL041 in U3.5's opening; (524.4, 201.3)
  VU035 partly covered.
- (277-283, 905-941) B9-B8 finger web worn through; the whole finger-field reading (per-finger openings and a
  tip mask strip) contradicts the earlier "one straight line" impression: check on the crop with the user.
- (274.8, 774.6) U7 pin-1 blob (d ~19.5): silk or exposed copper.
- (147.5-498.9, 88.1-441.6) U2 outline size / centring (silk shift x uncertain); bottom side broken at x ~395-465.
- (~392-420, 636-672) the "R" of REV8; (~300-335, 603-640) U3 designator; (~570-592, 100-125) L5 designator; the
  rotated labels C26 (~26, 197), C27 (~25, 238), C13 (~248, 548), C4 (~325, 486), C1 (~115, 716), C22 / C9 / C10
  (~523, 298 / 340 / 385): reading direction from F.Notes, blobby on the photo.
- X1 "1" (x ~46-54, y 362-400) merged with a trace rim; R24 "4" stem merged with a trace rim (x 168-172).
- The x / y anisotropy of the openings (~0.5 per side) and the x shift growing to the right: fab or photo.
