# Step 7a survey, board B top side (F.Mask / F.Cu / F.Notes): mask openings and silkscreen

Surveyor `smtb`. Report only: no decision file written. All coordinates in mil, board frame (x right, y down).
Main photo F.Mask = 5Top3 (U3 removed); F.Mask@1Top / @3Top2 compared in item 7.

**F.Mask is not registered yet** (`rgmb` fits it now): every position below is read on the photo as it is. On this
photo the openings sit about **(0.0, +0.6)** from the drawn lands (item 1e), the drilled via holes about (-1.0, +1.2)
from the drawn vias near U3's window; so treat places as +-2-3 mil. Sizes (opening widths, expansions as
(opening - land) / 2 per axis, text heights, strokes, advances) do not depend on it.

Tools: `view.py` crops (bare photo, `--overlay F.Cu`, `--mark`), `measure.py` (`level`, `cut`, `edgeline`, `rect`,
`holes`), and small helpers that only batch measure.py's own profile code at points I chose: per land side 7 profiles
from 4 mil inside the drawn land edge outwards; per round opening rays from a centre I chose; silk character ink boxes
= outermost ink samples inside a box I chose on a crop (with the pour-edge glint band and the via discs left out);
an ellipse fitted (arithmetic only) to band-centre points I measured with cuts. No region / contour extraction.

**How the mask edge was found.** B's mask is a saturated green: HSV s 174-224 over copper and over laminate alike,
while everything that is not mask has s <= ~90 (finish 0-15, silk 12-26, U3's residue 31-45, bare laminate 50-88).
Two criteria were run on every profile: **g - r >= 55** (mask 78-146, bare laminate -1..34, finish 0-15) and **s >= 130**.
On a zoom-40 crop of R26.2's bottom-left corner (crop `r26_2_edge`) both crossings sit on the thin light rim at the
mask's edge (within ~0.3 of each other there); over all lands the s crossing reads 0.2-0.35 per side more. The g - r
values are the primary ones below (as on C), s beside them. Profiles where F.Cu has copper 1.5-5 mil outside the land
(a trace or pour leaving under the mask) are skipped; a side is kept when >= 3 of its 7 profiles agree within 1.2 of
their median.

## 0. Appearance table (for the compare tool)

`level` medians in a disc r 0.6-0.8 on F.Mask; F.Cu gray at the same point tells copper (> 180) from laminate (< 120).

| appearance | look | gray | s | h | g - r | sample points (x, y): gray / s / h / g-r |
|---|---|---|---|---|---|---|
| mask over laminate | dark teal | 81-91 | 185-216 | 76-85 | 78-101 | (805, 92) 83/192/84/83; (1000, 360) 84/198/85/86; (975, 300) 89/187/76/88; (95, 442) 81/185/82/78; (21, 194) 85/216/81/101 |
| mask over copper (pours, traces, tented rings) | bright yellow-green | 107-137 | 174-224 | 71-75 | 124-146 | (962, 333) 126/191/75/129; (600, 300) 119/210/75/138; (350, 60) 119/218/74/146; (1100, 30) 137/174/71/124; (560, 330) 130/199/74/140; (250, 130) 107/224/75/137 |
| opening: silver finish (lands, U3's die copper) | white-silver | 251-255 | 0-15 | | 0-15 | C12.1 (791.7, 30.6) 254/4; L7.1 (792.1, 100.5) 255/0; U5.1 (654.0, 426.9) 255/0; J6.3 (1185.9, 232.3) 251/15; J2 left tab (883.3, 241.8) 255/0; U3 die (200, 400) 254/9; (110, 300) 255/4 |
| opening: bare laminate band round a land / FID | grey-brown | 99-104 | 50-76 | 78-80 | 17-34 | C13.1 left (782.4, 135.4) 104/76/78/34; FID3 ring (1239.6, 70.9) 99/50/80/17 |
| opening: bare laminate inside U3's window (slot along the fingers, the clearance annuli round H4 / H10 / H13 / VW015, J2's contact gaps) | olive-brown | 83-91 | 53-88 | 30-60 | -1..17 | slot (291, 300) 91/83/30/-1; (291, 250) 89/88/43/15; H4 annulus (84, 194) 87/71/33/3; H10 annulus (112, 428) 84/57/50/14; H13 annulus (285, 165) 83/53/60/17; VW015 annulus (107.8, 222) 89/73/33/2 |
| the four etched L marks in the die copper (bare laminate, lighter) | grey | 148 | 27 | 66 | 16 | (128, 205) |
| copper strip without finish (window, between H5 and H9) | yellowish | 194 | 74 | 37 | 15 | (67.5, 405) |
| U3's adhesive residue (inside the window) | grey-green / beige, mottled | 193-224 | 31-45 | 38-64 | 11-24 | (190, 300) 193/31/64; (170, 260) 224/45/38 |
| silk ink | white-grey, blobby, beaded | 210-220 | 12-26 | 57-87 | 10-21 | "P" (958, 35) 217/26; "3" (962, 75) 220/22; date-code bar (902, 370) 210/24; J6 bar (1228.7, 138) 219/12 |
| light rim / glint along copper edges under the mask (not ink) | thin white line | up to ~200 | | | | the pour edge under "PN 297" at y 22-26 (x 950-1290); trace edges round J2 (crop `j2pin1`) |
| tented via | olive ring with a white glint at the hole, dark hole d ~9-10 | | | | | VCW012 (731.5, 99.4 on the photo); VE003 (1049.8, 68.4) |
| board-edge band above the top edge | olive | 101 | 64 | 87 | 31 | (685, -4) |

Compare-tool hints: **mask = s >= ~130** everywhere on B (no overlap: mask >= 174, all else <= ~90), so unlike C the
bare laminate inside openings CAN be told from mask (s 50-88, gray 83-104 vs mask s >= 174). Silk vs finish: both
low s; silk gray 210-220, finish 251-255; residue 193-224 with s 31-45 (looks like silk by gray: only inside U3's
window). Copper-edge glints reach gray ~200 with s well above 130 at their sides: a silk threshold of gray >= ~205
with s <= ~60 avoids them.

## 1. Mask openings per land type

Raw side = opening edge minus drawn land edge, outward positive (median of the agreeing profiles; batched profiles on
F.Mask, g - r 55 / s 130). Pair values ex = (L + R) / 2, ey = (T + B) / 2 are free of the mask shift.

### 1a. 0402 lands (`SMD0402_P1.0mm`: C12 C13 C22 C25 L6 L7 R1 R25 R26), drawn 17.70 x 17.70

| land | L | R | T | B | ex | ey | ex / ey (s 130) |
|---|---|---|---|---|---|---|---|
| C12.1 | 2.47 | 2.37 | 1.84 | 3.16 | 2.42 | 2.50 | 2.79 / 2.66 |
| C12.2 | 2.86 | 2.77 | 1.76 | 3.60 | 2.82 | 2.68 | 2.97 / 2.46 |
| R26.1 | 2.88 | 2.71 | 2.01 | 3.37 | 2.80 | 2.69 | 3.20 / 2.98 |
| R26.2 | 2.60 | 3.03 | 2.54 | 3.34 | 2.81 | 2.94 | 2.88 / 3.10 |
| L7.1 | 2.65 | 2.66 | -- | -- | 2.66 | | 3.24 / |
| L7.2 | 2.72 | 2.82 | 2.11 | 3.33 | 2.77 | 2.72 | 3.24 / 2.98 |
| C13.1 | 2.47 | 2.40 | -- | 3.04 | 2.43 | | |
| C13.2 | 2.47 | 2.76 | 1.91 | 3.21 | 2.62 | 2.56 | 2.75 / 2.90 |
| L6.1 | -- | 2.27 | 1.66 | 2.76 | | 2.21 | / 2.59 |
| L6.2 | 2.52 | -- | -- | 3.30 | | | |
| C22.1 (rot -90) | 2.84 | 2.09 | -- | 2.89 | 2.46 | | |
| C22.2 | 2.65 | 2.49 | 1.99 | -- | 2.57 | | 2.83 / |
| C25.1 | -- | -- | 2.48 | -- | | | |
| C25.2 | 2.93 | -- | 2.22 | 2.80 | | 2.51 | / 2.59 |
| R25.1 | -- | 2.96 | 2.32 | 3.12 | | 2.72 | / 2.90 |
| R25.2 | 2.64 | -- | 2.05 | -- | | | |
| R1.1 | -- | -- | -- | 3.27 | | | |
| R1.2 | 2.80 | -- | 1.64 | 3.59 | | 2.62 | / 2.91 |

- **ex 2.64 (sd 0.15, n 10, 2.42-2.82), ey 2.62 (sd 0.18, n 10, 2.21-2.94) -> 2.63 per side** (s 130: ex 2.99 n 8,
  ey 2.81 n 10 -> ~2.9). No 0402 opening is smaller than its land; every land has its own opening (none shared).
- Corners rounded, r ~2.5-3 (zoom-40 crop of R26.2; zoom-8 column crop `col_cu`).
- The finish (solder left from the removed parts) often reads 0.5-1.5 larger than the drawn land (`rect` on F.Mask:
  C12.1 18.7 x 16.6, L7.1 18.8 x 20.5, C22.1 19.3 x 19.4, R1.1 20.7 x 18.2): it does not affect the mask edge.

### 1b. Other land types

| land | drawn | L | R | T | B | ex | ey | s 130 ex / ey |
|---|---|---|---|---|---|---|---|---|
| U5.1 | 15.45 x 31.05 | 2.38 | 2.15 | 1.58 | 2.83 | **2.27** | **2.21** | 2.55 / 2.39 |
| U5.2 | | 3.14 | 3.62 | 2.59 | 3.77 | 3.38 | 3.18 | 3.61 / 3.14 |
| U5.3 | | 2.92 | 3.51 | 2.53 | 4.02 | 3.21 | 3.28 | 3.66 / 3.31 |
| U5.4 | | 3.10 | 3.88 | -- | 4.10 | 3.49 | | 3.75 / |
| U5.5 | | 3.24 | 3.48 | 2.80 | -- | 3.36 | | 3.69 / |
| U5.6 | | 3.11 | 3.57 | 2.79 | 4.04 | 3.34 | 3.41 | 3.61 / 3.59 |
| U5.7 | | 2.92 | 3.42 | 2.62 | -- | 3.17 | | 3.63 / |
| U5.8 | | 3.55 | 3.11 | -- | 3.72 | 3.33 | | 3.58 / |
| J6.1 | 76.8 x 17.65 | -- | 2.35 (one cut at y 129; profiles 5.79: the silk bar, item 3) | 2.49 | 2.69 | | 2.59 | / 2.72 |
| J6.2 | | 3.21 | -- | 2.53 | 3.62 | | 3.07 | / 3.45 |
| J6.3 | | 3.24 | -- | 2.46 | 3.67 | | 3.06 | / 3.47 |
| J6.4 | | 3.17 | 3.01 | 2.53 | 3.64 | 3.09 | 3.09 | 3.30 / 3.36 |
| J6.5 | | 3.20 | 3.16 | 2.63 | 3.61 | 3.18 | 3.12 | 3.19 / 3.34 |
| J2 tab left | 18.0 x 37.33 | 2.52 | 2.27 | 1.47 | 2.84 | 2.40 | 2.15 | 2.55 / 2.41 |
| J2 tab right | | 2.44 | 2.56 | 1.50 | 2.61 | 2.50 | 2.05 | 2.84 / 2.38 |

- **U5 (SON8 at 1.27)**: U5.2-U5.8 ex **3.33** (n 7, 3.17-3.49), ey 3.29 (n 3, 3.18-3.41) -> **~3.3 per side**
  (s 130: ex 3.65, ey 3.35). **U5.1 reads ~1 smaller (2.27 / 2.21)** although its copper is the same size as the
  others (`rect` F.Cu: U5.1 15.53 x 30.38, U5.2 15.16 x 30.32, U5.3 15.78 x 30.70): board C's U5.1 read small too.
- **J6**: ex 3.13 (n 2), ey 3.08 (J6.2-J6.5, n 4; J6.1 2.59) -> **~3.1 per side** (s 130: 3.25 / 3.4); rounded
  corners r ~3 (crop `j6_cu`).
- **J2 tabs**: ex 2.45, ey 2.10 -> ~2.45 x / ~2.1 y (s 130: 2.7 / 2.4).
- **J2's five contacts share ONE window** (unlike C, where each contact had its own opening with 4.7-4.9 webs):
  brown bare laminate between the contacts, no mask web (crops `j2_cu`, `j2_top`). Window edges (`edgeline`, s 130):
  top y **175.36** (31 points, 0.0 deg, rms 0.09), left x **903.65** (16 points, rms 0.08), right x **999.09** (15
  points, rms 0.10), bottom y **~214.75** (read over the laminate gaps: 214.6-214.9; over the contacts 215.4-218 where
  the traces run on under the mask). Against the drawn contacts (x 906.91-996.78, y 176.96-213.30): left 3.25 / right
  2.31 (**~2.8 in x**), top 1.60 / bottom 1.45 (**~1.5 in y**). Square corners at this zoom.
- **U3's 18 fingers** lie in U3's window (item 2a): no own openings. The window's right edge crosses all 18 at x
  312.8-314.4 (on the fingers) / 312.85-313.3 (in the gaps), fit **x 313.19** (rms 0.27): the exposed finger copper
  runs from x ~297 (the laminate slot, x ~288.5-297) to x 313.2, i.e. 4.9 beyond the drawn finger ends (308.27),
  where the traces go on under the mask (crop `u3fingers`).
- **Webs**: J2 none (shared window). Between the 0402 column rows (C12 / R26 / L7 / C13 / L6, y pitch 34.8-35.2) the
  computed web is 11.8-12.3 (gap 17.1-17.5 minus 2 x 2.63); measured C13.1 | L6.1 at x 792.5: **12.98** (cut, s 130).
  Within an 0402 (pitch 39.37): ~16.4 (computed). U5 within a row ~28, J6 ~25.5 (computed). **Narrowest webs on the
  top: the 0402 column rows, ~12-13.**
- **Lands next to vias**: no opening is trimmed round a via (as C, unlike D). J2.1 / J2.5 (vias ~(913, 225) / (991,
  225)): J2's window ends straight at y 214.75 and the vias are tented; J6.5 / the via at (1215, 314): rectangular.

### 1c. Round openings (rays every 5 deg from the drawn pad centre; g - r 55, s 130 beside)

| pad | drawn d | opening d | expansion | centre offset | s 130 d / exp |
|---|---|---|---|---|---|
| FID1 | 27.44 | 31.73 | 2.15 | (-0.13, +1.12) | 31.99 / 2.28 |
| FID2 | 27.44 | 32.12 | 2.34 | (+0.22, +0.45) | 32.55 / 2.55 |
| FID3 | 27.44 | 32.54 | 2.55 | (+0.13, +0.50) | 32.82 / 2.69 |
| H1 | 95.73 | 100.91 | 2.59 | (+0.14, +1.34) | 101.41 / 2.84 |
| H2 | 95.73 | 101.55 | 2.91 | (+0.30, +0.77) | 101.84 / 3.06 |
| H3 | 95.73 | 101.65 | 2.96 | (+0.56, +0.97) | 102.07 / 3.17 |
| TH2 | 60.03 | 65.00 | 2.49 | (-0.20, +0.68) | 65.58 / 2.78 |
| TH1 (oval 61.94 x 53.60) | | **67.0 x 57.1** (rays 0 / 180 deg 33.5 / 33.5; 90 / 270 deg 29.0 / 28.1) | **2.5 x / 1.75 y** | (~0, +0.45) | |
| H4 (own opening, left half only, rays 95-265 deg) | 52.64 | 56.83 | 2.10 | (-0.70, +0.70) | 57.73 / 2.55 |
| H5 (left half) | 52.64 | 56.06 | 1.71 | (-1.11, +0.99) | 57.09 / 2.23 |
| **VW007** (own opening, via ring d 15.5) | 15.50 | **21.55** | 3.0 over the ring | (-0.19, +0.42) | 22.30 / 3.4 |

Fit rms 0.07-0.23 (g - r), 0.10-0.29 (s). FID 2.35 mean (2.15-2.55), H1-H3 2.82 (2.59-2.96), TH2 2.49. Each opening
shows the bare-laminate ring of the pad's copper clearance inside it (FID3 ring at r ~15). H4 / H5's half-circle fits
are less reliable (their right halves merge with U3's window).

- **H6-H13 (unplated 0.75 mm)**: no designed opening visible: the mask runs up to the drilled hole, whose rim is
  chipped (a whitish band ~2-4 wide). Ray fits from the drawn centres give the mask's start at d ~36-40 (H7 36.2, H8
  38.1, H9 40.2, H10 38.0, H11 40.2, H12 39.4; irregular, n 32-43 of 72; the photo holes themselves read d ~33-35, ~1-2
  left of the drawn centres) (crop `h11`). Where U3's window reaches them (H6, H9, H10, H13) the window takes in their
  copper-clearance annulus (bare laminate) on the window side (item 2a). **Doubtful**: whether the fab opened them at
  d ~38 or the mask was just drilled; nothing designed shows.

### 1d. Mask shift seen on this photo (for `rgmb`'s cross-check, not a decision)

Pair offsets (g - r): 0402 x -0.03 (sd 0.15), y **+0.61** (sd 0.21); U5 (+0.15, +0.65); J6 (-0.05, +0.46); tabs (-0.03,
+0.61); round openings x -0.20..+0.56, y +0.45..+1.34 (H1 / FID1 near the top edge +1.1-1.3); the window's via scallops
centred (+0.84, +1.17), (-0.42, +0.89), (+0.93, +0.46) from the drawn VW028-VW030. F.Mask@3Top2 gives the same within
0.03; F.Mask@1Top (-0.25, +1.01) (item 7).

## 2. Shared windows and other openings

### 2a. U3's large window (die copper + the 18 fingers + the left-end holes, one opening)

No mask between the die copper and the finger row, and the window runs on to the board's left end where it takes in
H4 / H5 (their own round openings on their left sides) and the clearance annuli of H6, H9, H10, H13 (crops
`win_top`, `win_bot`, `win_teeth`, `win_br`, `win_tl`, `win_left`, `win_h4h6`, `win_h5h9`, `h9h10`, `h13`, `h6win`).
Edges measured on F.Mask (photo coordinates, +-2-3 before registration; `edgeline` s 130):

| edge | measurement | result |
|---|---|---|
| top-left short edge (right of H6) | `edgeline` (92-103, 139.5), 4/11 points | y **~139.4** (noisy, rms 0.22), x ~91 to ~105 |
| top-left diagonal | `edgeline` 23 points (112, 143.5)-(138, 165.5) | through **(125.26, 154.20), direction 40.61 deg** (not 45; as C's 41.0), rms 0.06 |
| lower top edge | `edgeline` 24 points x 145-216 | y **168.91**, 0.11 deg, rms 0.07 |
| top-right diagonal | `edgeline` 13 points (222, 167.5)-(231, 158.5) | through **(225.63, 162.13), direction -45.63 deg**, rms 0.08 |
| upper top edge | `edgeline` 18 points x 236-274 | y **155.45**, 0.30 deg, rms 0.07; meets H13's rim at x ~280.5 |
| round H13 | rays 245-360 deg from the drawn H13 (300.67, 155.45) | mask starts r 16.3-19.2 on H13's top / right (the chipped rim); the window takes H13's bare annulus (r up to ~22-25) on its left / bottom |
| right edge (finger row) | `edgeline` 45/55 points y 182-402 | x **313.19**, 89.98 deg, rms 0.27; from H13's rim (~(313.2, ~172)) down to the corner |
| bottom-right corner | crop `win_br` (zoom 14) | **sharp 90-deg corner at (313.2, 414.2)** (no chamfer, unlike C) |
| bottom edge | `edgeline` x 275-297: y 414.03 (rms 0.07); teeth tops x 156-168 / 195.5-207 / 235.5-247: y 414.36 / 414.30 / 414.34 | y **~414.2**, straight between the via scallops |
| scallop round VW031 (drawn 260.6, 412.3) | ray fit poor (rms 0.24); from the tooth corners 247.5 / 273.5 | arc r ~12.8, bottom y ~425 |
| scallop round VW030 (221.0, 412.2) | 44 rays (25-155 deg), rms 0.06 | arc centre **(221.93, 412.66), r 13.00** (s: 13.1) |
| scallop round VW029 (182.3, 412.1) | 28 rays, rms 0.08 | centre **(181.88, 412.99), r 12.51** |
| scallop round VW028 (142.1, 413.0) | 23 rays, rms 0.05 | centre **(142.94, 414.17), r 12.24** (s: 13.42) |
| left of VW028 | crops | the edge drops from the VW028 arc (~(131, 418)) to H10's bare annulus at ~(130, 425); round H10 the mask starts at r ~17-21 (its right / bottom / left) |
| between H10 and H9 | crop `h9h10` (zoom 9) | mask edge ~y 432 from x ~88 to ~104 (+-1.5) |
| round H9 | rays 70-190 deg | mask at r 20.1-21.5 (left / bottom); the window takes H9's annulus on its upper right |
| strip H9 - H5 | `edgeline` y 401-408 | mask edge x **61.1-63.0** (slanted); a yellowish copper strip x ~63-70 inside the window |
| H5 | item 1c | own opening on its left (d 56.1-57.1); window on its right (bare annulus to r ~37) |
| left edge (H5 - H4) | `edgeline` 38/57 points y 232-346 | x **66.15** (y 252-315, rms 0.36); 65.5-68.1 at y 232-248 (round VW014's tent), 63.1-65.3 at y 329-342 (towards H5); no edge at y 303-313 (a whitish patch, item 2g) |
| H4 | item 1c | own opening on its left (d 56.8-57.7); window on its right (bare annulus) |
| between H4 and H6 | `edgeline` y 155-166 | mask edge x **60.5-62.7** (slanted), teal mask over H4's / H6's clearances on its left |
| round H6 | rays 215-325 deg | mask at r 16.3-19.2 (H6's top / right, the chipped rim); back to the short top edge at x ~91 |

**Corner points** (photo coordinates, clockwise from the top left; straight edges intersected; +-1 where measured,
+-1.5 where read on crops): (~91, 139.4) - (108.0, 139.4) [rounded r ~3] - 40.6-deg edge - (142.4, 168.9) - (219.0,
168.9) - 45.6-deg edge - (232.3, 155.3) - (~280.5, 155.4) - H13's rim (r ~17-19) - (313.2, ~172) - (313.2, 414.2) - y
414.2 to (273.5, 414.2) - arc r ~12.8 round VW031 - (247.5, 414.2) - (235, 414.2) - arc r 13.0 round VW030 - (207.5,
414.2) - (195, 414.2) - arc r 12.5 round VW029 - (168.5, 414.2) - (155.5, 414.2) - arc r 12.2 round VW028 - (~131, 418)
- H10's annulus / rim - (~104, 432) - (~88, 432) - H9's rim (r ~21) - (~63, 408) - (~61, 401) - H5's own opening
(left half, d ~56.5) - (~64, 342) - (66.15, 315) - (66.15, 252) - (~66.5, 232) - H4's own opening (left half, d ~57)
- (~62.7, 166) - (~60.5, 155) - H6's rim - back to (~91, 139.4).
The via scallops are, in effect, round openings d ~25-26 centred on VW028-VW031 merged with the window (centred
~(+0.4, +0.8) from the drawn vias: the photo's mask shift).

**Inside**: silver finish on the die copper and the fingers; U3's adhesive residue (x ~98-290, y ~200-395, grey-green
mottled); the four etched L marks (bare laminate, at the die's corners ~(128, 205), (268, 205), (128, 385), (268, 385):
copper, step 6); the bare laminate slot x ~288.5-297 along the fingers; H4 / H5 pads (silver) with bare annuli on the
window side; the bare annuli round H6 / H9 / H10 / H13; VW009 and VW015 (item 2c).

### 2b. Other openings

- **J2's contact window** (item 1b): x 903.65-999.09, y 175.36-214.75 (photo), all five contacts, bare laminate
  between them.
- **VW007's own opening** (item 1c): round, d 21.55 (s 22.30), centre (170.51, 151.42) on the photo (drawn via
  (170.7, 151.0)); it sits in the mask between the window's 40.6-deg edge and H1's opening; inside: the via ring
  (silver) and a narrow bare-laminate ring.
- No other opening found (all other vias tented: olive ring + dark hole, also under silk).

### 2c. Vias in openings (all others tented)

| via | net | where | what shows |
|---|---|---|---|
| VW007 (170.7, 151.0) | GND | own round opening d 21.6 | silver ring + thin laminate ring |
| VW009 (268.2, 180.9) | GND | inside U3's window (in the die copper) | hole only (copper all round, finish) |
| VW015 (107.8, 235.5) | CAM_VBIAS | inside U3's window | silver ring d ~16 + bare clearance annulus d ~37 in the die copper |
| VW028-VW031 (142.1 / 182.3 / 221.0 / 260.6, ~412.4) | GND | inside the window at its scalloped bottom edge | holes only (die copper round them) |

Tented next to the window: VW014, VW017, VW021 (left edge, 6-9 mil inside the mask), VW011, VW016, VW022, VW025 (right of
the fingers).

### 2d. Fiducials, holes

Item 1c: FID1-3 d 31.7-32.5 (**2.35** per side), H1-H3 d 100.9-101.7 (**2.8**), TH2 d 65.0 (**2.5**), TH1 oval 67.0 x
57.1 (**2.5 x / 1.75 y**), H4 / H5 own openings (left halves) d 56.1-56.8 (**1.7-2.1**, s 2.2-2.55), H6-H13 no designed
opening (rim to d ~36-40).

### 2e. Board edge

Profiles outwards (s falling below 130 = the mask ends):
- top edge (x 400-1250, 11 profiles): y -0.16..+0.76 (one at 2.5) -> **mask to the edge** (outline 0).
- bottom edge (x 450-1250): 472.3-473.2 -> **mask to the edge** (outline 472.39).
- **left end** (straight part, y 240-310): x 5.48 / 5.50 / 5.60 / 6.76 (others spoiled by mask speckles) -> **mask
  stops ~5.5 short of the left end** (an olive bare band x ~0-5.5, crop `edge_left`).
- **right end** (y 150-350): s crossing at x 1383.7-1384.0 (1384.5-1385.0 at y 300-325) on this unregistered photo;
  the green ends at ~1382-1382.5 by eye with a light band 1382.5-1388 beyond (the routed edge, crop `edge_right`): the
  mask reaches **~0-2 short** of the outline (1383.89) -- **doubtful** (the orchestrator's first look said ~2-3).
- The left corner arcs were not measured.

### 2f. Damage / not design

- A whitish patch on the window's left edge at (63-70, 300-312) (no edge readable there): mask damage or residue.
- A lighter spot on mask over laminate at (1062, 338) (gray 152, s 111): reflection or thin mask.
- Bright copper-edge glints under the mask everywhere (not openings, not silk).

## 3. Silkscreen inventory (all rot 0)

| kind | text / mark | place (photo) | note |
|---|---|---|---|
| board text, line 1 | **PN 297, Rev 2** | ink x 952.75-1211.75, y 16.75-54.75 (caps 17.4-49.7) | every character legible; designer's text |
| board text, line 2 | **30 Sept 2014** | ink x 951.5-1196.15, y 58.5-98.75 (caps 58.6-91.4; "p" to 98.75) | every character legible; "e" / "p" / "t" printed over VE003 / VE002 |
| circle (designer's mark near RESET_N) | ring | centre **(724.96, 103.55)**, centre-line d **~58.0** | **not centred on VCW012** (drawn (732.3, 98.8), photo hole ~(731.5, 99.4)): off by (-7.3, +4.7); its rim runs over VCW011 and VCW016 |
| pin-1 dot | U5 | centre **(622.19, 431.88)**, d 9.6 (gray 185) / 10.7 (gray 160); ink box 617.5-628.75 x 427.25-437.0 | irregular blob left of U5.1 (whose row centre is y 426.9); F.Notes has the user's red pin-1 dot on it |
| short bar (probable J6 pin-1 mark) | J6 | x 1226.75-1230.5, y 134.0-142.25 (3.75 x 8.25; d-fit 5.0 at (1228.6, 137.1)) | right of J6.1 (VBUS = pin 1), its left side right at the J6.1 opening's edge (1226.6): maybe clipped by the opening. Not marked in F.Notes. **Doubtful** |
| fab mark (F.Fab) | "MyRsky" logo + ellipse | x ~386-590, y ~129-245 | item 4c |
| fab mark (F.Fab) | UL mark (backwards R + U, joined) + "4" | UL x ~464.8-560.3, y ~245.4-301.3; "4" x ~425.6-451.9, y ~260-288 | item 4c |
| fab mark (F.Fab) | **E360046** | x ~629-830, y ~270.3-306 | item 4c |
| fab mark (F.Fab) | **MRK 94V-0** | x ~610-859, y ~324-360 | item 4c |
| fab mark (F.Fab) | date code **2915**, seven-segment bars | x ~881-1054, y ~309-372 | read again: digit 1 a b g e d = 2, digit 2 a f b g c d = 9, digit 3 b c = 1, digit 4 a f g c d = 5 |

- **No designator or value is printed anywhere on the top** (whole side looked at on the overview and the crops; the
  notes' labels are the user's red ink only).
- **No part outlines** (no body outline for U3, U5, J2, J6 or the 0402s). Part marks: U5's dot, maybe J6's bar. No
  mark at J2 pin 1 (crop `j2pin1`: only copper-edge glints) or U3 pin 1.

## 4. Silkscreen sizes

### 4a. Board text (`charbox` gray >= 190 / 165, the pour-edge glint band y 21.6-26.4 and the via discs left out)

| line | char | ink x | ink y | note |
|---|---|---|---|---|
| 1 | P | 952.75-978.75 (merged with N) | 17.25-49.50 | thr 165: from 951.25 |
| 1 | N | 978.8-1002.55 | 17.25-49.50 | |
| 1 | 2 | 1013.25-1036.75 | 17.75-50.25 | |
| 1 | 9 | 1039.3-1060.3 | 17.50-50.00 | |
| 1 | 7 | 1060.5-1085.25 (top bar) | 16.75-49.50 | |
| 1 | , | 1086.5-1093.0 | 42.25-54.75 | |
| 1 | R | 1110.25-1134.5 (merged with e) | 18.25-49.75 | |
| 1 | e, v | 1134.5-1178.5 (merged) | (~27-50.75) | x-height not read (top near the glint band) |
| 1 | 2 | 1189.0-1211.75 | 17.25-49.25 | |
| 2 | 3 | 951.5-973.0 | 58.75-91.50 | |
| 2 | 0 | 974.5-997.25 | 58.75-90.75 | |
| 2 | S | 1009.25-1030.0 | 58.75-91.00 | |
| 2 | e p t | 1031.0-1082.0 (merged) | 67.0-98.75 | over VE003 / VE002 |
| 2 | 2 | 1104.75-1125.5 | 58.75-91.50 | |
| 2 | 0 | 1127.4-1150.15 | 58.50-91.25 | |
| 2 | 1 | 1152.85-1172.6 | 58.50-91.75 | |
| 2 | 4 | 1173.9-1196.15 | 60.25-(~91.5; 98.5 = VE004's glint) | |

Strokes (`cut` across stems / bars, gray 190 / 172): P 4.46 / 4.96, N 5.41 / 5.82, R 6.54 / 6.89, "1" 5.32 / 5.69,
"0" 5.49 / 5.89 and 5.12 / 5.45, "0" 5.82 / 6.10 and 5.52 / 5.90, "2" bottom 5.39 / 5.75, "3" bottom 5.41 / 5.82, "0"
top 3.69 / 4.34, "0" top 6.10 / 6.32 -> **median 5.4 (gray 190) / 5.8 (gray 172 = ~50 % ink / mask over copper)**.

- **Board text class**: cap ink height **~32.3** (line 1 17.4-49.7) / **~32.6** (line 2 58.6-91.4) at gray 190 (~32.5-33
  at 165); stroke **~5.4** (5.8 at 50 %); **left-aligned** at x ~952 (line 1 952.75, line 2 951.5); line pitch
  **~41.5** (tops 41.2, bottoms 41.7); digit advance **~23.5** ("30" 23.6; "2014" 23.7 / 23.9 / 22.3, mean 23.3;
  "297" 24.8 / 23.1); line lengths 259.0 (line 1, 13 characters) / 244.65 (line 2, 12 characters). The original font is
  a plain sans: its spaces and lowercase are narrower than KiCad's, so W per line should come from the line length.
  Characters merge where the ink spread closes the gaps (P-N, R-e-v, e-p-t).

### 4b. Lines and marks

- **Circle** (rays, 72): inner d 54.48 / outer d 61.32 (gray 190) -> line **3.42**; 54.23 / 61.82 (175) -> 3.80; 53.67
  / 62.22 (160) -> **4.28**; centre-line d **57.9-58.0**; `cut`s across the line (gray 185): 3.16, 2.14, 2.10, 5.39,
  3.80, 3.78 (beaded ink: a chain of dots).
- **Ellipse band** of the logo (`cut`, gray 180): 3.51, 3.72, 3.77, 3.80, 3.51, 5.18.
- **Date-code bars**: 5.79, 4.76, 5.81, 5.33, 4.57, 5.33, 4.62, 5.18 (gray 185) / 6.18, 5.23, 6.22, 6.35, 5.95, 5.30,
  5.89, 5.09, 5.83, 5.10 (gray 160) -> ~5.2 / ~5.7.
- Logo strokes: "M" stem 4.76, "k" stem 6.00, "s" 5.69; the UL "4" 5.63.
- Dots: U5 d 9.6 / 10.7 (above).

### 4c. The fab's marks (to be drawn on F.Fab; all filled ink, upright, rot 0)

- **"MyRsky" letters** (raster, stair-stepped, merged with the ellipse band and over vias at (472.3, 167.4) / (472.3,
  202.9) / (558.8, 167.5) / (558.6, 202.6)); ink boxes by eye on the zoom-6 crop `logo` (+-1.5) with the `charbox`
  values (gray 185) beside: **M** x 385.8-426.7, y 164.2-205.8 (charbox from 386.25, y 159.75-207); **y** x ~426.7-455,
  y ~166-216 (descender into the band); **R** x 466.7-499.2, y 167.5-205 (charbox 160-204.75); **s** x 503.3-525, y
  175-205.3 (176-207); **k** x 533.3-560, y 163.3-203.3 (163.5-205); **y** x 553.3-583.3, y 172.5-214.2. Capitals
  ~38-42 tall, "s" ~30; strokes 4.8-6.0. The letters are slanted slightly (an italic logo) and blobby: trace them on
  the zoom-6 crop.
- **Ellipse band** (16 band-centre points from `cut`s, gray 180: (446.47, 169.51), (459.28, 160.96), (476.53, 152.84),
  (495.75, 144.81), (535.81, 133.57), (557.5, 125.8), (576.54, 132.62), (584.43, 155.0), (567.88, 177.88), (521.48,
  209.08), (496.86, 220.11), (471.91, 230.25), (445.81, 236.78), (427.55, 239.29), (402.8, 237.0), (393.4, 229.4));
  fitted ellipse: centre **(491.53, 184.42)**, semi-axes **106.75 / 35.09**, major axis **rising 25.3 deg to the right**
  (154.68 deg in the y-down frame), centre-line extents x 393.9-589.2, y 128.8-240.0; residuals <= 0.5 except the
  upper-right arc (x 535-585: 1.5-3.2): **not a true ellipse** there (a hand-drawn swoosh; the band is wider at the
  right end, cuts 7-12 along it). Band ink ~3.5-3.8 (gray 180).
- **UL mark** (filled; by eye on the zoom-8 crop `ul`, +-1.5): outer extents **x ~464.8-560.3, y ~245.4-301.3**
  (charbox gray 185: 460.75-563 x 245.5-306, includes glints). The backwards R: top block from (464.8, 245.4) to
  (511.3, 245.4), its right side slanting (511.3, 245.4)-(516.3, 258)-(519.5, 273)-(522.5, 277); its left side
  (464.8, 245.4)-(466, 268)-(470, 277)-(480, 281) then down x 480 to the bottom y 301.3; a closed hole x ~480-500, y
  ~260-270; an open notch from the bottom x ~500-507.5 up to y ~277. The U: left part x ~525.6-545 from y 245.6, right
  stem to x 560.3, bottom bar joined to the R's leg at y ~290.6-301.3; a closed hole x ~525-540, y ~278-290.6; an open
  notch between R and U from the top, x ~516-525.6 down to y ~277. Printed over the via (534.9, 295.3).
  **"4"** left of it: x ~425.6-451.9, y ~260-288; stem x ~440.6-446.9, bar y ~271.9-276.9, diagonal from the stem top to
  (425.6, ~275); stroke ~5.6.
- **"E360046"**: characters by eye (zoom-6 crop `fabtext`, +-1.5): E 629.2-651.7, 3 656.7-674.2, 6 688.3-709.2, 0
  715-735.8, 0 745-765.8, 4 775-790.8, 6 809.2-830; vertical `cut`s (gray 185): E stem 272.27-304.49 (**32.2**), 0
  272.4-305.9 (33.5), 0 270.8-305.1 (34.3), 6 270.3-305.8 (35.6), 3 271.05-305.12 (34.1) -> height **~32-34** (blobby);
  advance **~30.0** ((809.2 - 629.2) / 6); strokes 3.6-5.4. Printed over the via (700.8, 287.8).
- **"MRK 94V-0"**: M ~610-639, R ~644-666, K ~669-687.5, 9 ~717.5-737.5, 4 ~750-769, V ~777.5-802.5, "-" 805.8-828.3
  (y 340.8-344.2), 0 833.3-859.2 (y ~325-360); R stem 325.08-357.14 (**32.1**), 9 324.6-360.1 (35.5) -> height
  **~32-35**; advance ~27.9 ((833.3 - 610) / 8); strokes 4.3-5.4. Over vias (700.5, 350.2), (762.5, 350.2), (795.1,
  350.5).
- **Date code "2915"** (seven separate bars per digit; centre lines from `cut`s at gray 160 / 185, extents by eye on
  the zoom-6 crop `datecode` +-1): digit pitch **47.2-47.5** (left columns 883.2 / 930.45 / -- / 1025.2; right
  columns 910.0 / 957.0 / 1004.1 / 1051.4); within a digit the columns' centre lines are **26.6-26.8** apart;
  horizontal bars at y **~311.6 (a), 342.5 (g), 369.3 (d)** (a: 311.86-312.76, g 342.2-342.9, d 369.0-369.7), from
  ~3.8 right of the left column to ~4 left of the right column (digit 1: a 886.7-905, g 887.2-903.6, d 887.05-906.0;
  digit 2: a 933.3-951.7, g ~936.7-950, d ~935-952.5; digit 4: a 1029.9-1047.7, g ~1030-1045, d ~1030.8-1045);
  vertical bars upper **y ~318.4-337.5**, lower **~345.5-364.8** (digit 1 e 345.2-365.0; digit 3 b 318.6-338.7);
  bar ink width **~5.2 (gray 185) / ~5.7 (gray 160)**, length ~16.5-20; whole code x ~880.8-1054, y ~309-372; upright
  (no slant: digit 3's b / c at x 1004.1 / 1003.9). The ink is beaded with dark spots (cuts split at gray 185).

### 4d. Silk and openings

No silk inside any opening; nearest: the J6 bar touches J6.1's opening (doubtful clip); "Rev 2"'s "2" ends at y 49.25
above FID3's opening (from y ~55); line 2's "4" ends 12.5 left of it. **Silk is printed over tented vias** with no
cut-back: the ink reaches the via hole (inner ink edge d 9.7 at VE003, 10.2 / 9.6 at the E360046 / MRK vias, 9.0 / 8.7
at VCW011 / VCW016 under the circle, 12.8 at the logo's via): only the holes show through (crop `clip_ve003`).

## 5. Free room for the added designators (hard spots on the top)

1. **The 0402 column C12 / R26 / L7 / C13 / L6** (x ~781-842, y 21-180): the mask webs between the rows are only ~12-13,
   so no ~12.5-13 text fits between the rows; left of the column the circle (x 696-753, y 74-133) and the via rows at x
   700 / 732 / 763; right of it J2's window (from x 903.65, y 175) and vias. Hardest spot on the top.
2. **C25 / R25** (top row y ~31, x 628-761): ~19.5 mil from the board edge to the openings' top (y ~19.7): a 13-mil text
   above fits only just; below are VCW006 / VCW007 (y ~67) and traces. Between R25.2 and C12.1 only ~21 mil.
3. **C22** (x 637.7, y 131-171, vertical): the logo's ellipse right end (x ~589) and the "y" (to 584) left of it, vias
   at (637.5, 193.1) / (669, 130-162) round it.
4. **J2**: the date code (x 881-1054, y 309-372) below its tabs, the 0402 column / vias above, J6's lands right: little
   room except right of J2's right tab (x ~1032-1145, y ~215-260, traces under the mask only).
5. **U3**: right of the window the fan-out traces and VW011 / VW016 / VW022 / VW025 (x ~323-327); free room above the
   window between H1's opening (to y ~126) and the window's top edges: x ~190-230 / y ~128-165 or x ~235-280 / y
   ~128-153 (VW007's opening at (170.5, 151.4) r 10.8).
6. **U5**: its body area holds the UL mark, E360046, MRK 94V-0 (F.Fab) and the circle is above; room for "U5" below
   the pin-1 dot (x ~590-645, y ~442-468, FID2's opening ends at x ~581).
7. **R1**: TH2's opening ends at y ~395, R1's openings start at y ~419.7: a 13-mil text fits above R1 (y ~400-416).
8. **J6**: between J6 (x to 1226.6) and H2 / H3's openings (x from ~1253): a vertical text at x ~1240, y ~180-300 fits.

## 6. What the rules would not reproduce / doubtful places

1. **U3's window** is a traced outline: a 40.6-deg (not 45) top-left diagonal, a 45.6-deg top-right one, a sharp
   bottom-right corner, a straight bottom edge y ~414.2 scalloped by round openings d ~25-26 round VW028-VW031, and a
   left end that merges with H4 / H5's own openings and the clearance annuli of H6 / H9 / H10 / H13 (its left side x
   ~61-66 is not one straight line: 60.5-62.7 between H4 and H6, 66.15 between H4 and H5, 61-63 between H5 and H9).
2. **J2's contacts share one window** (no webs; ~2.8 x / ~1.5 y round the contact row): unlike C.
3. **U5.1's opening ~1 smaller** than U5.2-U5.8 (2.2-2.3 vs ~3.3) although its copper is the same size (as on C).
4. **VW007's own round opening** d 21.6 (the only via with its own opening on the top).
5. **TH1's oval opening** is ~2.5 in x but ~1.75 in y.
6. **The J6 bar** right of J6.1 (x 1226.75-1230.5, y 134-142.25): a probable pin-1 mark, maybe clipped by J6.1's
   opening; not in the notes.
7. **H6-H13**: no designed opening; the chipped rim reads d ~36-40.
8. **The circle is not centred on VCW012** (off (-7.3, +4.7)); its line is beaded (3.4-4.3 by ring fits, cuts 2.1-5.4).
9. **The logo's ellipse** is not a true ellipse on its upper-right arc (residuals 1.5-3.2): trace it from the points.
10. **Board ends**: mask ~5.5 short of the left end, to the edge on the top / bottom edges, ~0-2 short at the right end
    (doubtful; the photo's right end is not registered yet).
11. The board text and the fab texts merge character to character (ink spread) and pick up copper-edge glints (a white
    line at y ~22-26 runs through "PN 297, Rev 2"): ink boxes were read per character with the glint band left out.
12. The window's whitish patch at (63-70, 300-312) and the light spot at (1062, 338): not design.

## 7. The main top photo

Same regions on all three photos (crop `cmp3`, C12 / R26 / C25 at zoom 10; land helper on all 37 lands): **F.Mask
(5Top3) and F.Mask@3Top2 are equally sharp** and give the same expansions within 0.03 (0402 ex 2.64 / 2.67, ey 2.62 /
2.63; U5 3.19 / 3.19; J6 3.13 / 3.12; tabs 2.45 / 2.43) and the same shift ((-0.03, +0.61) / (+0.02, +0.60));
**F.Mask@1Top is clearly blurrier** (soft mask edges, smeared silk) and reads 0.05-0.2 larger (0402 2.70 / 2.69, U5
3.40) with another shift (-0.25, +1.01). Silk legibility: the board text, fab marks and date code read alike on 5Top3
and 3Top2; 1Top loses the beading detail. **Recommendation: F.Mask (5Top3) as the main photo** for the mask and the
silk (U3's window and the fingers only there; nothing lost elsewhere); 3Top2 as the second reading.

## Proposed values (for the orchestrator)

- **Mask expansion per side (g - r edge; s 130 reads ~0.3 more)**:
  - 0402 `SMD0402_P1.0mm`: **2.63** (ex 2.64 sd 0.15 n 10, ey 2.62 sd 0.18 n 10); corners r ~2.5-3.
  - U5 SON8: **~3.3** (ex 3.33 n 7, ey 3.29 n 3); outlier U5.1 2.2-2.3.
  - J6: **~3.1** (ex 3.13 n 2, ey 3.08 n 4; J6.1 y 2.6, right end ~2.4); corners r ~3.
  - J2 tabs: **~2.45 x / ~2.1 y**. J2 contacts: **0 at the land** + one window (x 903.65-999.09, y 175.36-214.75 on the
    photo).
  - U3 fingers: **0** (all in U3's window).
  - Round: FID1-3 **2.35** (d ~32.1), H1-H3 **2.8** (d ~101.4), TH2 **2.5** (d 65.0), TH1 **2.5 x / 1.75 y**, H4 / H5
    **~1.9** on their own side (d ~56.5), H6-H13 none designed (d ~38 if the fab's rim is drawn).
  - No opening smaller than its land; no trimming round vias; narrowest webs the 0402 column rows ~12-13.
- **Windows** (photo coordinates; subtract the fab mask shift): U3's window (item 2a corner points and arcs); J2's
  contact window; VW007's round opening d 21.6 at (170.51, 151.42).
- **Board text**: cap ink ~32.3-32.6, stroke ~5.4 (5.8 at 50 %), left-aligned at x ~952, line pitch ~41.5, digit
  advance ~23.5, line lengths 259.0 / 244.65; text "PN 297, Rev 2" / "30 Sept 2014".
- **Lines**: circle centre-line d ~58.0 at (724.96, 103.55), ink 3.4-4.3 (not centred on VCW012). U5 pin-1 dot d
  9.6-10.7 at (622.2, 431.9). J6 bar 3.75 x 8.25 (doubtful).
- **F.Fab marks**: MyRsky letters (boxes above) + ellipse (centre (491.5, 184.4), 106.75 / 35.1, 25.3 deg; band ~3.6);
  UL + "4" (outline points above); "E360046" (h ~32-34, advance ~30, x 629-830); "MRK 94V-0" (h ~32-35, advance ~27.9,
  x 610-859); date code "2915" (bars ~5.2-5.7 x 16.5-20, pitch 47.3, columns 26.7 apart, rows y 311.6 / 342.5 /
  369.3).

## Silk inventory (kind, text, place, rotation)

- board text "PN 297, Rev 2": left x 952.75, caps y 17.4-49.7, rot 0, left-aligned;
- board text "30 Sept 2014": left x 951.5, caps y 58.6-91.4, rot 0, left-aligned;
- circle: centre (724.96, 103.55), centre-line d ~58.0, line ~3.4-4.3 (ink), near VCW012 (RESET_N) but not centred on it;
- pin-1 dot U5: (622.2, 431.9), d ~10;
- bar right of J6.1 (probable J6 pin-1 mark): (1228.6, 138.1), 3.75 x 8.25, doubtful;
- fab marks (F.Fab, not printed in the redraw): "MyRsky" + ellipse (x ~386-590, y ~129-245), UL mark (x ~465-560, y
  ~245-301) with "4" (x ~426-452, y ~260-288), "E360046" (x ~629-830, y ~270-306), "MRK 94V-0" (x ~610-859, y ~324-360),
  date code "2915" (x ~881-1054, y ~309-372); all rot 0;
- **no designators, no values, no part outlines** on the top (hidden as on C when they are added: H1-H13, FID1-3,
  TH1 / TH2).
