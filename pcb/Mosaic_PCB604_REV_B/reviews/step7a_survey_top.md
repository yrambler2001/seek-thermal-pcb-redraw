# Step 7a survey, top side (F.Mask / F.Cu / F.Notes): mask openings and silkscreen

Surveyor `mst`. Report only: no decision files written. All coordinates in mil, board frame (x right, y down).
Tools: `view.py` (crops), `measure.py` (`circle`, `cut`, `edges`, `level`, `rect`), and a small helper that batches
the `measure.py` profile code at land centres I chose (7 profiles per side, from the land centre outwards, first
crossing taken). No region / contour extraction.

**How the mask edge was found.** In the gray channel the silver finish, the silk and the via rings are all bright,
so the gray `rect` / Otsu edge measures the silver (as the README warns). The HSV **saturation** channel (`--ch s`)
separates the materials well (table below): mask over bare laminate s 165-193, bare laminate inside an opening
s 60-75, silver finish s 0-30. The mask edge = the crossing at **s 125** (half way between laminate-in-opening and
mask) going outwards from the land. Limitation: mask over copper (pour, trace) has s 97-113, i.e. below 125, so
a land side where a trace or a pour runs on under the mask cannot be measured this way; those sides are marked `--`
and left out. Every per-type value below uses only free sides (mask over laminate). Edges checked on crops with
`--mark` at C21.1, U2.F6, J1.1, L2.2 and J2.3: the marks sit on the outer edge of the dark laminate band, where the
green mask starts.

## 0. Appearance table (for the compare tool)

`measure.py A level F.Mask X Y --r 0.8 --ch gray|s|r|g|b` (medians). The ring values of vias are the median of
8 spots at r 5.8 around the via centre.

| appearance | look | gray | s | other | sample points (x, y): gray / s |
|---|---|---|---|---|---|
| green mask over bare laminate | dark teal green | 85-100 | 165-193 | rgb ~40,116,107 | (91, 86) 99 / 172; (104, 72) 89 / 168; (104, 98.5) 97 / 167; (420, 660) 92 / 168 |
| mask over copper (pours, traces) | lighter yellow green | 129-145 | 97-113 | rgb ~109,169,117 | (25, 230) 129 / 107; (30, 110) 145 / 100; (520, 225) 132 / 113; (470, 560) 137 / 107 |
| opening: finished copper (land) | silver white, bluish streaks | 240-255 | 0-30 | b-g 0..+2, r 232-255 | C8.2 (104, 86) 251 / 10; C21.1 (83.6, 250.3) 247 / 22; L1.1 (201.35, 560.25) 240 / 29; J2.MP (249.7, 630) 250 / 18; X1.1 (122.9, 344.5) 251 / 5 |
| opening: bare laminate margin between land and mask edge | dark grey green band, ~0.5-4 wide | 84-145 | 60-75 | rgb ~85,122,114 | (83.6, 239.2) 110 / 75; (201.35, 597.9) 101 / 68; (386.3, 609.5) 127 / 60; (122.9, 273.6) 145 / 61; (104.185, 75.5) 84 / 65 |
| silk ink | bluish white, blobby, edges spread | 233-249 | 20-41 | r 209-235 (lower than silver), b-g -2..-24 | C21 text (29.4, 251.5) 243 / 36; U2 outline (300, 45.6) 245 / 32; X1 text (57.8, 354) 236 / 40; J1 dot (547, 359.7) 235 / 39; L3 dot (268.5, 489.8) 238 / 37; silk over pour (420, 525) 239 / 37 |
| via ring under the mask (tented) | cream / pale yellow ring, thin bright rim at r ~8-8.5, no laminate band | 195-237 | 30-55 | b-g -23..-57 (yellowish) | VU006 (390, 59.7) 215 / 45; VU051 (328.1, 224.3) 223 / 46; VU067 (484.5, 288.6) 217 / 44; VL062 (357.2, 668.2) 218 / 43; VU033 (170.7, 162.2) 213 / 45 |
| via hole, dark | dark centre | 50-125 | 60-147 | | VU067 52; VU051 67; VU072 66; VL020 105 |
| via hole, see-through | light grey green centre, colour like H1's open hole | 150-217 | 30-55 | | VU006 202; VU001 212; VU008 197; VL058 198 (H1 hole 177, rgb 130,161,158) |
| silk printed over a via ring | ring covered by ink | 237-246 | 22-39 | b-g -4..-13 | VU076 (534.3, 337.7); VL051 (507.4, 633.4); VL066 (570.4, 670.3); VL067 (505.5, 672.8) |
| via ring exposed in an opening (silver) | silver ring | 239-253 | 7-21 | b-g -3..+1 | J1 in-pad VL007 (595.1, 386.3), VL018 (545, 486.1), VL030 (595, 535.9); VU064 right half (299, 282) 242 / 21 |
| board outside | black | <60 | | | below the outline, e.g. (322, 728) |
| sanded side edge | whitish band 2-4 wide along x 0 / 645 | | low | | (3, 560), (641.5, 560) |
| damage / odd spots | pale spot on a mask web; faint light blobs | | | | J2.3/J2.4 web (328, 583-592); (47-57, 610-622) by L8.1, gray 187 / s 73; (115-120, 319-324) gray 146 / s 93 |

Compare-tool hints: silver vs silk: silver has s <= 30 and r >= ~230; silk s 31-41 and r ~209-224 (and b-g
negative). Mask edge: s 125 on a profile from the land outwards. Tented via ring vs exposed ring: b-g ~ -40 vs ~0.

## 1. Mask openings per land type

Command: batched profiles on `F.Mask --ch s --thr 125`, 7 per side, spread over the middle 60 % of each side.
"Raw side" = opening edge minus drawn land edge, outwards positive (median of the profiles that agree within 1.2).
The raw sides carry the mask-to-copper misregistration (openings sit ~1.4 higher and ~0.1 right of the lands, see
the offsets), so the **expansion per side** is taken from the opening *size*: ex = (raw L + raw R) / 2,
ey = (raw T + raw B) / 2, only where both sides of the pair are free.

### 1a. 0402 (lands 19 x 19; C8 C6 C26 C27 C21 C20 C22 C9 C10 L7 C13 L6 R2 R24 C1), 30 lands probed

| land | centre | raw L | raw R | raw T | raw B | opening (where both free) | ex | ey |
|---|---|---|---|---|---|---|---|---|
| C8.1 | (64.8, 86.5) | -- | -- | -- | 0.30 | | | |
| C8.2 | (104.2, 86.5) | 2.40 | -- | 3.70 | 0.50 | y 73.29-96.51 | | 2.10 |
| C6.1 | (64.9, 123.8) | -- | -- | 3.10 | 0.40 | | | 1.75 |
| C6.2 | (104.3, 123.8) | 2.30 | -- | 3.20 | 0.60 | | | 1.90 |
| C26.1 | (64.7, 160.3) | -- | -- | 3.00 | 0.80 | | | 1.90 |
| C26.2 | (104.1, 160.3) | 1.80 | -- | 3.10 | 0.70 | | | 1.90 |
| C27.2 | (104.2, 199.6) | 1.70 | -- | 3.70 | 0.50 | | | 2.10 |
| C21.1 | (83.6, 250.3) | 1.60 | 2.20 | 3.20 | 0.75 | 22.74 x 23.07 (x 72.52-95.27, y 237.57-260.64) | 1.90 | 1.98 |
| C20.1 | (83.6, 383.2) | -- | 2.20 | 3.40 | 0.40 | | | 1.90 |
| C20.2 | (123.0, 383.2) | 1.40 | 2.30 | 3.60 | 0.50 | 22.75 x 23.17 | 1.85 | 2.05 |
| C22.1 | (554.4, 249.8) | -- | 2.70 | 3.90 | 0.40 | | | 2.15 |
| C9.1 | (554.3, 300.25) | -- | 2.10 | 4.10 | 0.45 | | | 2.27 |
| C9.2 | (593.7, 300.25) | (13.6 pour) | -- | 3.70 | 0.30 | | | 2.00 |
| C10.1 | (554.3, 337.75) | -- | 2.10 | 4.30 | 0.40 | | | 2.35 |
| L7.2 | (239.8, 430.8) | 1.90 | 2.30 | 3.75 | 0.40 | 23.20 x 23.15 | 2.10 | 2.08 |
| C13.2 | (239.9, 469.5) | 2.00 | 1.40 | 2.70 | 0.70 | 22.78 x 22.65 | 1.70 | 1.70 |
| L6.1 | (200.3, 506.6) | 1.40 | 2.10 | 2.80 | -- | 22.51 wide | 1.75 | |
| L6.2 | (239.7, 506.6) | 1.70 | 1.20 | 2.60 | 1.30 | 21.85 x 22.98 | 1.45 | 1.95 |
| R2.1 | (498.9, 456.2) | 2.40 | 2.30 | -- | 0.40 | 24.16 wide | 2.35 | |
| R2.2 | (498.9, 495.6) | 2.20 | 2.30 | 3.70 | -- | 23.45 wide | 2.25 | |
| R24.1 | (153.4, 563.4) | -- | 2.00 | 2.50 | 0.70 | | | 1.60 |
| C1.2 | (153.3, 688.2) | 0.80 | -- | 3.00 | 0.30 | | | 1.65 |

(Other 0402 sides run into traces / pours / silk: `--`.) **0402: ex 1.92 (sd 0.28, n 8, 1.45-2.35); ey 1.96
(sd 0.20, n 18, 1.60-2.35); offset of the opening centre (+0.09, -1.40).**

### 1b. U2 BGA (lands d 13.71), all 100 balls

Command: `measure.py A circle F.Mask --at <ball> --ch s --thr 125 --rmax 14 --quiet` at all 100 ball centres.
90 fits good (rms <= 3 px, >= 75 % rays). Samples:

| ball | fitted opening centre offset | d | exp/side |
|---|---|---|---|
| A2 (186.27, 335.24) | (+0.19, -2.15) | 18.87 | 2.58 |
| A10 (186.27, 83.27) | (-0.13, -0.78) | 19.27 | 2.78 |
| C4 (249.26, 272.24) | (+0.31, -1.18) | 18.05 | 2.17 (min) |
| D6 (280.76, 209.25) | (+0.14, -1.16) | 18.37 | 2.33 |
| E1 (312.25, 366.73) | (-0.05, -1.92) | 19.58 | 2.93 (max) |
| F6 (343.75, 209.25) | (+0.18, -1.20) | 19.13 | 2.71 |
| G7 (375.24, 177.76) | (+0.27, -1.59) | 18.91 | 2.60 |
| H5 (406.74, 240.75) | (+0.49, -1.09) | 18.61 | 2.45 |
| J9 (438.24, 114.76) | (+0.09, -1.50) | 19.03 | 2.66 |
| K1 (469.73, 366.73) | (-0.02, -1.72) | 18.62 | 2.46 |
| K10 (469.73, 83.27) | (+0.37, -1.77) | 18.55 | 2.42 |

**BGA: opening d 18.84 (r 9.42, sd 0.14), exp 2.57 per side (sd 0.14, 2.17-2.93), centre offset (+0.20, -1.39).**
d 18.84 mil = 0.479 mm: NXP's recommended solder-resist opening for this package (0.48 mm, README). Round openings
(rms of the circle fits 1-3 px). Exception: **U2.E4** (fit rms 8.7 px): its opening runs on over the neck and VU064 (item 6).

### 1c. Other land types (same helper, s 125)

| land | drawn land | opening L-R x T-B | size | raw L / R / T / B | ex | ey |
|---|---|---|---|---|---|---|
| L8.1 | 54 x 45.5 | 54.86-111.85 x 577.83-627.76 | 56.99 x 49.93 | 0.60 / 2.30 / 3.60 / 0.90 | 1.45 | 2.25 |
| L8.2 | 54 x 45.5 | 54.93-112.16 x 640.23-689.59 | 57.23 x 49.36 | 0.55 / 2.70 / 3.65 / 0.20 | 1.62 | 1.93 |
| L1.1 | 34 x 30.5 | 182.67-220.97 x 541.35-576.15 | 38.29 x 34.79 | 1.70 / -- / 3.65 / 0.50 | | 2.08 |
| L1.2 | 34 x 30.5 | 182.72-220.96 x 596.37-630.30 | 38.24 x 33.93 | 1.60 / 2.60 / 3.10 / 0.30 | 2.10 | 1.70 |
| L4.1 | 34 x 30.5 | 410.36-449.15 x 541.61-577.17 | 38.79 x 35.55 | 2.40 / 2.20 / 4.80 / 0.25 | 2.30 | 2.53 |
| L4.2 | 34 x 30.5 | 410.58-449.08 x (bottom in pour) | 38.51 wide | 2.40 / 2.05 / 4.05 / -- | 2.22 | |
| X1.1 | 26.5 x 28.5 | 108.03-138.49 x 326.90-358.98 | 30.46 x 32.08 | 1.70 / 2.30 / 3.35 / 0.20 | 2.00 | 1.77 |
| X1.2 | 26.5 x 28.5 | 107.98-138.55 x 272.01-304.48 | 30.56 x 32.48 | 1.70 / 2.40 / 3.10 / 0.55 | 2.05 | 1.83 |
| X1.3 | 26.5 x 28.5 | 68.72-99.14 x 271.83-304.57 | 30.42 x 32.74 | 1.60 / 2.30 / 3.30 / 0.85 | 1.95 | 2.08 |
| X1.4 | 26.5 x 28.5 | 69.14-99.41 x 326.78-358.78 | 30.28 x 32.00 | 1.20 / 2.55 / 3.50 / 0.00 | 1.88 | 1.75 |
| J2.MP left | 19.2 x 38 | 238.06-261.62 x 606.90-649.02 | 23.57 x 42.12 | 2.00 / 2.30 / 4.10 / 0.00 | 2.15 | 2.05 |
| J2.MP right | 19.2 x 38 | 374.44-398.10 x 607.92-649.99 | 23.67 x 42.07 | 2.30 / 2.20 / 3.10 / 1.00 | 2.25 | 2.05 |
| J2.1 | 10.8 x 34 | 270.59-286.76, bottom 600.85 | 16.16 wide | 2.65 / 2.70 / -- / 1.20 | 2.68 | |
| J2.2 | 10.8 x 34 | 290.52-306.18, bottom 600.51 | 15.65 wide | 2.40 / 2.50 / -- / 0.80 | 2.45 | |
| J2.3 | 10.8 x 34 | 310.29-325.93, bottom 600.61 | 15.63 wide | 2.30 / 2.50 / -- / 0.90 | 2.40 | |
| J2.4 | 10.8 x 34 | 329.94-345.23 x 561.82-601.19 | 15.29 x 39.38 | 2.35 / 2.10 / 3.85 / 1.50 | 2.22 | 2.67 |
| J2.5 | 10.8 x 34 | 349.65-365.86 x 562.94-600.73 | 16.21 x 37.80 | 2.30 / 3.10 / 2.80 / 1.00 | 2.70 | 1.90 |
| L2.1-L2.8 | 9 x 20 | widths 13.44 / 13.12 / 13.34 / 13.04 / 13.50 / 12.97 / 13.02 / 13.13 | | L 1.90-2.50, R 1.80-2.30 | 2.17 / 2.05 / 2.15 / 2.00 / 2.20 / 1.95 / 2.00 / 2.05 | ends: see item 6 |
| L5.1-L5.8 | 20 x 9 | heights 13.34 / 12.89 / 12.93 / 13.23 / 13.32 / 13.45 / 13.28 / 13.25 | | T 3.50-4.20, B 0.10-0.80 | L5.1 2.05, L5.4 2.25 (others: traces) | 2.20 / 1.95 / 1.95 / 2.15 / 2.15 / 2.25 / 2.10 / 2.10 |
| L3.1-L3.8 | body 8 x 23.6 (+3 x 5 foot on 1/4/5/8) | widths 10.45 / 10.97 / 11.30 / 11.93 / 11.23 / 10.92 / 12.54 / 12.19 | | | body-based 1.22 / 1.48 / 1.65 / 1.97 / 1.62 / 1.46 / 2.27 / 2.10 | ends in traces |
| J1.1 (roundrect) | 19.5 x 26.5 | 534.62-556.78 x 369.40-400.75 | 22.16 x 31.35 | 0.70 / 2.00 / 4.30 / 0.60 | 1.35 | 2.45 |
| J1.2 | 18.5 x 25.94 | 584.21-607.09 x 370.74-400.82 | 22.89 x 30.08 | 1.70 / 3.00 / 3.20 / 0.65 | 2.35 | 1.93 |
| J1.3 | 18.5 x 25.94 | 533.81-556.62 x 420.44-450.83 | 22.81 x 30.39 | 2.00 / 2.30 / 3.30 / 1.15 | 2.15 | 2.22 |
| J1.4 | 18.5 x 25.94 | 583.45-606.13 x 420.85-450.85 | 22.68 x 30.00 | 2.40 / 2.00 / 2.90 / 1.00 | 2.20 | 1.95 |
| J1.5 | 18.5 x 25.94 | 534.26-556.32 x 469.87-500.09 | 22.06 x 30.22 | 1.50 / 2.00 / 4.15 / 0.20 | 1.75 | 2.18 |
| J1.7 | 18.5 x 25.94 | 533.90-556.05 x 519.78-551.33 | 22.14 x 31.55 | 1.95 / 1.75 / 4.15 / 0.90 | 1.85 | 2.53 |
| J1.9 | 18.5 x 25.94 | 533.93-555.90 x 569.82-600.31 | 21.97 x 30.49 | 1.90 / 1.60 / 4.05 / 0.50 | 1.75 | 2.27 |
| J1.10 | 18.5 x 25.94 | 582.79-605.50 x 569.91-599.87 | 22.71 x 29.96 | 3.00 / -- / 4.05 / -0.05 | | 2.00 |
| J1.6 / J1.8 (GND, spokes) | 18.5 x 25.94 | 22.24 x 28.36 / 22.20 x 28.23 | | spokes under the mask spoil T/B | | |

L3 lands at the foot level: opening 12.86 / 13.25 / 13.15 wide (cuts at (278.97, 457.5), (338.03, 480), (338.03,
457.5), `cut F.Mask --ch s --thr 125 --dark`) vs 10.5-11 along the body: the openings follow the L-shaped lands.

### 1d. Corners, mask-defined lands, shared openings, webs

**Corner shape** (shortfall of the s-125 edge along the corner bisector, r = shortfall / 0.414): rectangular
lands: nearly sharp to slightly rounded, r 0-5, typically ~2 (0402 C21.1 0 / 2.0 / 2.0 / 1.4, C20.2 0 / 3.1 / 3.4 /
1.7, L7.2 2.2 / 4.1 / 3.5 / 2.2, C13.2 2.0 / 2.5 / 4.7 / 2.0, R24.1 2.2 / 0.9 / 1.9 / 4.8; L1.1 2.0 / 3.9 / 2.7 /
2.1; L4.1 3.8 / 4.7 / 2.0 / 3.2; L8.2 3.0 / 3.7 / 2.6 / 4.3; J2.MP 1.2-4.6; X1.1 (square land) 1.4 / 2.7 / 1.2 / 2.2).
This is about the photo blur, so the openings of rectangular lands are effectively sharp-cornered or rounded by
about the expansion. Rounded lands give rounded openings: X1.2-X1.4 (land r 5) r 7.7-10.0; J1.1 (land r 6)
r 5.3-8.1; J1 ovals r 9-12.8 (oval end radius 9.25 + 2 = 11.25).

**Mask-defined lands (opening smaller than the land): none.** **Fine-pitch rows sharing one opening: none**: every
land has its own opening with a mask web.

**Narrowest mask webs** (`measure.py A cut F.Mask X Y --angle 0|90 --ch s --thr 125`, light plateaus = web):

| place | between | web widths |
|---|---|---|
| J2, x 288.6 / 308.3 / 328.0 / 347.5, y 565-600 | J2.1..J2.5 | 3.50-4.12 / 3.95-5.20 / 3.68-4.33 / 4.23-5.14 (narrowest 3.50 at (288.75, 580)) |
| L5, x 546.8 and 590.2 | L5 rows | 5.18-6.51 |
| L2, y 437 and 480 | L2 columns | 6.02-6.78 |
| L3, y 450 and 487 | L3 columns | 8.19-9.21 |
| U2 | orthogonal neighbours | 31.50 - 18.84 = ~12.7 |

The J2.3 / J2.4 web shows a pale spot at (328, 583-592) (looks worn); the web is there (crop checked).

## 2. Vias (151, all on this side) and H1

Commands: `measure.py A circle F.Mask --at <via> --ch s --thr 110 --rmax 14 --quiet` (all 151) and level samples
(hole r 1.5; ring 8 spots at r 5.8; mask 8 spots at r 11).

| via | (x, y) | circle d | centre offset | ring gray / s / b-g | hole gray | reading |
|---|---|---|---|---|---|---|
| VU001 | (170.4, 43.0) | 18.04 | (-0.05, -0.17) | 218 / 38 / -23 | 212 | tented, hole see-through |
| VU005 | (304.3, 59.3) | 17.48 | (+0.01, +0.07) | 228 / 49 / -45 | 131 | tented |
| VU006 | (390.0, 59.7) | 17.28 | (+0.21, -0.19) | 215 / 45 / -39 | 202 | tented, hole see-through |
| VU011 | (359.5, 67.0) | 17.27 | (-0.03, +0.01) | 210 / 54 / -47 | 155 | tented |
| VU022 | (486.7, 127.9) | 17.40 | (+0.18, -0.32) | 200 / 46 / -41 | 103 | tented |
| VU033 | (170.7, 162.2) | 17.29 | (-0.15, -0.08) | 213 / 45 / -39 | 102 | tented |
| VU046 | (533.9, 192.0) | 18.24 | (+0.36, -0.36) | 229 / 48 / -51 | 81 | tented |
| VU057 | (172.9, 256.1) | 18.38 | (+0.23, -0.13) | 219 / 43 / -40 | 79 | tented |
| VU061 | (583.1, 275.1) | 17.53 | (+0.07, -0.40) | 210 / 42 / -48 | 82 | tented |
| VU067 | (484.5, 288.6) | 18.01 | (-0.36, -0.12) | 217 / 44 / -41 | 52 | tented |
| VU075 | (31.7, 341.8) | 17.30 | (-0.12, -0.60) | 207 / 47 / -44 | 94 | tented |
| VU078 | (171.1, 349.8) | 18.27 | (-0.12, -0.39) | 212 / 38 / -34 | 89 | tented |
| VL003 | (453.7, 381.1) | 17.39 | (+0.05, -0.15) | 215 / 47 / -40 | 126 | tented |
| VL033 | (262.2, 553.6) | 17.69 | (+0.09, -0.26) | 213 / 45 / -37 | 108 | tented |
| VL041 | (37.7, 594.6) | 17.44 | (-0.05, -0.60) | 209 / 49 / -45 | 97 | tented |
| VL043 | (525.2, 603.2) | 18.11 | (-0.48, -0.40) | 209 / 46 / -42 | 168 | tented, hole see-through |
| VL057 | (289.5, 651.1) | 18.29 | (+0.04, -0.12) | 231 / 44 / -38 | 159 | tented |
| VL062 | (357.2, 668.2) | 18.24 | (-0.10, -0.23) | 218 / 43 / -43 | 126 | tented |
| VL065 | (428.0, 667.8) | 18.35 | (-0.43, -0.39) | 220 / 51 / -48 | 162 | tented |
| VL068 | (171.9, 680.5) | 19.01 | (-0.03, -0.55) | 213 / 54 / -46 | 123 | tented |
| **VU064** | (303.8, 282.4) | (17.63, cream half) | | 245 / 27 / -17; right half silver (299, 282) 242 / 21 | 169 | **open: inside U2.E4's opening (item 6)** |
| VU076 | (534.3, 337.7) | | | 237 / 39 / -13 | 91 | tented, silk (C10) printed over the ring |
| VL024 | (278.8, 509.7) | fit fails (silk) | | 208 / 38 / -29 | 104 | tented, ring clear inside the L3 text blob |
| J1 in-pad VL006 VL007 VL016-VL019 VL029 VL030 VL039 VL040 | in J1.1-J1.10 | | | 239-253 / 7-19 / -3..+1 | 86-254 | inside the J1 land openings (silver) |

Statistics: 66 good ring-size fits: boundary d 17.71 (sd 0.35, 16.97-18.38), centred on the via (mean offset
0.00, -0.20). Ring colour cream (b-g -23 .. -57) at 132 of 151; the whitish ones are the 10 J1 in-pad vias, VU064,
and vias under silk (VU031, VU048 near the C26 / C27 texts, VU076 (C10), VL001 (C20), VL008 (U2 outline),
VL051 / VL066 / VL067 (board text)).

**Reading: the vias are tented on this side** (mask over the ring), except VU064 and the J1 in-pad vias. Evidence:
(a) no bare-laminate band around any ring: profiles from VU067 outwards (`--ch s`, 4 directions) go straight from
the ring (s 25-60) into mask (s 146-190) at r 8.75-8.9 in every direction, while every land opening has a dark
laminate band and is shifted ~1.4 up (an opening of ring + 2 would leave a ~3.4 band at the top); (b) the ring
looks cream (b-g ~ -40), the exposed copper of the lands silver (b-g ~ 0); (c) VU064, the one via that lies in an
opening, shows a silver half and a cream half; (d) silk is printed over rings (VU076, VL008, board-text vias). The
boundary at d ~17.7 is the copper ring seen through the thin mask (F.Cu reads the ring 16.0 + blur). (The README's
step-2 note "vias on top are not tented" disagrees: I read cream rings as covered.) The boundary being centred on
the via is consistent but not independent evidence (the F.Mask registration was fitted on the via rings).

**Holes**: not plugged with opaque fill. 94 of 151 holes are dark (gray < 125), the others see-through light
grey-green like H1's open hole (e.g. VU001 212, VU006 202, VU008 197, VL058 198, VL051 217). Whether a thin mask
film spans the dark holes cannot be told. J1 in-pad holes partly bright (VL030 254, VL039 248, VL019 237, VL007 /
VL018 225): possibly filled with finish / solder.

**H1** (pad d 138.76 on F.Cu, `circle F.Cu`, centre (97.30, 480.86)): opening `circle F.Mask 97.25 480.9 --ch s
--thr 125 --rmax 90` -> **d 144.04**, centre (97.49, 480.20), rms 3.2 px, 51/72 rays; radial `edges --ch s --thr 90`
at 8 angles: r 69.3-73.2 (mean 71.3 -> d 142.6; larger at 0 deg (spoke) and 270 deg, smaller at 90 deg, as the
-0.7 y shift predicts). **H1 opening d ~143-144 = pad + 2.0-2.6 per side**; the hole is open.

## 3. Other openings, board edge, damage

- **No other openings** (no bare copper spots, test pads, fiducials) found on the four quadrant views at 2.4 px/mil
  and the zoomed crops: every silver area is a land, a J1 in-pad via, H1, or the U2.E4 / VU064 opening.
- **Board edge: the mask runs to the edge** (no pull-back measurable). `edges F.Mask --ch s --thr 110` (mask end)
  vs `--thr 60` gray (board end): top x 150 / 322 / 480: 2.05 / 1.17 / 1.08 vs 2.13 / 1.26 / 0.69; bottom: 722.47 /
  723.83 / 724.50 vs 722.74 / 724.04 / 725.45; right y 560: 641.44 vs 642.05. The left and right (break-off,
  sanded) edges show a whitish worn band 2-4 wide (left y 560: s-end 3.31 vs edge -0.67) and mouse-bite bumps at
  y ~279-444 (panel features).
- **Damage / odd spots** (not design): pale spot on the J2.3 / J2.4 web (328, 583-592); faint light blob
  (47-57, 610-622) at the L8.1 opening (gray 187 / s 73, paler than silk: thin silk splash or mask damage); faint
  blob (115-120, 319-324) (gray 146 / s 93). Silk partly worn / smeared: see item 4 (doubtful designators).

## 4. Silkscreen inventory

Text boxes are the ink extents (`edges` / batched segments, gray thr 190, some with `--ch b --thr 238`), +-2.
All texts read left to right, rotation 0 (none rotated, none mirrored). Checked against F.Notes (red labels sit on
each of these blobs).

**Designators**

| text | ink box x | ink box y | centre | note |
|---|---|---|---|---|
| C8 | 12.8 - ~47 | 74.8 - 95.7 | (~30, 85.3) | left of C8.1; VU012 between text and land |
| C6 | 13.7 - ~44 | 112.3 - 131.6 | (~29, 122.0) | left of C6.1 |
| C26 | 11.1 - 49.8 | 147.9 - 167.6 | (30.5, 157.8) | covers VU031's ring partly |
| C27 | 12.3 - ~45 | 190.6 - 208.0 | (~28.6, 199.3) | covers VU048's ring partly |
| C21 | 26.5 - 64.3 | 239.2 - 257.7 | (45.4, 248.5) | clean, legible |
| X1 | 35.5 - 60.0 | 345.3 - 362.2 | (47.8, 353.8) | legible |
| C20 | 27.7 - ~70.9 | 372.6 - 391.2 | (49.3, 381.9) | the "0" sits around VL001 |
| U2 | 124.3 - 151.5 | 395 - 412.6 | (137.9, 403.8) | legible; touches the U2 outline's lower-left corner |
| L7 | 161.6 - ~186 | ~407 - ~431.5 | (~174, 419) | merges with a blob above (163-178, 406-418) |
| C13 | 166.3 - ~197 | 442.4 - ~459 | (~181.5, 451) | right end above the C13.1 opening |
| L6 | 166.1 - 189.4 | 506.6 - 523.4 | (177.8, 515.0) | |
| L1 | ~203 - 227 | ~513 - 537 | (~215, 525) | **doubtful**: faint blob over the GND pour finger |
| L3 | 267.9 - 293.3 | ~500 - 521.3 | (280.6, ~511) | around VL024 (ring left clear) |
| J2 | 241.7 - ~266 | ~557.7 - 582 | (~254, 570) | |
| R24 | 100.6 - ~140 | 553.6 - 572.1 | (120.3, 562.9) | legible |
| L8 | ~50 - 76 | 555.6 - 574.4 | (~63, 565) | broken / smeared |
| C1 | ~114 - 146 | ~639 - 660 | (~130, 650) | **doubtful** shape, between VL049 and VL058 |
| L2 | ~342 - 368 | ~403 - 425 | (~355, 414) | **illegible**, merged with the U2 outline bottom line |
| R2 | 485.7 - 513.1 | 419.0 - 437.8 | (499.4, 428.4) | VL015 ring clear inside it |
| L4 | 417.8 - ~443 | 518 - 534 | (~430, 526) | faint, on the pour |
| J1 | 516.3 - 531.7 | 359.4 - 378.0 | (524.0, 368.7) | |
| C10 | ~509 - 541 | 328.5 - 346 | (~525, 337) | printed over VU076's ring |
| C9 | ~505 - 533 | 287.6 - 306.7 | (~519, 297) | VU069 ring inside |
| C22 | ~501 - 543 | ~235 - 260 | (~522, 248) | **doubtful**: merges with the U2 outline's right line |
| L5 | ~505 - 536 | ~83 - 106 | (~521, 95) | **doubtful** shape; VU018 inside |

**Parts with no printed designator: H1 only.** Every other top part (U2, J1, J2, L3, L2, L5, X1, L1, L4, L8, C8,
C6, C26, C27, C21, C20, C22, C9, C10, L7, C13, L6, R2, R24, C1) has an ink blob where F.Notes puts its label;
L1, L2, C22, C1, L5 and L8 are not legible on the mask photo (identified by place and F.Notes only).

**Outlines and marks**

| kind | place | size |
|---|---|---|
| U2 body outline, closed rectangle | centrelines x 152.87 / 507.33, y 45.58 / 399.46 (`cut F.Mask --thr 190` at 5 spots per side) | 354.5 x 353.9 (= 9.0 x 9.0 mm body); centre (330.1, 222.5), i.e. (+2.1, -2.5) from U2 (328, 225) |
| U2 pin-1 dot | centre (142.96, 368.71) (`circle --thr 190`) | d 7.15; outside the outline's lower-left corner, level with row 1 (A1 at (186.27, 366.73)) |
| L3 pin-1 dot | (268.48, 489.76) | d 7.36; left of L3.1 |
| J1 pin-1 dot | (547.01, 359.72) | d 7.42; above J1.1 |
| small blob below X1.2 | (121-129, 304-312) | silk-like (gray 202 / s 50); purpose unclear (X1 pin-1 is X1.1 per F.Notes) |
| no outlines for the passives, J1, J2, X1, L3, L2, L5 | | |

**Board text** (lower right, x 462.8-602, y 622.6-688.4), three lines, blobby:
line 1 x ~463-556, y ~623-643; line 2 x ~463-531, y ~645-669; line 3 x ~464-602, y ~666-688. Only line 3 is
partly legible: it looks like a date: first two characters probably "16", last four probably "2016"
(x ~545-602), the 2-3 characters between (x ~492-535) illegible. Lines 1 and 2 are illegible (letters merged).
Vias VL051, VL066, VL067 lie under the text (rings covered). No logos.

## 5. Silkscreen sizes

Stroke widths: `measure.py A cut F.Mask X Y --angle 0 --len 6 --thr 190` across vertical strokes (ink spreads, so
these are ink widths):

| text | stroke cut at | stroke | ink cap height (segments) | ink width | width / n |
|---|---|---|---|---|---|
| C21 | C (29.4, 248); "1" (62.2, 248) | 4.41; 4.30 | 18.0 / 17.9 / 18.4 (x 31 / 61 / 47) | 37.8 | 12.6 |
| X1 | "1" (57.8, 354) | 4.08 | 16.7 ("1"), X 14.2-15.7 | 24.5 | 12.3 |
| U2 | "U" (126.5, 403) | 4.28 | 14.8 ("U" x 127), 19.6 ("2" x 146) | 27.2 | 13.6 |
| C8 | C (15.2, 86) | 4.78 | 20.9 / 19.5 (x 34 / 38) | ~34 | |
| C6 | C (16, 121) | 4.89 | 19.3 | ~31 | |
| C26 | segment y 159 | 5.6 | 19.7 | 38.7 | 12.9 |
| C27 | segments y 196 / 202 | 5.7-5.8 | 17.4 | ~33 | |
| C20 | C top / bottom (x 34), stem (y 382) | 4.9 / 4.9 / 4.6 | 18.6 | ~43 | ~14.4 |
| L7 | L (164, 425) | 4.76 | ~23 (doubtful, merged blob) | | |
| L6 | (168.2, 515) | 4.54 | 16.8 | 23.3 | 11.7 |
| J1 | (519.5, 370) | 5.34 | 15.0 / 17.4 | 15.4 | |
| R24 | | | 17.5 / 18.5 | ~39 | 13.2 |
| R2 | R stem y 434 | 4.3 | 16.3 / 18.6 | 27.4 | 13.7 |
| J2 | segment y 571 | 5.4 | 18.2 | ~24 | 12.1 |
| L3 | L stem segments | 5.0-5.8 | 16.8 | 25.4 | 12.7 |
| C10 / C9 | | | 14.6-16.7 / 15.4-19.1 | | |

Left-edge distances where readable: C21 "C" -> "2" 10.5; C20 "C" -> "2" 10.4; L6 "L" -> "6" 12.3.

**One designator size class**: ink cap height ~18.0 (14 texts, 16.2-20.2), ink stroke ~4.6 (cuts 4.08-5.34,
segments up to 5.8), so the stroke-centreline height is about 18.0 - 4.6 = ~13.4; character pitch ~10.5-13.5
(ink width / n ~12-14). All horizontal, reading left to right.

**Board text class** (bigger / bolder): ink height ~20-22 (line 3: 666.0-688.2 at x 555, 666.6-687.2 at x 470),
stroke 5.26 / 6.31 / 7.10 (cuts at (469, 680), (588.97, 680), (466.86, 632)), line pitch ~22 (line centres ~633,
~656, ~677), character pitch ~14-15 on line 3.

**Line widths** (U2 outline, `cut --thr 190`, 19 spots): top 5.38 / 5.96 / 5.95 / 5.87 (one 8.28 at x 200);
left 5.72 / 5.24 / 5.50 / 5.59 (7.48 at y 380); right 5.62 / 6.44 / 5.89 (8.55 at y 300); bottom 7.11 / 7.06 /
7.61 / 6.95 / 7.27 (over traces); blue-channel cuts (`--ch b --thr 238`) 4.1-6.1. **One line class, ink ~5.2-6.4
(bottom side 7.0-7.6).** Pin-1 dots d 7.15 / 7.36 / 7.42.

**Silk vs openings**: no silk ink inside any land opening (the silver is clean everywhere). Where text comes close
to an opening it stops 0-3 short: R24 "4" right edge ~139.5 vs R24.1 opening 142.2 (2.7); L7 reaches the top-left
corner of the L7.1 opening at ~(189, 420) (~0). At vias the ink is mixed: printed over the ring at VU076, VU031,
VU048, VL001, VL008 (U2 outline), VL051 / VL066 / VL067 (board text); but the ring stays clear (ink stops at
r ~8-8.5, profiles `--ch b`) inside the texts of L3 (VL024), R2 (VL015), C22 (VU055), L5 (VU018), C9 (VU069).

## 6. Things the general rules would not reproduce

1. **U2.E4 + VU064 one opening**: E4's opening runs down over the neck to the via and over the via's right half
   (neck (307, 277) silver: gray 253 / s 6; via half (299, 282) gray 242 / s 21; left half of the ring cream). The
   only via on this side that is not tented. Opening ~13.7 wide across the neck (`cut --dark --ch s --thr 125` at
   (308, 277.3), 40 deg), along the axis ~37 long.
2. **J1.1**: its opening has the same size as the oval lands' (22.16 x 31.35 vs 21.97-22.89 x 28.2-31.6), so the
   x expansion is 1.35 instead of ~2.0 (the land is drawn 1 wider). Either one opening size for all J1 lands, or
   J1.1's land is narrower than drawn.
3. **L8**: ex 1.45 / 1.62 vs ey 2.25 / 1.93 (openings 57.0-57.2 x 49.4-49.9 for lands 54 x 45.5); the footprint
   note gives L8 copper 53.4-54.3 x 45.3-45.6, so ex 1.4-1.9.
4. **J2 signal lands**: ex 2.49 (2.22-2.70), a bit larger than the ~2.0 class.
5. **L3**: ex ~1.65 (1.22-2.27), a bit smaller; the openings follow the corner-land feet.
6. **L2 inner ends**: the openings reach ~2.75 beyond the drawn inner ends (raw T bottom row 4.10-4.20, raw B top
   row 0.8-1.6, +- the 1.4 shift) vs 2.07 at the sides. On F.Cu the inner ends sit 0.3-0.8 beyond the drawn ones
   (`edges F.Cu`: bottom row 467.61 / 467.79 / 467.81 / 467.61 vs drawn 468.35; top row 445.35 / 445.48 / 445.78 /
   445.86 vs 445.05), so the L2 lands may be ~1 longer inwards; then the ends fit ~2.0 as well. Doubtful.
7. **BGA**: own value 2.57 (opening d 0.48 mm), not the ~2.0 of the other lands.
8. **Mask registration**: all land openings sit (+0.1, -1.4) from their lands (0402 offy -1.40, BGA -1.39, J1 -1.53,
   X1 -1.46, L5 -1.76); the silk sits (+2.1, -2.5) from the copper (U2 outline centre vs the BGA centre). Both are
   the fab's misregistration; positions read from the photo carry them.
9. **Worn / illegible silk**: L1, L2, C22, C1, L5, L8 designators; board-text lines 1-2 and the middle of line 3;
   the L7 blob is taller than the others (~23).
10. **Mixed silk at vias**: some rings covered by ink, some kept clear inside the same kind of text (item 5).

## Proposed values

- **Mask expansion per side** (relative to the drawn land; mean, spread, n):
  - **U2 BGA: 2.57** (sd 0.14, 2.17-2.93, n 90) -> round opening d 18.84 (0.48 mm).
  - **0402: 1.95** (x 1.92 sd 0.28 n 8; y 1.96 sd 0.20 n 18).
  - L1 / L4 (0603): 2.15 (x 2.21 n 3, y 2.10 n 3, 1.70-2.53).
  - X1: 1.92 (x 1.97 sd 0.06 n 4, y 1.86 sd 0.13 n 4).
  - J2 mounting lands: 2.13 (x 2.20, y 2.05, n 2 each).
  - J2 signal lands: 2.49 (x, n 5, 2.22-2.70); y 1.90 / 2.67 (n 2).
  - L2: 2.07 (x, sd 0.09, n 8); L5: 2.11 (y, sd 0.10, n 8), x 2.05 / 2.25.
  - J1 ovals: 2.08 (x 2.01 sd 0.24 n 6, y 2.15 sd 0.20 n 7); J1.1: x 1.35, y 2.45 (n 1).
  - L8: x 1.54, y 2.09 (n 2).
  - L3: ~1.65 (body-based, n 8, 1.22-2.27).
  - In short: one class **~2.0** for all lands except the BGA (**2.57**); J2 signal (~2.5), L3 (~1.65) and L8 x
    (~1.5) are the outliers. Openings take the land's shape (rect -> near-sharp corners, rounded / oval lands ->
    rounded with land r + expansion). No mask-defined lands, no shared openings; narrowest web 3.5 (J2).
- **Vias: tented** on this side (all except VU064, which lies in U2.E4's opening, and the 10 J1 in-pad vias,
  which lie in the J1 land openings). No plugging seen; holes open.
- **H1: opening d ~143-144** (pad 139 + 2.0-2.6 per side).
- **Other openings: none.** Mask to the board edge (no pull-back).
- **Text class (designators)**: ink cap height ~18.0 (16.2-20.2), ink stroke ~4.6 (4.1-5.8), centreline height
  ~13.4, pitch ~10.5-13.5; rotation 0, read left to right. **Board text**: ink height ~20-22, stroke ~5.3-7.1,
  line pitch ~22, character pitch ~14-15.
- **Line class**: U2 outline ink 5.2-6.4 (7.0-7.6 on the bottom side over traces); pin-1 dots d 7.2-7.4 (U2, L3,
  J1).
- **Silk inventory**: 25 designators (table in item 4), H1 without one; U2 body outline; 3 pin-1 dots; 3-line
  board text (date-like, mostly illegible); one unclear blob below X1.2.

## Doubtful places

- (303.8-318, 260-290) U2.E4 / VU064 combined opening.
- (545, 387) J1.1 opening size; (82.5, 604 / 667) L8 x expansion; (375-434, 445-468) L2 inner ends (copper).
- (~215, 525) L1, (~355, 414) L2, (~522, 248) C22, (~130, 650) C1, (~521, 95) L5, (~63, 565) L8, (~174, 419) L7:
  designators illegible / smeared; boxes approximate.
- (462-602, 622-688) board text: only "16 .. 2016" partly readable.
- (121-129, 304-312) blob below X1.2; (47-57, 610-622) faint blob at L8.1; (115-120, 319-324) faint blob.
- (328, 583-592) pale spot on the J2.3 / J2.4 web.
- The README's step-2 statement "vias on top are not tented" disagrees with this survey (item 2).
