# Step 7a survey, board C top side (F.Mask / F.Cu / F.Notes): mask openings and silkscreen

Surveyor `smt`. Report only: no decision file written. All coordinates in mil, board frame (x right, y down).
Main photo F.Mask = 5Top3 (U3 removed); F.Mask@1Top / @3Top2 compared in item 5.

**F.Mask is not registered yet**: every position below is read on the photo as it is now. The openings sit about
**(-0.6, -1.1)** from the drawn lands on it (my own fits, item 1e; `rgm` measures the real shift), so treat places as
+-2-3 mil. Sizes (opening widths, expansions as (opening - land) / 2 per axis, text heights, strokes) do not depend
on it.

Tools: `view.py` crops (bare photo, `--overlay F.Cu`, `--mark`), `measure.py` (`level`, `cut`, `edgeline`, `circle`),
and small helpers that only batch measure.py's own profile code at points I chose: per land side 7 profiles from 3
mil inside the drawn land edge outwards; per round opening 72 rays from the pad centre; window edges on profiles I
placed on crops; silk ink boxes = outermost crossings of horizontal / vertical profiles every 0.25 mil inside a box I
chose on a crop. No region / contour extraction.

**How the mask edge was found.** On C the mask is green; the bare laminate inside an opening is dark grey (round the
lands) or brown-black (U3's window), the finish silver. Saturation alone is weak here (laminate inside openings
reaches s 118, mask over laminate 96-169), so two criteria were run on every profile: **g - r >= 50** (green minus
red; mask over laminate 60-78, laminate in openings -4..41, silver ~21) and **s >= 130** (as on D). On zoom-32 crops
with both marks (FID3 right side, C12.1 top side) the **g - r crossing sits on the visible edge** (the start of the
mask's thin light rim), the s crossing 0.4-0.9 further out in the mask. The g - r values are the primary ones below;
the s values are given beside them (they read 0.4-0.6 per side more). Profiles where F.Cu has copper 1.5-5 mil
outside the land (a trace or pour leaving under the mask) are skipped: there the opening edge lies on copper (silver
-> mask over copper, only a gray step 240 -> ~180) and is not measured. A side is kept when >= 3 of its 7 profiles
agree within 1.2 of their median.

## 0. Appearance table (for the compare tool)

`level` medians in a disc r 0.5-0.8 on F.Mask; F.Cu gray at the same point tells copper (>200) from laminate (<90).

| appearance | look | gray | s | h | rgb / g-r | sample points (x, y): gray / s / h |
|---|---|---|---|---|---|---|
| mask over laminate | dark green / teal | 85-123 | 106-169 | 82-88 | g-r 61-78 | (790, 55) 85/169/82; (760, 150) 91/161/85; (1100, 200) 109/132/87; (400, 380) 123/106/84; (228.3, 81.3) 86/148/83 (round H1) |
| mask over copper (pours, traces, tented via rings, the N27WP letters) | cream / olive / yellow-green, very variable | 112-190 | 55-93 | 42-73 | g-r 16-53 | (803, 40) 174/57/53 (trace); (560, 300) 131/80/71; (1150, 150) 128/93/73; (450, 200) 127/86/70; (700, 260) 112/87/59; (327, 60) 190/55/42 (N27WP "N") |
| opening: silver finish | silver-white | 227-253 | 3-39 | 83-90 | b >= 234 | C12.1 (784.5, 38) 246/21; U5.8 (646.6, 225) 227/39; J2 tab (1013, 248.8) 246/27; C7.2 (1230.4, 441) 253/3; U1.1 (1191, 368) 253/6 |
| opening: bare laminate band round a land (0.5-4 mil wide) | dark grey, mottled | 58-157 | 50-118 | 56-85 | g-r 18-41 | C12.1 top (784.5, 26.8) 114/55/75; U5.7 left (686.5, 218) 157/50/85; J2 left tab (864, 248.8) 141/57/82; H1 ring (224.1, 81.3) 58/69/62 and (173.6, 30.3) 70/92/56; FID1 ring (289.3, 42.85) 75/118/65 |
| opening: bare laminate in U3's window (between the fine lands, the slot x ~299-307) and in U1's window | brown-black | 70-72 | 112-118 | 27 | rgb ~77/74/42, g-r ~-4 | (303, 250) 72/118/27; (303, 330) 70/112/27; profiles at y 250-306, x 300-307: g 70-90 s 105-135 h 27-30 |
| light rim at every mask edge (~0.5 mil) | thin light line | 118-153 | 45-93 | 71-77 | | C12.1 top at y ~25.2 (profile); C12.1 left at x ~773.0 |
| U3's adhesive residue (inside the window) | beige, brown-orange rim | 207-212 (rim 110-210) | 60 (rim 115-174) | 30 (rim 16-27) | rgb ~214/216/165 | (150, 300); (220, 380); rim at x ~294-296 (y 306) |
| silk ink | light cyan-white, blobby (spread) | 218-231 | 47-56 | 91-93 | rgb ~188/236/239, g-r ~45-50 | R25 (707.5, 13) 223; C27 (852.8, 13) 225; "D" (1050.5, 38) 220; date "1" (1010, 60) 220; "3321" (1067, 140) 221; triangle (1063, 113) 218; UL (905, 105) 218; "P" (1009, 15) 231 |
| tented via | cream ring (mask over copper), dark hole with a brownish dip d ~9-10 | ring as mask over copper | | | | VCE004 (850.8, 106.0); VCW009 (724.7, 106.4); VCE014 (905.9, 232.7) |
| board end bands (no mask) | olive | | | | g-r 20-29 | x 0-4.5 at y 250; x 1366-1372 at y 200-300 (item 2f) |
| outside the board | black | ~46 | | | | (685, -3) |

Compare-tool hints: mask edge = first rising crossing of **g - r 50** from the opening outwards into mask over
laminate (s 130 reads ~0.5 further out). Where an opening edge lies on copper use gray falling below ~205-215 (silver
-> mask over copper). **Silk and g - r**: silk reads g - r 45-50, i.e. like mask on that criterion; tell silk by gray
(218-231 vs mask <= ~190) and s (47-56 vs silver 3-39). Mask over copper can reach gray 190-205 in spots (light
reflections), so a silk threshold of ~205-212 is needed on copper areas.

## 1. Mask openings per land type

Raw side = opening edge minus drawn land edge, outward positive (median of the agreeing profiles; command: batched
profiles, F.Mask, g - r 50 / s 130). Pair values ex = (L + R) / 2, ey = (T + B) / 2 are free of the mask shift.
Offset = (R - L) / 2, (B - T) / 2.

### 1a. 0402 lands (P39: C7 C12 C13 C22 C25 C27 R22 R25 R26; P40: C14 L6 L7 L27), drawn 18.95 x 18.95

| land | L | R | T | B | ex | ey | ex / ey (s 130) | offset (g-r) |
|---|---|---|---|---|---|---|---|---|
| C7.1 | 3.95 | 2.98 | -- | 1.84 | 3.47 | | 3.63 / | (-0.48, ) |
| C7.2 | 3.73 | 2.56 | -- | 1.73 | 3.15 | | 3.53 / | (-0.59, ) |
| C12.1 | 3.50 | 2.37 | 3.73 | 1.78 | 2.93 | 2.75 | -- / 3.32 | (-0.56, -0.97) |
| C12.2 | 3.20 | 2.67 | 3.70 | 1.99 | 2.94 | 2.85 | -- / (4.02, B side doubtful) | (-0.27, -0.86) |
| C13.1 | 3.52 | -- | 3.63 | 1.35 | | 2.49 | / 3.41 | (, -1.14) |
| C13.2 | 3.57 | 1.96 | 3.37 | 2.50 | 2.76 | 2.93 | 3.36 / 3.63 | (-0.81, -0.43) |
| C22.1 | -- | 2.17 | 3.40 | -- | | | | |
| C22.2 | 3.12 | 1.90 | 3.81 | -- | 2.51 | | 3.44 / | (-0.61, ) |
| C25.1 | -- | -- | 3.90 | -- | | | | |
| C25.2 | 3.80 | -- | 3.47 | 1.71 | | 2.59 | / 3.08 | (, -0.88) |
| C27.1 | -- | -- | 3.95 | -- | | | | |
| C27.2 | 3.84 | 2.65 | -- | 1.60 | 3.24 | | 3.60 / | (-0.60, ) |
| R22.1 | -- | -- | 3.80 | -- | | | | |
| R22.2 | 3.75 | 1.93 | -- | 1.62 | 2.84 | | | (-0.91, ) |
| R25.1 | -- | 2.38 | 3.33 | 1.82 | | 2.58 | / 3.18 | (, -0.76) |
| R25.2 | 3.16 | 2.70 | 3.34 | 2.07 | 2.93 | 2.70 | / 3.19 | (-0.23, -0.64) |
| R26.1 | 3.76 | -- | 4.34 | 1.52 | | 2.93 | / 3.50 | (, -1.41) |
| R26.2 | 3.32 | 2.54 | 4.55 | 1.46 | 2.93 | 3.01 | 3.35 / 3.45 | (-0.39, -1.54) |
| C14.1 | 3.63 | -- | (4.3-8.5, item 6) | -- | | | | |
| C14.2 | 3.52 | 2.94 | 4.15 | -- | 3.23 | | 3.63 / | (-0.29, ) |
| L6.1 | 3.38 | 1.82 | 3.63 | 1.81 | 2.60 | 2.72 | 3.25 / 3.56 | (-0.78, -0.91) |
| L6.2 | 3.94 | 2.29 | 4.25 | 1.83 | 3.12 | 3.04 | 3.49 / 3.26 | (-0.82, -1.21) |
| L7.1 | 3.98 | -- | 4.33 | 1.54 | | 2.94 | / 3.56 | (, -1.39) |
| L7.2 | 3.99 | 2.19 | 4.20 | 1.56 | 3.09 | 2.88 | 3.42 / 3.22 | (-0.90, -1.32) |
| L27.1 | 3.69 | -- | 5.19 (item 6) | 0.99 | | 3.09 | | (, -2.10) |
| L27.2 | 3.47 | 2.33 | 4.06 | 1.58 | 2.90 | 2.82 | 3.62 / (4.05, B doubtful) | (-0.57, -1.24) |

- **P39**: ex 2.97 (n 10, 2.51-3.47), ey 2.76 (n 9, 2.49-3.01). **P40**: ex 2.99 (n 5, 2.60-3.23), ey 2.92 (n 6, 2.72-3.09).
  **Both together: ex 2.98 (sd ~0.25, n 15), ey 2.82 (sd ~0.18, n 15), mean of both axes 2.90.** The two pitch
  groups do not differ. s 130: ex 3.48 (n 11, 3.25-3.63), ey 3.36 (n 12, 3.08-3.63).
- No 0402 opening is smaller than its land (every raw side > 0 after the shift); all openings are separate (no
  shared opening between the two lands of a part).
- Corners (45-deg ray from the drawn land corner; r from the two adjacent raw sides a, b: r = P + Q + sqrt(2PQ), P =
  a - u, Q = b - u, u = t / sqrt2; only corners with a ~ b): C12.1 TL 3.04, C12.2 TL 3.04, C12.2 TR 2.82, R26.2 TL
  2.74, L6.1 TL 2.32, C13.2 TL 2.03 -> **rounded, r ~2.0-3.0 (mean ~2.7)**; on the zoom-12 crops the opening corners
  look round with r ~2-3.

### 1b. Other land types

| land | drawn | L | R | T | B | ex | ey | s 130 ex / ey |
|---|---|---|---|---|---|---|---|---|
| U5.1 | 16.15 x 32.4 | 3.60 | 2.42 | 4.54 | 2.24 | 3.01 | 3.39 | 3.53 / 3.60 |
| U5.2 | | 4.22 | 3.84 | 5.09 | 2.92 | 4.03 | 4.01 | 4.55 / 4.31 |
| U5.3 | | 4.16 | 3.77 | -- | 2.41 | 3.96 | | 4.58 / |
| U5.4 | | 4.52 | 4.19 | -- | 2.27 | 4.36 | | 4.58 / |
| U5.5 | | 3.88 | 3.05 | 3.51 | 1.79 | 3.47 | 2.65 | 4.24 / |
| U5.6 | | 4.09 | 3.43 | 5.00 | 2.22 | 3.76 | 3.61 | 4.46 / 4.07 |
| U5.7 | | 4.43 | 3.35 | 4.63 | 2.20 | 3.89 | 3.42 | 4.31 / 4.07 |
| U5.8 | | 4.24 | 2.96 | 4.51 | 2.17 | 3.60 | 3.34 | 4.50 / 4.01 |
| J2.1 | 11.53 x 36.47 | 2.77 | 1.05 | 3.65 | -- | 1.91 | | 2.67 / |
| J2.2 | | 1.92 | 1.16 | 3.84 | -- | 1.54 | | 2.22 / |
| J2.3 | | 2.10 | 0.94 | 3.97 | -- | 1.52 | | 2.37 / |
| J2.4 | | 1.55 | 1.58 | 4.18 | -- | 1.56 | | 2.30 / |
| J2.5 | | 2.23 | 2.57 | -- | -- | 2.40 | | |
| J2 tab left | 19.7 x 39.3 | 3.04 | 1.55 | 3.04 | 0.75 | 2.29 | 1.90 | 3.21 / 2.66 |
| J2 tab right | | 3.49 | 2.70 | 3.36 | 1.24 | 3.09 | 2.30 | 3.62 / |

- **U5 (WSON8)**: ex 3.76 (n 8, 3.01-4.36), ey 3.40 (n 6, 2.65-4.01) -> **~3.6 per side**, clearly more than the
  0402s (s 130: 4.34 / 4.01). U5.1 and U5.5 read smaller (3.0 / 3.5). **Corners strongly rounded**: on the 45-deg ray
  from the drawn land corner the mask starts only 0.46-0.95 mil out at U5.2 / U5.4 / U5.6 / U5.7 bottom corners
  (a sharp corner would give 3.1-4.1); the rounded-rect model gives r ~8-10, the zoom-14 crop of U5.7 shows bottom /
  top corners of r ~5-6 (doubtful: the drafter should look at U5.7 (696.6, 218) at zoom 14).
- **J2 contacts**: ex 1.52-1.91 (J2.1-J2.4, mean 1.63), J2.5 2.40 -> **~1.6 per side in x** (s 130: 2.22-2.67,
  mean 2.39). Top ends: raw T 3.65-4.18, i.e. ~2.5-3.0 after the ~1.1 upward mask shift. The bottom ends lie on
  copper (traces and the J2.1 / J2.5 necks to VCE014 / VCE015 run on under the mask): the openings end at the land
  ends (y ~221-222 on the photo).
- **J2 tabs**: ex 2.29 / 3.09, ey 1.90 / 2.30 -> ~2.7 x, ~2.1 y (s 130: 3.21-3.62 / 2.66).
- **U3, U1**: no per-land openings: U3's 23 lands lie in U3's large window, U1's five lands in one rectangle (item 2).
- **Webs** (mask plateaus g - r >= 50 across the gap): J2.1|J2.2 5.49 / 6.08 (y 195 / 205), J2.2|J2.3 4.85,
  J2.3|J2.4 4.91 / 4.79, J2.4|J2.5 4.70 / 4.91 -> **narrowest webs on the top: J2's, 4.7-4.9**; J2.5 - right tab
  6.88; the 0402 column C12 / R26 / L7 / C13 / L6 (vertical webs between neighbouring parts, x 780 / 830): 9.4-11.4;
  U5.6|U5.7 12.9; C7.1|C7.2 13.35.
- **Lands next to vias**: no opening is trimmed round a via. J2.1-VCE014, J2.5-VCE015, C27.1-VCE001 (crops): the
  link / neck runs under the mask, the opening ends at the land, the via ring is tented.

### 1c. Round openings (72 rays from the drawn pad centre, g - r 50; s 130 beside)

| pad | drawn d | opening d | expansion | centre offset | s 130 d / exp |
|---|---|---|---|---|---|
| H1 | 96.93 | 102.94 | 3.00 | (-0.47, -1.25) | 102.98 / 3.03 |
| H2 | 96.93 | 103.19 | 3.13 | (-0.47, -1.28) | 104.26 / 3.66 |
| H3 | 96.93 | 103.23 | 3.15 | (-0.33, -1.27) | 104.48 / 3.77 |
| H4 (left half, rays 95-265 deg) | 56.73 | 63.03 | 3.15 | (-0.58, -1.33) | 64.54 / 3.90 |
| H5 (left half) | 56.73 | 62.93 | 3.10 | (-0.50, -0.85) | 65.33 / 4.30 |
| TH1 | 61.23 | 66.67 | 2.72 | (-0.50, -1.18) | 68.92 / 3.85 |
| TH2 | 61.23 | 66.55 | 2.66 | (-0.71, -1.04) | 66.86 / 2.82 |
| FID1 | 28.34 | 34.57 | 3.11 | (-0.66, -1.17) | 34.76 / 3.21 |
| FID2 | 28.34 | 35.01 | 3.34 | (-0.78, -0.99) | 36.34 / 4.00 |
| FID3 | 28.34 | 35.10 | 3.38 | (-0.60, -1.27) | 36.70 / 4.18 |

Fit rms 0.09-0.20 (g - r), 0.14-0.49 (s). Each opening is round and lies inside the pad's own copper clearance: the
bare-laminate ring shows inside it, mask over the outer part of the clearance (H1: silver ring to r 48.5, dark ring to
~51.5, teal mask to the pour edge ~56). H4 / H5 openings merge with U3's window on their right sides.

### 1d. Mask shift seen on this photo (for `rgm`'s cross-check, not a decision)

Pairs (g - r): x offsets -0.23..-0.91 (0402 mean -0.59), y -0.43..-2.10 (0402 mean ~-1.1); round openings
(-0.33..-0.78, -0.85..-1.33). F.Mask@3Top2 gives the same offsets within 0.05.

## 2. Shared windows and other openings

### 2a. U3's large window (one opening for the large copper under U3 AND the 23-land row)

There is **no mask between U3's large copper area and the fine-land row**: one window (crops `u3win_*`, `u3w_*`).
Edges measured on F.Mask (photo coordinates, +-2-3 before registration):

| edge | measurement | result |
|---|---|---|
| top (x 135-325) | `edgeline` gray 205, x 140-300, 17 points | y 175.50 at x 224, direction 0.21 deg, rms 0.06 (y 175.2 at x 135, 175.9 at x 325) |
| top-left short top (x 61-98) | `edgeline` gray 205, 8 points | y 143.19, direction 0.16 deg, rms 0.07 |
| top-left diagonal | `edgeline` gray 205, 20 points (100, 147)-(132, 173) | through (116.51, 159.34), **direction 41.0 deg** (not 45), rms 0.10 |
| top-left side | `edgeline` gray 205, 9 points (61.5, 144)-(57, 166) | through (58.16, 154.0), **direction 105.4 deg** (15 deg off vertical), rms 0.09; ends at the H4 opening ~(54.6, 169) |
| left (between H4 and H5) | `edgeline` gray 205, y 235-340, 11 points; profiles y 240-335 | x **59.2** (58.8-59.2), rms 0.5 |
| right (along the land row) | `edgeline` h 60 between the lands, y 205-410, 20 points | x **325.17**, direction -89.8 deg, rms 0.28 |
| bottom-right chamfer | profiles (322.5, 405) / (324, 405) down, (318, 417) / (316, 421) right, g - r | 45-deg chamfer x + y ~735.85 from (325.17, ~410.7) to (321.4, ~414.5); then x **321.4** down to the bottom edge |
| bottom (x 135-321) | profiles x 170 / 200 / 230 / 305 / 315 (gray 205): 424.51 / 424.27 / 424.77 / 424.90 / 425.06; `edgeline` rms 1.1 (residue edge noise) | y **~424.6** |
| bottom-left lobe, right side | profiles (gray 205 / 215) | x 132.9 (y 430), 131.5 (435), 129.9 (445): tilted ~12 deg; meets the bottom edge at ~(134, 426) |
| bottom-left lobe, bottom | profiles down (gray 205) | (90, 444.6), (100, 447.3), (110, 447.5), (120, 448.1), (~127, 448.3); by eye on the zoom-11 crop (80, ~441), (70, ~436.5), (65, ~432) (+-1.5) |
| bottom-left lobe, left side | profiles left (gray 215) | (61.0, 425), (59.3, 420), (57.6, 415): slope dx/dy 0.34; up to the H5 opening at ~(54.6, 406.8) |

Outline as corner points (photo coordinates; going clockwise from the top-left):
(61.15, 143.19) - (97.95, 143.19) - 41-deg edge - (134.7, 175.2) - top edge - (325.17, 175.9) - (325.17, 410.7) -
chamfer - (321.4, 414.5) - (321.4, 424.6) - bottom edge - (~134, 424.6..426.2) - lobe right side (133.0, 428) ...
(129.6, 448.2) - lobe bottom (120, 448.1) (110, 447.5) (100, 447.3) (90, 444.6) (80, ~441) (70, ~436.5) (65, ~432) -
(61.0, 425) - (57.6, 415) - H5's opening circle (d 62.9, centre ~(44.3, 377.0) on the photo) from ~(54.6, 406.8)
round its left side to (59.2, ~349.3) - left edge x 59.2 - (59.2, ~227.3) - H4's opening circle (d 63.0, centre
~(44.6, 199.4)) round its left side to ~(54.6, 169) - the 105-deg side - back to (61.15, 143.19). Corners look
sharp at the crop zooms except the lobe's curved bottom. The lobe's bottom is **not** concentric with the board's
bottom-left arc (distance to the arc centre (150.25, 321.76): 136.8 at x 90, 129.9 at x 120); it runs 4-6 mil inside
the F.Cu pour edge, with a band of mask over copper (light grey-green) between them.

Inside the window: silver finish on the pour copper (a band ~6-10 wide all round the residue: top y ~176-186, left
x ~59-93, bottom y ~420-426 and the lobe), U3's beige adhesive residue (x ~93-293, y ~183-418 on the photo, brown rim,
lighter blobs), the H4 / H5 silver rings with their dark laminate clearance rings, the copper edge strip x ~295.6-298.4
(silver), the bare-laminate slot x ~299-307 (brown-black) and the 23 silver lands with their trace stubs to x ~325
(the traces go on under the mask from x 325.2). Land 1 (y 202) lies 26.5 below the top edge, land 23 (410) 14.6 above
the bottom edge.

### 2b. U1's opening

One rectangle round all five U1 lands (crop `u1win`): left x 1181.52 / 1181.56 / 1181.70 (y 322 / 330 / 372; g - r;
1183.4-1184.1 at y 345-355, doubtful), right x 1226.03 / 1226.39 (y 322 / 330) and 1227.20-1227.28 (y 345-372),
top y ~317 (silver -> mask over copper, gray 215: 316.5-318.4 at x 1188-1220), bottom y ~382 (g - r 381.9 / 383.7,
gray 380.5 / 382.9). So **~x 1181.6-1226.7 (45), y ~317-382 (65)** on the photo, corners slightly rounded (r ~2 by
eye). It contains U1.1-U1.5, the copper bar above the lands (y ~317-327, pins 3 + 4) and the starts of the necks
towards VE032 / VE033. Inside: silver on the lands, the diamond and the bar; brown-black bare laminate in the gaps
between the lands and the diamond (no mask web anywhere inside).

### 2c. N27WP

Not at (335-445, 95-140) but at **x ~322-447, y ~47-75** (letters), inside the pour's rectangular cut-out x ~319-450,
y ~44-79 (crop `n27wp2`). The letters look like mask over copper (gray 190, s 55, h 42: cream, not silver), the
cut-out like mask over laminate: **N27WP is copper text under the mask, no opening**.

### 2d. Fiducials, holes

Item 1c: FID1-3 d 34.6-35.1 (3.1-3.4 per side), H1-H3 d ~103.1 (3.0-3.15), H4 / H5 d ~63.0 (3.1, merged into U3's
window), TH1 / TH2 d 66.6 (2.7). No other test spots on the top.

### 2e. Other openings

None found besides the land openings, the two windows and the round openings. All vias look tented (cream ring,
dark hole), also where silk is printed over them.

### 2f. Board edge

Profiles outwards (g - r falling below 50 = mask ends; gray below 60 = background):
- top edge (x 300 / 700 / 1100 / 1250): mask ends at y -0.19 / 0.57 / 0.37 / 0.26 -> **mask to the edge** (outline 0).
- bottom edge (x 500 / 900 / 1100): 472.10 / 472.15 / 472.04 -> **mask to the edge** (outline 472.01).
- **right end** (y 200 / 300): mask ends at x 1365.95 / 1366.06, background from 1372.4-1372.6 -> **mask stops ~5.8
  short of the outline (1371.84)**; the band is olive (crop `edges_lr`).
- **left end** (y 250): mask ends at x 4.51 -> **~4.5 short**; olive band x ~0-4.4.
- The rounded / cut left corners were not measured.

### 2g. Damage / not design

Grinding-like scratches over the mask in the top-left pour (x 120-300, y 125-180); a thin dark scratch inside the UL
mark (912, 102.5); a lighter diagonal streak across the UL mark (reflection); a small light spot ~3 mil at ~(398, 130)
(dust or a mask void); the U5 designator worn (faint). The olive end bands (2f) may be routing damage rather than a
designed pull-back (doubtful).

## 3. Silkscreen inventory (all rot 0, reading left to right)

Ink boxes (thr 200 on mask over laminate, 205-212 on copper areas; `silk.py`-style profiles), photo coordinates:

| kind | text | ink box x | ink box y | centre | note |
|---|---|---|---|---|---|
| designator | C25 | 631.39-665.01 | 5.25-21.36 | (648.2, 13.3) | clean |
| designator | R25 | 705.99-739.34 | 5.37-21.38 | (722.7, 13.4) | clean |
| designator | C12 | 786.83-820.33 | 5.33-21.29 | (803.6, 13.3) | clean |
| designator | C27 | 850.85-884.37 | 5.14-21.28 | (867.6, 13.2) | clean |
| designator | R22 | 948.18-981.19 | 5.12-20.96 | (964.7, 13.0) | clean |
| designator | R26 | ~737-768 | ~64-83 | ~(752, 74) | blobby, printed over VCE002; legible with F.Notes |
| designator | L7 | ~841.5-862.6 | ~95-115.3 | ~(852, 105) | over VCE004; barely legible (F.Notes) |
| designator | C13 | ~843-886 | ~128-150 | ~(864, 139) | over VCE007 / VCE008; blobby |
| designator | L6 | ~843-869 | ~168-190 | ~(856, 179) | blobby |
| designator | J2 | ~875-898 | ~168-188 | ~(886, 178) | small, blobby |
| designator | C22 | ~613.2-649 | ~97-118 | ~(631, 107.5) | over VCW006 |
| designator | L27 | 1158.69-1192.77 | 226.68-~245 | (1175.7, ~236) | on mask over copper; bottom near L27.1's opening (item 6) |
| designator | C14 | 1200.19-1238.88 | 225.87-~245 | (1219.5, ~236) | on mask over copper; touches L27's "7" region |
| designator | U1 | ~1175.5-1199 | ~382-406 | ~(1187, 394) | upright; printed over VE032; pin-1 blob merged at its top-left |
| designator | C7 | ~1155-1186 | ~428-448 | ~(1170, 438) | "7" stem 429.75-447.08 (cut x 1183.5) |
| designator | U3 | 304.45-327.31 | 427.28-441.67 | (315.9, 434.5) | **top clipped straight** at y 427.3 = 2.7 below the window's bottom edge |
| designator | U5 | ~604-632 | ~444-457.5 | ~(618, 451) | worn / faint; F.Notes puts "U5" at (608-631, 448-463): doubtful |
| pin-1 dot | U5 | | | (623.05, 432.64) | filled, **d 11.38** (72-ray fit, rms 0.18); left of U5.1 on its row |
| pin-1 dot | J2 | | | (879.62, 192.76) | filled, **d 11.35** (56/72 rays: merged with the J2 text above); left of J2.1 |
| pin-1 dot | U1 | | | ~(1177, 384) | ink blob at the top-left of "U1" (the F.Notes pin-1 dot sits on it), merged: not measured |
| mark | circle round VCW009 (RESET_N) | | | (724.67, 104.08) | inner ink d 34.42, outer d 43.56 -> centre-line d ~39.0, **line 4.57** (ink); not at (735, 155) as the brief guessed |
| board text | PN 714 | 1006.53-1076.25 | 6.91-25.00 | | all characters legible |
| board text | Rev D | 1006.73-1062.32 | ~27.6-46.2 | | legible |
| board text | 17 Apr 2017 | 1005.34-1140.53 | 48.74-67.55 (p to ~72) | | legible; "pr" partly over a via at (1077, 66) |
| fab mark | UL, JK1, triangle, 94V-0, 3321 | | | | item 5b |

- **No printed designator**: TH1, TH2, FID1, FID2, FID3, H1-H5. No "TP6" text found on the top side.
- **No part outlines on the top side** (no body outline for U3, U5, J2, U1 or the 0402s; U3's body shows only as the
  window / adhesive residue). Part marks = the U5 / J2 dots and U1's merged blob.

## 4. Silkscreen sizes

### 4a. Designators

The five top-row designators sit on mask over laminate (clean background); the others sit on mask over copper or
over vias, where the cream background moves the threshold crossing outwards (L27 / C14 / C7 read 17-19 tall at thr
205-212) or are blobby / clipped. The top row is the reference.

| text | ink h (thr 200) | ink h (thr 160 = 50 % ink / mask) | string length (thr 200 / 160) | strokes (thr 200, horizontal plateaus at 1/4, 1/2, 3/4 height) |
|---|---|---|---|---|
| C25 | 16.10 | 16.75 | 33.61 / 34.21 | 4.5, 5.0 |
| R25 | 16.01 | (17.49, bottom spoiled) | 33.35 / 34.04 | 4.5 |
| C12 | 15.96 | -- | 33.50 / -- | 4.5, 4.5, 4.2 |
| C27 | 16.14 | -- | 33.53 / -- | 4.8, 5.0, 4.8 |
| R22 | 15.83 | 16.49 | 33.02 / 33.65 | 5.8, 4.8 |
| L27 | ~19 (on copper) | | 34.08 (thr 212) | "L" stem 4.42 (cut), 4.0-4.8 |
| C14 | ~19-20 (on copper) | | 38.7 (thr 212) | 4.0-4.5 |
| C7 | "7" 17.33 (cut x 1183.5) | | | "7" stem 4.5-5.2 (thr 205) |
| U3 | 14.39 (top clipped) | | 22.86 (2 chars) | 4.0-5.0 |
| R25 / R22 "R" stems | 15.17 / 14.93 (vertical cut through the stem) | | | |

- **One designator class**: ink height **~16.0** (thr 200; **~16.6** at the 50 % point), stroke **~4.5-5.0**,
  3-character string length **~33.4** (thr 200; ~34.0 at 50 %). The characters run into each other (ink spread), so
  single advances cannot be read; use the string length (KiCad: about 2 x 0.952 w + 0.571 w + t).
- All upright (rot 0), reading left to right; U1 too (not rotated).

### 4b. Board text and lines

| line | ink box (thr 205) | cap height | stroke | left edge |
|---|---|---|---|---|
| PN 714 | x 1006.53-1076.25 (69.72), y 6.91-25.00 | 18.09 box, "P" stem 17.84 (6.98-24.82) | 4.5-5.0 | 1006.5 |
| Rev D | x 1006.73-1062.32 (55.59), y ~27.6-46.2 | "R" stem 17.46 (28.12-45.58), "D" stem 18.99 (27.06-46.05) | "D" 4.48, others 4.66 / 4.71 | 1006.7 |
| 17 Apr 2017 | x 1005.34-1140.53 (135.18), y 48.74-67.55 | "1" 18.25 (49.25-67.5), "7" 18.5 (49.0-67.5) | "1" 4.66 / 4.75, "7" 4.68 | 1005.4 |

- **Board text class**: ink height **~18.0-18.5**, stroke **~4.5-4.75**; line pitch ~21 (tops 6.9 / ~27.6 / 48.9);
  advance on the date line: "1" -> "1" 109.25 / 9 = 12.14, "7" -> "7" 109.5 / 9 = 12.17 (**~12.15**, if equal
  advances); lines left-aligned at x ~1005.4-1006.7 (the "1" flag starts 1 mil further left than "P" / "R").
- **Lines**: the only silk line on the top is the circle round VCW009: **4.57** (ink, from the inner / outer ring
  fits). The pin-1 dots d 11.35-11.4.

### 4c. Silk and openings

No silk inside any opening. The **U3 label is clipped** by a straight line 2.7 below U3's window (the fab's clipping
to the opening); the top-row designators keep 3.2-3.7 from the openings below them (ink bottom 21.0-21.4, opening tops
~24.5-25.0). Silk is **printed over tented vias** (R26, L7, C13, C22, U1 labels): the ink covers the via rings, only the
holes (d ~9-10) show through; no clipping round vias. L27 / C14: ink bottoms ~245-246 next to L27.1 / C14.1 openings
(item 6).

## 5. The main top photo

Same regions on all three photos side by side (crop `cmp3`: U1 / L27 / C14 and C12 / R26): F.Mask (5Top3) and
F.Mask@3Top2 are equally sharp and give the **same edge readings within 0.03-0.05** (15 lands, item 1 helper on both);
F.Mask@1Top is softer (blurrier edges) and differs by up to ~0.5 on single sides (some sides not measurable). Silk
legibility is the same on all three (the worn U5 label and the blobby column labels too). **Recommendation: F.Mask
(5Top3) as the main photo** for mask and silk (U3's window only there, no loss elsewhere); 3Top2 as the second reading.

### 5b. Board text and the fab's marks

- Board text: item 4b ("PN 714", "Rev D", "17 Apr 2017", every character legible).
- **UL recognized-component mark** (filled, strokes merged by the ink spread; the box measurement is spoiled by the
  adjacent traces, so read on the zoom-12 crop `ul`, +-1): extents **x ~896.5-948.5, y ~90-127.5**; outline corner
  points: (899, 90), (925, 90), a thin slit from (926.5, 90.5) down to (934.5, 111) and back up to (931.5, 90), (944, 90),
  (948, 95), (948.5, 120), (945.5, 127.5), (925.5, 127.5), a V notch up to (920.5, 115), (915, 127.5), (906, 127.5),
  (903, 113), (896.5, 106), (896.5, 94). Filled.
- **"JK1"**: ink x ~958-1016.3, y ~96.9-124.3; "1" x 1005.0-1016.25, y 97.25-123.75 (**26.5 tall**), stem **7.5-7.7**
  wide (bolder than every other text); "J" top 96.9; "J" and "K" merged (x 957-998.5). Upright.
- **Triangle**: filled, apex ~(1063, 94.75), base y ~123.25 (height ~28.5), width 18.76 at y 110 (1052.98-1071.74);
  base ~1046-1080.5 if straight-sided (crop: ~1048-1080); corners rounded by the ink.
- **"94V-0"**: x ~892.7-978.78, "0" x 962.75-978.75, y 131.3-152.9 (**21.3-21.6 tall**), stroke 4.4-4.8; "-" x
  943-961.5, y 141.5-145.75; advance ~17.5 (estimate from the string).
- **"3321"**: x 984.41-1068.33, y 125.68-154.85 (**29.0 tall**; 157.35 at the second "3" = a via ring below);
  characters start at 984.5 / 1008.0 / 1031.5 / 1058.25 (**advance 23.5**), stroke 4.0-5.2. **A different, larger
  size than "94V-0"** (29 vs 21.5), same plain stroke font and stroke.
- The silk circle round the RESET_N via VCW009 (item 3) looks like the designer's (marks a probe point), not a fab mark
  (doubtful). Nothing else looks like a fab mark.

## Proposed values (for the orchestrator)

- **Mask expansion (g - r edge; s 130 reads ~0.5 more)**:
  - 0402 P39 / P40: **2.9 per side** (ex 2.98 sd 0.25 n 15, ey 2.82 sd 0.18 n 15; P39 / P40 alike); corners r ~2.7
    (2.0-3.0).
  - U5 WSON8: **~3.6** (ex 3.76 n 8, ey 3.40 n 6; U5.1 / U5.5 read 3.0-3.5); corners strongly rounded (r ~5-8,
    doubtful).
  - J2 contacts: **~1.6 in x** (1.52-1.91; J2.5 2.40), ends ~2.5-3.0 (single sides after the shift); J2 tabs ~2.7 x /
    ~2.1 y.
  - Round: H1-H3 **3.1** (d 103.1), H4 / H5 3.1 (d 63.0), TH1 / TH2 **2.7** (d 66.6), FID1-3 **3.3** (d 34.9).
  - No opening smaller than its land; no shared land openings except the two windows; narrowest webs J2's 4.7-4.9.
- **Windows**: U3's large window incl. the land row and the H4 / H5 openings (2a, corner points there); U1's rectangle
  ~x 1181.6-1226.7, y ~317-382 (2b). Both in photo coordinates: subtract the mask shift `rgm` finds.
- **Text classes** (printed ink; KiCad drawn = ink - spread):
  - designators: ink h ~16.0 (thr 200) / ~16.6 (50 %), stroke ~4.5-5.0, 3-char length ~33.4 / ~34.0, rot 0;
  - board text: ink h ~18.0-18.5, stroke ~4.5-4.75, advance ~12.15, left-aligned at x ~1005.4-1006.7, pitch ~21;
  - fab marks (F.Fab): "94V-0" h ~21.5, "3321" h ~29 (advance 23.5), "JK1" h ~26.5 (stem 7.7), stroke ~4.5.
- **Line class**: 4.57 (the circle, the only line). Pin-1 dots d 11.35-11.4.

## Silk inventory (kind, text, place, rotation)

- designator C25 (648.2, 13.3) rot 0; R25 (722.7, 13.4); C12 (803.6, 13.3); C27 (867.6, 13.2); R22 (964.7, 13.0);
  R26 ~(752, 74); L7 ~(852, 105); C13 ~(864, 139); L6 ~(856, 179); J2 ~(886, 178); C22 ~(631, 107.5);
  L27 (1175.7, ~236); C14 (1219.5, ~236); U1 ~(1187, 394); C7 ~(1170, 438); U3 (315.9, 434.5, clipped);
  U5 ~(618, 451, worn) -- all rot 0;
- hidden (no printed designator): TH1, TH2, FID1, FID2, FID3, H1, H2, H3, H4, H5;
- pin-1 dots: U5 (623.05, 432.64) d 11.38; J2 (879.62, 192.76) d 11.35; U1 ~(1177, 384) merged with its label;
- circle d ~39.0 (line 4.57) round VCW009 at (724.67, 104.08);
- board text "PN 714" / "Rev D" / "17 Apr 2017" (left x ~1006.5 / 1006.7 / 1005.4, tops 6.9 / ~27.6 / 48.9), rot 0;
- fab marks (F.Fab): UL mark (896.5-948.5, 90-127.5), "JK1" (958-1016.3, 96.9-124.3), triangle (apex (1063, 94.75),
  base y 123.25), "94V-0" (892.7-978.8, 131.3-152.9), "3321" (984.4-1068.3, 125.7-154.9), all rot 0.

## 6. What the rules would not reproduce / doubtful places

1. **U3's window** is not a land opening: a traced polygon with a 41-deg (not 45) top-left diagonal, a 15-deg slanted
   top-left side, a 45-deg chamfer and a 3.8-mil step at the bottom right ((325.17, 410.7) -> (321.4, 414.5)), and a
   lobe at the bottom left that runs 4-6 inside the pour edge (not concentric with the board-end arc); it merges with
   the round H4 / H5 openings.
2. **U1's window** (one rectangle over five lands and the bar).
3. **U5 openings** larger than the 0402s (~3.6 vs 2.9) and much rounder at the corners; U5.1 / U5.5 smaller (3.0-3.5).
4. **J2 contacts** have the smallest expansion (~1.6 in x; webs 4.7-4.9); the tabs ~2.1-2.7.
5. **L27.1 top side** reads 5.19 (others 3.6-4.6) and **C14.1's top side** scatters 4.3-8.5: their openings may run
   up towards the L27 / C14 labels (place (1175, 245), (1219, 245)); look again on a zoom-15 crop.
6. C12.2 bottom and L27.2 bottom (s 130: 3.90 / 3.40-4.05, wide scatter) left out: traces / necks there.
7. **U3 label clipped** by the window (2.7 off); **U5 label worn**; the column labels R26 / L7 / C13 / L6 / J2 and C22
   are blobs over vias, legible only with F.Notes; **U1's pin-1 dot merged** into its label.
8. **Board ends without mask**: ~4.5 (left) / ~5.8 (right) bands at the board ends, mask to the edge on the top and
   bottom edges (design pull-back or routing damage: doubtful).
9. The silk circle round VCW009: designer's mark or not (doubtful); the brief's guess (735, 155) was off.
10. Mask-over-copper brightness varies a lot (gray 112-190, up to ~205 on reflections): the compare tool will flag
    such spots as WHITE if its threshold is below ~205.
