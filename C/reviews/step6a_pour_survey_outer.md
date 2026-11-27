# Board C step 6a: pour-rule survey, outer layers (F.Cu, B.Cu) -- surveyor zso (2026-11-27)

Opus; report only, no project file changed except this report. Scratch scripts, spec files, outputs and crops:
`work\C\views\zso\` (`mb.py` / `vj.py` / `pj.py` only run `measure.py` at listed points; `vjparse.py` and the arc
fits are arithmetic on those numbers). All numbers mil. **raw** = `measure.py C` on the registered photo; **design** =
raw gap - offset (F.Cu offset +0.2, B.Cu -0.1: design gap F = raw - 0.2, B = raw + 0.1; a single edge position moves
by half of that). One reading scatters +-0.2-0.35.

## Method (short)
- Overviews / crops: `ov_{F,B}.Cu_{w,e}.png`, `c_*` (corners), `f_*`, `b_*` (areas), `f_n27.png` (text).
- Clearances: lands: `pj.py` = `cut --dark` across every drawn rectangular land (two cuts per axis, 2.5 inside the
  land edges), gap = dark plateau starting at the land edge (sides facing other copper than pour dropped by eye /
  crops); vias: `circle --rmax 26` on all 104 other-net vias per layer (kept: pour-edge fit >= 40 rays, rms <= 2 px,
  other fits listed only); tracks: `cut --dark` +-22 across runs (plateaus truncated by the cut end dropped: the
  12.6-12.8 / 20.7 readings of a +-14 / +-22 cut are "no pour within the cut"); holes / FIDs: `circle` + radial cuts.
- Joins: 4 radial `cut --dark` (0/45/90/135) through all 33 GND vias per layer (`vj_gnd.out`, table `vj_gnd.tab`:
  per direction J = copper, gap/outer radius, o = no pour within 24); spoke widths by a cut across each joined
  direction at r 12.6 (mid relief); GND lands: cuts along each side 4.5 out (mid relief gap).
- Pull-back: `edgeline --thr 150` (fixed mid-level; Otsu fails at the black surround) per 45-60 mil piece; arcs:
  `edges` along radial rays from the outline's arc centres, then circle fits to those points.

## 1. Clearance pour -> other-net copper
| type | layer | n | raw range | raw mean | design | spots (raw) |
|---|---|---|---|---|---|---|
| lands (0402 / SOIC / J2 / L27 / U1 / FID) | F | ~50 | 6.9-8.0 | 7.38 | **7.2** | J2.1-J2.5 tops 7.15-7.59 (10); C22.2 7.15-7.71 (4); L27.1 / .2 7.00-7.82 (6); U5.1 6.56-7.62, U5.3 7.45/7.61, U5.5 7.06/7.83; R22.2 7.51/7.60; C25.2 7.41-7.85 (4); R25.1 7.10-7.56 (4); C13.2 7.23-7.74; L7.2 7.21-8.04; L6.1 7.01/7.10; C7.1 7.14/7.28; C14.2 7.38-8.04; U1.4 7.14/7.22; FID1 7.55, FID2 6.9/7.4, FID3 7.2 |
| lands, lower readings | F | 10 | 6.30-6.85 | 6.6 | (6.4) | U1.1 W 6.30/6.93, R25.2 W 6.49/6.80, C12.2 W 6.50/6.71, R26.2 W 6.63/6.82, L6.2 W 6.43 (not each checked on a crop: see doubtful) |
| lands (0402 / U4 / L1 / L4 / R / C / TP) | B | ~75 | 6.8-7.9 | 7.24 | **7.3** | C2.2 7.15-7.35 (4); C4.2 / C5.2 / C17.2 / C16.2 tops 7.05-7.47; C3.1 7.38/7.62; C15.1 6.99-7.59 (4); R5.1 6.79-7.76; R8.1 6.92-7.47; C11.1 6.76-7.90, C11.2 7.58/7.59; U4.3 7.15/7.31; U4.5 -> U4.6's GND area 7.61; L1.2 7.20/7.36; L4.2 7.08-7.44; C18.2 7.15-7.25 (4); C23.2 / R19.2 / R24.2 / C24.2 W 6.97-7.16; C26.2 7.20-7.51; R19.1 6.94-7.42; FID4 7.35, FID5 6.8/7.2, FID6 7.8 |
| U2 ball lands | B | 5 | 6.99-7.64 | 7.25 | **7.35** | A6 (DBGEN) -> top strip 7.27 / 6.99 (45 deg); A7 7.64 (diag); A8 (no net) -> VCW001 strip 7.19 / 7.18. Elsewhere the BGA field has no pour beside other-net balls (fits fail) |
| tracks | F | 31 | 6.91-7.81 | 7.18 | **7.0** | g20 BUCK_MODE y 377 (600 / 620 / 670): 7.31 / 7.31 / 7.15; USB0_ID y 281.5 (1000 / 1030 / 1060 / 1090): 7.27, 7.19, 7.18 / 7.30, 7.13 / 7.31; U3 fan bundle (455 / 470 / 500, y ~297): 7.06 / 7.05 / 7.02; USB0_RREF (883, 190) 7.25 / 7.23, diag (928, 130) 6.91 / 7.81; RESET_N diag (960, 341) 7.12 / 7.61, (1000, 373.5) 7.51; USB pair y 416 (1100) 6.99 / 7.22; TMS (940, 400) 7.14; TDI (836) 6.96 / 7.20; BUCK_MODE (480, 432) 7.26; +2V8 (760, 248) 7.32; g40 -> N1 sliver 6.98-7.37 (6) |
| tracks | B | 10 | 6.46-7.43 | 6.98 | **7.1** | VBUS (1100, 170) 7.19; C21.2-VE011 (990, 170) 6.99; USB0 pair -> eastg43 (910, 198) 6.46; P1_17 (547, 320) 6.98; g05 (240, 410) 7.01; VIN (1207, 260) 7.43; BUCK_SW (1270, 276) 7.36; +2V8 wide (80, 301.5) 6.77 / 6.61; TDO (844, 305) 6.54 |
| via rings (S / L / R) | F | 17 | 7.30-7.75 | 7.59 | **7.4** (7.65 from radii) | VE025 7.30, VW027(R) 7.31, VE016(R) 7.33, VE007 7.43, VCE033 7.49, VCW003 7.54, VW019 7.56, VE004 7.59, VE024 / VCW018 / VCW005 7.61, VCE028 7.63, VW001 7.65, VE008 7.67, VE017(R) 7.68, VW018 7.72, VW004 7.75; pour edge radius 15.88 mean (S/L) -> design 15.78 - 8.125 = 7.65 |
| via rings | B | 12 | 6.97-7.89 | 7.41 | **7.5** | VW005 6.97, VW011 7.08, VW018 7.16, VCW018 7.25, VW002 7.26, VW019 7.27, VCW036 7.43, VW006 7.47, VE004 7.53, VCE033 7.55, VW015 7.56, VCW037 7.70, VCE032 7.89 |
| H1-H3 rings (d 97) | F / B | 3 | 7.40-7.60 | 7.51 | **7.35 F / 7.5 B** | H1 F 7.52 (ring r 48.44, pour r 55.95), H2 F 7.60, H1 B 7.40; H3: no pour around it on either face (only tips) |
| H4 / H5 rings (d 56.8) | F / B | 4 | 8.85-9.18 | 9.06 | **9.0** | H4 F 9.17, H5 F 9.18 (rings r 28.3, pour r 37.5), H4 B 9.02, H5 B 8.85 (N ray 8.63) -- see section 9 |
| TH1 / TH2 (SHUTTER) | F | 9 | 6.10-8.42 | 7.2 | **~7.0** | TH1 W 7.42, E 6.35, SE 6.82, SW 7.56, NW 8.42, NE 8.23; TH2 E 7.36, S 7.17, SE 7.67, SW 6.91 (W 6.10 to a ring reading r 32.1). B.Cu: TH1 / TH2 not in a pour (traces / laminate round them) |
| pour of another net | F | 5 | 6.8-12.1 | -- | traced | g46 VIN_LDO area -> GND: W side (1181, 320) 8.81; E side y 310 / 316 / 322 / 326: 12.14 / 11.21 / 9.04 / 6.77 (+1.1 speck) -- shaped by the C14.2 / U1.3 land clearances, not one value |
| pour of another net | B | 2 | 8.4-10.1 | -- | traced | VIN band (eastg45) -> GND band (eastg47) (1286, 177) 8.40; VE010 wedge -> U4.4 neck (1340, 182) 10.10 |

Sides facing GND lands, traces of other nets, or truncated cuts were dropped. One value per type fits within the
noise on both layers except H4 / H5 (9.0), the U3 row and the L5 bar (section 9). Track < land < via by ~0.2 each
on F.Cu (7.0 / 7.2 / 7.4-7.65), ~0.2 on B.Cu (7.1 / 7.3 / 7.5): a single value per layer (F 7.2, B 7.3) would put
each type within +-0.3.

## 2. Cut-out shape at land corners
Dark plateau along the 45-deg diagonal through the drawn (square) land corner (`cor_*` in `s6.out`):

| land corner | layer | land edge (from corner, - = inside) | pour edge (from corner) |
|---|---|---|---|
| C22.2 TL / L27.1 TL / L27.2 BL / R22.2 TL / C25.2 BL / U5.1 TL | F | -1.44 / -1.14 / -1.23 / -1.34 / -1.32 / -0.52 | 8.88 / 8.00 / 8.65 / 8.46 / 8.94 / 9.00 |
| C13.2 TL / L7.2 BL / R25.1 BR / C12.2 BR / J2.5 TR | F | -1.57 / -1.15 / -0.91 / -1.17 / -1.6 | 8.90 / 8.72 / 9.07 / 9.13 / 8.63 |
| C5.2 TL / C15.1 BR / L4.2 TL / C18.2 BL / C26.2 BL / C19.1 TL | B | -0.88 / -0.39 / (noisy) / -0.80 / -0.91 / -0.81 | 8.79 / 9.01 / 8.69 / 8.80 / 8.85 / 8.57 |

- **Land corners read rounded**: the dark starts 0.5-1.6 (F, mean 1.2) / 0.4-0.9 (B) inside the square corner = an
  etch radius of ~2-3.5 (as step 3: kept square in the footprints).
- **Pour cut-out corners are rounded, but tighter than KiCad's**: the pour sits 8.0-9.1 (mean 8.77 F / 8.79 B) from
  the square corner along the diagonal. With the side clearance ~7.3 raw: square corner -> 10.3, fully rounded
  (R = clearance, KiCad) -> 7.3; measured -> a cut-out corner radius of **~3.5** (about half the clearance). KiCad will
  leave ~1.5 mil more copper at every land corner along the diagonal (section 9, LCORN).

## 3. Thermal reliefs and joins
**Vias** (relief outer radius on the diagonal rays of vias with >= 2 axis spokes; spokes across at r 12.6):

| layer | relief gap raw (n) | outer r raw | design gap | spoke raw (n) | design spoke | directions |
|---|---|---|---|---|---|---|
| F | 9.58 +- 0.39 (68), 9.1-10.8 | 17.70 (med 17.60) | **9.4** | 6.87 +- 0.19 (68), 6.41-7.35 | **7.1** | only 0 / 90 deg; no diagonal spokes |
| B | 9.50 +- 0.52 (21), 8.5-10.5 | 17.79 (med 17.70) | **9.6** | 7.04 +- 0.20 (23), 6.72-7.45 | **6.9** | only 0 / 90 deg |

**Lands** (GND lands in pours; gap perpendicular to the side, spokes along the side at mid gap):

| layer | relief gap raw (n) | design | spoke raw | design | examples |
|---|---|---|---|---|---|
| F | 7.7-9.8, mean 8.95 (30) | **8.75** | 6.43-6.97, mean 6.73 (16) | **6.9** | R22.1 B / W / E 6.71 / 6.83 / 6.92 (N: edge strip); C27.1 B / W / E 6.67 / 6.90 / 6.52; C25.1 B / E 6.55 / 6.57 + W wide link 10.0 (VCW001); C22.1 B / W 6.73 / 6.43 + N trace 2.7; C14.1 N / S 6.87 / 6.78 + E broad 10.8; C13.1 E 6.90 (g24 strip) + N trace; L7.1 E 6.97 (strip); R26.1 E 6.65 (strip) + W trace 3.3 (VCE002); U5.4 E 6.51 + N 9.1 (VCE031) |
| B | 7.7-9.7, mean 8.85 (40) | **8.95** | 6.09-7.29, mean 6.88 (24) | **6.8** | C5.1 N / S / W 6.67 / 7.08 / 6.69 + E band 9.7; C2.1 N / S 7.06 / 6.90 + W 10.1; C17.1 S / E 6.91 / 6.83; C18.1 N / S / E 6.89 / 7.03 / 7.20; C26.1 S / E 6.75 / 7.29; R1.1 S / E 7.11 / 6.92; C10.2 S / E 6.86 / 6.14; C15.2, C3.2, C4.1, C16.1, C19.2, C24.1, R24.1, L4.1, U6.1, L3.8 one spoke 6.1-7.0 each, the rest bands / broad necks |

Pads and vias differ (gap 8.85 vs 9.5) on both layers alike. Spokes are one width (~6.9-7.1 design) everywhere.

**Unusual joins** (all others: 4 spokes N/E/S/W). F.Cu: 4 spokes VW014, VE006, VE010, VE011, VE014. 3 spokes:
VCE001 E/S/W (N opens into the edge strip), VCW001 S/W + E wide link 10.0 (N: edge), VCW035 N/E/W, VE005 E/S/W (no
pour N), VE013 N/E/S, VE037 N/S/W (E open), VCE034 N/S/W, VE019 N/S + W 9.1 (wide), VCE031 N/E + S into U5.4
(3.4 + 6.4). 2 spokes: VCE026 N/S (strip x 816-826), VCW020 N/W, VCW022 S/W, **VCW033 E/S** (the reading said N/E/S:
N has no copper within 23.7), VE012 S/W, VE018 N/W, VE020 N/S (E opens into the edge strip), VCW028 E/S and VE029 S/W
(each the only item in its pour piece). One neck: VCE016 S 6.74, VE027 W 6.93 (the g44 band), VW009 N 6.47 (+ U3.1
track SW), VW025 E 6.54. Band through the via: VE033 / VE036 (g47 band ~9 wide, N-S). Not joined on F.Cu: VCE002
(track only), VCE006, VCE021. B.Cu: 4 spokes VW014 (N/S/W 6.9-7.4 + E 9.0 = track to C2.1). 3: VCE031 N/E/S, VE005
S/E + W 9.5, VCE034 S/W + N 11.6 (neck to C19.2), VE010 N/E + W 13.6 (neck to C1.2). 2: VE006 N/E, VE036 S/E, VCW001
E/W (its isolated strip). 1: VCE016 E, VE018 N, VE033 E, VCE021 W (+ E trace), VE014 S (+ E broad 13.1 to R24.1),
VCW033 S (+ E broad 16 = solid). Solid / inside a band: VE012, VE013 (band y 170-187), VE019, VE020 (U4.7 area; only a
5-6 dark notch S / SW), VE027 (row band y 346), VW009 (broad N 11.6 / E 11.1), VE029 / VCW035 / VE037 (one broad side,
scratched). Tracks only: VCE001, VCE002, VCW006, VCW020, VCW022, VCW028, VCE006, VCE026, VW025 (W band 8.7), VE011.
Full per-direction table: `work\C\views\zso\vj_gnd.tab`.

## 4. Edge pull-back (raw = outline line - pour edge; design F -0.1, B +0.05)
| segment | F.Cu raw (spots) | B.Cu raw (spots) | note |
|---|---|---|---|
| top y 0 | 25.44 / 25.65 / 25.78 / 25.87 (x 190-460), 25.73 / 25.60 / 25.58 / 25.51 (990-1230); spot edges 25.37-26.22; **mean 25.65** | 25.89 / 26.05 / 26.11 (190-380), 26.19 / 26.08 / 26.07 (700-870); **mean 26.07** | fits rms 0.06-0.19, tilt <= 0.4 deg; H1 and FID1 / FID4 clearances cut the strip through (no pour above them); F x 1240-1286 tip formed by H2's clearance |
| bottom y 472.01 | 19.97 / 19.74 / 19.61 (x 110-290), 19.29 / 19.06 / 18.93 / 18.89 / 18.97 (350-640), 18.68 / 18.66 / 18.67 / 18.69 / 18.71 (830-1133), 18.99 (1170) | 19.91 / 19.67 / 19.54 / 19.32 (100-340), 19.10 / 19.03 (395-520), 18.68 / 18.65 (680-800), 18.81 (1170-1240) | **bows by 1.3 on both layers** (19.95 at x 120 -> 18.67 at x > 800); each 60-mil piece tilts 0.1-0.45 deg |
| left x 0 | 17.96 (y 228-248), 17.74 (275-292), 17.75 (312-335), 17.64 / 17.75 (rays y 329 / 340); **17.77** | 17.69 (275-321), 17.70 / 17.38 (rays); **17.6** | above H4 (y 120-165) the edge is already the corner arc |
| right x 1371.84 | 18.12 / 18.07 (y 125-225), 17.85 / 17.82 (275-355), 18.15 / 18.21 (edges y 240 / 110); **18.04** | eastg46 (VE010 piece) 18.08 (y 120-170); **eastg47 area right of U4.7: 30.0** (x 1341.84, rms 0.37, y 262-350) | F y 225-275: VE019 / VE020 spokes; B y 185-260: U4.4-U4.6 lands reach x 1349.5 |
| top-left arc R 117.1 | pour edge **not concentric**: radius about (117.1, 117.1) 89.1 / 85.0 / 81.7 / 79.4 / 78.5 / 78.5 / 79.2 / 81.6 / 85.9 at 185-265 deg = pull-back 28.0-38.6; its own arc: free fit **R 143.7 about (159.9, 166.7)**, rms 0.27 (tangent to the x 17.8 / y 25.6 lines: R 135.7, rms 0.46, last point +1.3) | pull-back 28.4-38.8; free fit **R 138.1 about (156.0, 162.7)**, rms 0.28 (tangent: R 135.5) | the pour corner is a large arc, not the outline arc minus a pull-back |
| bottom-left cut R 150.25 | pour leaves the bottom line at x ~105 on an arc **R 94.5 about (113.9, 357.0)** (rms 0.41); from the cut 12.9 / 10.1 / 7.7 / 6.8 / 6.3 / **4.6** at 110-135 deg; then H5's clearance; left line x 17.75 down to y ~345 | arc **R 86.8 about (108.6, 364.3)** (rms 0.10); from the cut 12.8 / 9.7 / 6.9 / 5.4 / 4.1 / **3.9** | not concentric with the cut either; the pour reaches 3.9-4.6 from the drawn cut (chipped corner) |
| right corners R 5.9 | no pour (H2 / H3 clearances meet the pull-back lines: F tips to (1286, 27) and to y 383.9 at x 1352) | no pour (eastg55 ends on H3's clearance at x 1276.3, y 448) | -- |

## 5. Narrowest pour copper (raw; design +0.2 F / -0.1 B; side gaps raw)
| neck | layer | widths | side gaps | made by |
|---|---|---|---|---|
| N1 sliver x ~1157.7 (y 245-313) | F | 1.68 / 1.62 / **1.47** / 1.85 / 1.82 / 1.61 (y 250 / 260 / 272 / 285 / 300 / 310) | W to g40 track 6.98-7.37 (6); E to L27.1 / L27.2 lands 7.78 / 7.64, between the lands ~11 | track clearance + land clearance |
| N2 arc round VCE022 | F | radial at r 16.6: 2.64 / 1.81 / **1.58** / 2.11 / 3.16 (290-338 deg) | VCE022 via clearance / D- track clearance | via + track clearance |
| N3 above VE023 / VE024 / VE025 | F | 2.16 / **1.97** / 2.28 (y ~291); above VE026 4.97; between the vias 10.9 | g42 track 7.27 / VDD via rings ~7.6 | track + via clearance |
| N4 bottom-edge strip x 353-390 | B | 3.56 / **2.70** / 3.11 / (9.85 = R1.1 neck at x 372) / 2.96 / 2.86 / 5.12 (x 355-390, thr 150) | bottom pull-back (~19.4) / R1.1's **relief gap** (~8.9) | pull-back + pad relief (R1.1 is GND) |
| U1.5-U1.2 | F | broad, ~16 across (cuts 15.9-22) | -- | not a thin neck |
| g24 strip x 801-808 | F | 7.29 / 7.99 / **6.07** / 10.19 / 9.00 / 6.83 (y 40 / 55 / 92 / 125.6 / 160 / 185); fingers E at y 90.6 / 125.6: 1.64 -> 1.42 (x 812 -> 815) | fingers = the 15.8 gaps between R26.2 / L7.2 / C13.2 minus 2 x land clearance | land clearance |
| bar x ~467.6 (L5 / L2 gap) | B | 8.62 / 8.44 / 8.79 (y 230 / 250 / 280) | W row 5.6-6.8, E row 6.7-7.6 (section 9 L5BAR) | land clearance |
| strip x 733-740 / neck to C24.1 | B | 12.25 (y 420), 19.98 (440); neck (729.5, 402) **6.86** | -- | -- |
| bar x ~392 (R1.1's E side down to N4) | B | 6.34 / **5.16** / 5.43 (y 436 / 442 / 446), x ~390.0-395.7 | W to R1.1 = its relief gap 8.03; E to R1.2 (BUCK_MODE) 6.80 | pad relief + land clearance |
| tips | F | H2 tip to (1286, 27); H3 tip x 1350-1354 to y 383.9 | pull-back / H clearance | taper to 0 |

Thinnest anywhere: g24's fingers 1.42, N1 1.47, N2 1.58, N3 1.97, N4 2.70 (+ the hole-clearance tips). Slivers that
join nothing: the g24 fingers, the H2 / H3 tips, F g45's blind finger at y 281 (to x 1181), F g44's finger x-y 635,
B g53's stem / strip / band, B g34's blob (1040-1092, 163-183), B g44's blob, the VCW001 strip's fingers.

## 6. Free edges (not caused by other-net copper)
- F.Cu U3 row: straight edge **x 298.4-299.1** (y 200-415), see U3ROW.
- F.Cu U3 body corner marks = pockets (L-shapes, rounded ends) in the west pour: TL outer corner (94.0, 182.3), arms
  x 94.0-109.4 / y 182.3-189.5 (7.1-7.8 wide) and x 94.0-100.1 (6.1 wide) down to y ~205; BL outer corner (94.0,
  425.6), arms x 94.0-101.1 / y 408.1-425.6 (7.1) and y 418.6-425.5 (6.9) to x ~114; the right-hand marks merge into
  the dark column at x ~299-307 (TR near (300, 185), BR near (300, 430)).
- The N27WP pocket (section 8); the corner arcs (section 4); B.Cu eastg47's right edge x 1341.8 (pull-back 30).
- B.Cu eastg01 east end: a ~45-deg chamfer from (869.9, 30) to (859.4, 42) (41-49 deg; nothing of another net there).
  Its west end x ~701 is VCW002's clearance (r 15.7), not free.

## 7. Fill, islands, stains
- **Solid** fill on both layers; no hatching; spokes 0 / 90 deg only.
- **No floating copper island** seen on the zoom-2 overviews and the area crops (all light pieces belong to a reading
  group). Pour pieces joined by a single via: F VCW028 (670-716, 305-365), F VE029 (1060-1146, 290-404), B VCW001's
  strip (538-672, 27-48), B VE006's piece (1125-1275, 85-130 + strips).
- **Film over the F.Cu west pour** (x ~60-300, y ~145-440): continuous copper under it (levels 165-203 vs 199-251
  outside; cuts at thr 150 along y 300 (x 90-299) and x 200 (y 190-410): only scratch specks <= 1.3 wide). FID2 /
  FID3 lands carry dark scratches (FID3: a dark line at x 1209.5-1212.6) -- lands are whole.

## 8. Copper text "N27WP" (F.Cu)
- **Pocket** (raw dark edges, edgeline thr 150): x **318.74 - 449.14**, y **39.43 - 77.68** (130.4 x 38.25; rms
  0.08-0.11, tilt <= 0.6 deg); design (copper +0.1 into the dark) x 318.84-449.04, y 39.53-77.58. Corner radius
  (diagonal cuts): BL 3.8, BR 3.5, TL <= 3.3, TR <= 6.3 -> **~3.5**. The pocket = the letters' ink box + 7.3 (W) /
  7.7 (E) / 7.9 (N) / 8.0 (S): about the land clearance round the text's box.
- **Letters**: ink x **326.0 - 441.4** (left end 326.0, length 115.4, centre x 383.7), y **47.3 - 69.7** (N / P stems
  47.3-68.1 / 47.8-69.7 / 47.3-67.4; "2" base ~69-71) -> cap ink height **~21-22.4**, centre y ~58.5, baseline ~69.7.
  Strokes raw 1.6-2.9 (N stems 1.80 / 2.73, diagonal 2.40; "2" 1.76-2.47; "7" bar 2.68-2.93, diagonal 1.57; W
  1.53-1.92; P stem 1.76-2.31, bowl 2.13-2.61): mean ~2.2 -> **design ~2.4**; stems thicker than diagonals (the
  original's font tapers); ends and the W's vertices round. Proportional pitch: char ink centres 335.3 / 357.8 /
  ~378.5 / 404.1 / 432.8 (N 326.0-344.6, 2 351.6-364, 7 ~371-386, W 389.7-418.5, P 424.2-441.4).
- No other copper text or logo on F.Cu or B.Cu (overviews).

## Proposed values
| rule | F.Cu design | B.Cu design | note |
|---|---|---|---|
| pour -> other-net lands | **7.2** | **7.3** | U2 balls 7.35 (B); FIDs within |
| pour -> tracks | **7.0** | **7.1** | |
| pour -> via rings | **7.5** (7.4 / 7.65) | **7.5** | the S / L / R vias alike |
| one value per layer instead | 7.2 | 7.3 | each type then within +-0.3 |
| pour -> H1-H3 rings | 7.35 | 7.5 | = lands / vias |
| pour -> H4 / H5 rings | **9.0** | **8.9** | own rule |
| pour -> TH1 / TH2 | ~7.0 (6.1-8.4) | not in a pour | |
| pour -> pour of another net | traced (8.4-12) | traced (8.4-10) | g46 VIN_LDO; B VIN bands |
| land relief gap / spoke | **8.75 / 6.9** | **8.95 / 6.8** | 0 / 90 deg spokes |
| via relief gap / spoke | **9.4 / 7.1** | **9.6 / 6.9** | per-via `joins` as listed in section 3 |
| cut-out corner radius at lands | ~3.5 (KiCad: = clearance) | ~3.5 | LCORN |
| pull-back top / bottom / left / right | 25.55 / 19.9 (x 120) -> 18.6 (x > 800) / 17.67 / 17.94 | 26.12 / 19.96 -> 18.7 / 17.65 / 18.13 (eastg46), 30.05 (eastg47) | corner arcs as in section 4 |
| min_width | < 1.4 (g24 fingers) or < 1.47 (N1) | < 2.6 (N4) | the user's "necks faithful" |
| fill | solid | solid | |

## 9. Where one rule per layer will not reproduce the photo
| name | layer | where | photo | rule gives | size |
|---|---|---|---|---|---|
| U3ROW | F | x 293-301, y 200-415 | straight pour edge x 298.4-299.1 = 8.25-8.70 raw from U3's land ends (307.0-307.5); notches to 296.6-296.9 at U3.2 / U3.17 / U3.21 and 293.6 at U3.23, a bump to 300.6 at U3.19 | ~300.0 (land rule), wavy | 1.3 (row), 2-5 (notches) |
| H4H5 | F, B | H4 (45.2, 200.7), H5 (44.8, 377.9) | 8.85-9.18 | 7.2-7.5 | 1.6-1.9 |
| LCORN | F, B | every land corner facing a pour | dark to 8.0-9.1 along the diagonal (corner r ~3.5) | ~7.3 (r = clearance) | ~1.5 at the corner |
| L5BAR | B | bar x 463.3-471.9, y 115-290 | 5.6-5.9 from L5.1-L5.4, 6.4-6.8 from L2.1-L2.4 (W row); 6.7-7.6 E row | 7.3 | 0.6-1.6 |
| LOWLAND | F | U1.1 W, R25.2 W, C12.2 W, R26.2 W, L6.2 W, U5.1 W (6.56) | 6.30-6.85 | 7.2 | 0.4-0.9 |
| G46 | F | VIN_LDO area (1178-1233, 286-330) | GND 8.8 (W), 9.0-12.1 (E) from the area | zone-zone clearance | 2-5 |
| VINB | B | VIN band / GND band (1280-1345, 170-190) | 8.4-10.1 | 7.3 | 1-3 |
| BRIGHT | B | eastg47 right edge x 1341.8, y 262-350 | pull-back 30.0 | 18.1 (eastg46 on the same edge) | 12 |
| TLARC / BLARC | F, B | left-end corners | pour arcs R ~138-144 / ~87-95, not concentric; pull-back 28-38.8 / 3.9-12.9 | concentric arc | up to ~10 |
| BOTBOW | F, B | bottom edge x 100-800 | pull-back 19.95 -> 18.67 | one value | 1.3 |
| TH1F | F | TH1 (508.6, 55.4) | 6.35 (E) - 8.42 (NW) | ~7.2 | 1 |
| VE023 | F | VE023 (1010.3, 307.7) | via gap 8.14 | 7.4-7.65 | 0.5-0.7 |
| N4 | B | (353-390, 449-453) | 2.70-3.56 only with R1.1's relief gap 8.9 and pull-back 19.3 | as the rules | -- |
| N1 / N2 / N3 / g24 fingers | F | as section 5 | 1.42-2.3 | reproduced only with min_width below them and track 7.0 / land 7.2 / via 7.5 | -- |

## Doubtful spots
- LOWLAND sides: whether each faces the GND pour (U5.1's does) or another piece of copper was not checked on crops.
- H3: no pour round it on F.Cu or B.Cu except the tips; its clearance only read on the tips.
- TH2 F: the W reading (ring r 32.1, gap 6.10) and the scattered TH1 F values (6.35-8.42): a scratch or the pad not
  round.
- B.Cu VE029 / VCW035 / VE027 joins: the spoke cuts read many 0.2-3 mil plateaus (scratched); treated as broad /
  solid.
- U3 row notches: the drawn U3.2 / U3.17 / U3.21 / U3.23 lands end at the same x as the others on the photo; the
  notches have no visible cause.
- B.Cu bar x ~392 = the strip x 390-395.7 between R1.1 (relief) and R1.2 (y 430-450); cuts at y 300-340 found no bar.

Agent usage: ~70 tool calls.
