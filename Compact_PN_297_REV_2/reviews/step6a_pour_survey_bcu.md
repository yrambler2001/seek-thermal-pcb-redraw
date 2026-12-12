# Board B step 6a: B.Cu pour-rule survey, surveyor `zsb`, 2026-12-01

Report only: no project file changed. Frozen build `s6a`. Raw tool output: `work\B\views\zsb\rA.txt` (lands), `rB.txt` (balls, tracks,
vias), `rC.txt` (holes, FIDs, ball circles), `rD.txt` / `rE.txt` (edges, NPTH, via cuts), `rF.txt` / `rG.txt` (via cross-checks),
`rH.txt` / `rI.txt` (joins, strips, corners), `rJ.txt` / `rK.txt` (hole arcs, FIDs, pour-pour, corner points); spot lists `s*.txt`;
helper `mz.py` (only runs `measure.py` at listed spots). Crops: `work\B\views\zsb\*.png` (places `P_*`, pockets `K*`, overviews `ov_*`).

## Method
- Spots chosen by eye on overviews (zoom 1.9) and crops (zoom 3-10, `--overlay none` / `auto`). Gaps: `cut --dark --len 6-12` across
  the gap (the plateau's ends checked against the drawn land / ring / track edges, so only pour-made gaps are kept); radial cuts from
  ball / via / hole centres; `circle` fits (ring and pour arc); land- and pocket-corner distances with `edges` along the 45-deg diagonal
  from the drawn corner; pull-back with `edgeline --thr 150` (Otsu fails at the edge band); widths with `cut` (no `--dark`).
- **Design = raw - 0.2 for gaps, raw + 0.2 for copper widths** (B.Cu reading offset). One reading scatters +-0.2-0.35.
- Board B's numbers only; A's / C's values not used. ~330 readings, 70 tool calls.

## 1. Clearance pour -> other-net copper
**(a) Rectangular / round / oval lands** (`cut --dark`, raw; plateau end = the drawn land edge within ~0.3)
| x | y | cut | raw | note (object, group) |
|---|---|---|---|---|
| 95 | 154 | 0 | 8.34 | R28.1 (+2V8) W side, westg01 |
| 157 | 194 | 0 | 7.79 | C28.2 (CAM_VBIAS) E, westg01 |
| 72 | 262 | 90 | 8.19 | Q1.2 (CAM_VBIAS) N, westg01 |
| 285 | 261.3 | 0 | 8.51 | TP4 (U3_3, round TP) W, westg01 |
| 458 | 231 | 90 | 8.42 | U1.3 (VIN_LDO) N, westg02 strip |
| 994 / 1030 / 1075 / 1100 | 313 | 90 | 7.88 / 8.08 / 8.01 / 7.85 | C10.1 / C9.1 / C8.1 / C6.1 (VDD) S, GND band y 319 |
| 1072 | 143.9 | 0 | 8.04 | C18.2 (VDD) W, eastg42 |
| 1071 | 255 | 90 | 8.15 | L3.4 (USB0_ID) S, eastg41 dead-end band |
| 945 | 160 | 0 | 8.11 | C21.1 (XTAL2) E, eastg42 strip x 950.8 |
| 1134 / 1067 / 1150 | 384 / 396 / 434 | 0 / 90 / 0 | 8.53 / 8.01 / 8.47 | J1.7 E / J1.5 S / J1.10 W (oval lands), eastg63 |
| 1326 | 270 | 90 | 8.20 | L8.2 (BUCK_SW) N, eastg54 |
| 1180 | 217.5 | 0 | 8.23 | R19.2 (BUCK_FB) W, eastg56 sliver |
| 1188 / 1209 | 345 / 355 | 0 / 90 | 8.04 / 8.19 | L4.2 (USB_GND_CONN) W / S, L4.1's pour |
| 750 / 652.6 / 841 | 395.5 / 408 / 395.6 | 0 / 90 / 0 | 8.02 / 7.93 / 8.39 | C24.2 W, C26.2 S (VDD), C19.1 W (RESET_N), bottom pour |
| 186 | 320.6 / 355.7 | 0 | 8.15 / 7.94 | C4.2 / C3.2 (CAM_VCC14 / 16) W: N1's right edge |
| *1343.8* | *230* | *90* | *8.84* | *U4.5 (VIN) S, eastg54 (place 16; stain, thr 140)* |
| *1166.5* | *217.5 / 252* | *0* | *7.37 / 7.33* | *R19.1 / C23.1 (VDD) E: the sliver's W side (place 4)* |

**Lands: 8.14 +- 0.21 raw (24 spots, 7.79-8.53) -> design 7.94: one value fits (0.2 mm = 7.87).** All 27 incl. the two italic rows
8.11 +- 0.32. Not pour-made (free edges, section 8): R2.4 / R2.1 W 11.85 / 15.2, X1.3 W 10.88, FID5 N 15.1.

**(b) U2 ball lands** (radial). Circle fits of the pour arc about K9 / K8 / A8: gap 7.39 / 7.85 / 7.82 (r 15.14 / 15.32 / 15.21,
rms 0.7-0.8, 51-55 rays) -> **7.69 raw = 7.49 design (0.19 mm = 7.48)**. The arcs are **eccentric**: centred ~1.0 / 1.5 above K9 / K8
and ~0.5 below A8 (toward the board's middle), so radial cuts read 6.35 / 6.82 / 6.62 below K9 / K10 / K8 and 7.33 above A8, 7.85 / 7.58
diagonal from A7 / A6 (to the top pour's piece ends). A9 (no net) 10.06 above (free edge, place 6). No pour reaches between balls
elsewhere (U2's field is tracks; the top pour and the K-row strip only).

**(c) Tracks** (raw; plateau end = drawn track edge)
| x | y | cut | raw | note |
|---|---|---|---|---|
| 640 / 670 | 364 | 90 | 7.65 / 7.75 | K-row strip bottom -> CAM_DATA0 (thin) |
| 940 | 214 | 90 | 7.97 | J2-area pour (eastg41) top -> USB0_DP |
| 280 | 366 | 90 | 7.44 | westg01 -> CAM_VCC16 wide trace (bottom side) |
| 267 | 220 | 0 | 7.39 / 7.66 | westg01 channels both sides of the VW009-C16.1 **GND** trace (same net, cut like other-net) |
| 450 | 318 | 90 | 7.04 | westg03 band -> TP9's +2V8 trace |
| 950 / 1050 | 269 / 268.5 | 90 | 7.00 / 6.75 | J2-area pour / L3.5's dead-end band -> USB0_ID (F1-VE023) |
| 107.5 | 216 | 0 | 6.89 / 6.91 | westg01 both sides of VW015-R28.2 (CAM_VBIAS) |
| 950 / 975 | 193 | 90 | 6.72 / 6.62 | band A (eastg42) bottom -> USB0_DM |

**Tracks: 7.21 +- 0.45 raw (13, 6.62-7.97) -> design 7.0 (0.18 mm = 7.09). Two values vs lands (0.9 below).** One track value fits
only within +-0.8: a low group 6.6-7.0 (band A / USB0_DM, VW015-R28.2, the USB0_ID run, TP9's trace) and a high group 7.4-8.0 (K-row
strip, J2 pour / USB0_DP, the wide traces). Not by width or net. Free edge: bottom pour 11.35 below CAM_DATA0 (place 2).

**(d) Other-net via rings** (ring edge -> pour; `circle` e2 / e3 and radial `cut --dark --len 20` through the centre)
| via (net) | readings raw | note |
|---|---|---|
| VW005 (+2V8) | fit 8.51; W 8.48, E 8.49, N 8.97 | westg01 |
| VW015 (CAM_VBIAS) | fit 8.23; W 8.33, E 8.21 | westg01 |
| VW027 (CAM_DATA1) | fit 8.73; W 8.36, S 8.43 | westg03 |
| VCW032 / VCW033 (SPIFI) | fit 8.35 / 8.47; W 8.63, E 8.06, S 7.96 | bottom pour, no B.Cu trace |
| VCE034 (RESET_N) / VCE033 | fit 8.48; W 8.40, E 8.48 / fit 8.98 (rms 3.1) | bottom pour |
| VW025, VW022, VW024 | E 8.73, S 8.07 / W 8.18 / S 8.58 | westg01 |
| VE015 (L ring), VE007, VCE007 | W 8.63, E 8.63 / W 8.53 / E 8.10, S 8.53 | east pours |

**Via rings: 8.43 +- 0.23 raw (27, 7.96-8.97) -> design 8.23 (0.21 mm = 8.27; 0.2 mm would be 0.36 closer).** One value fits where
the pour wraps the via. **Doubtful cluster:** 12.1-12.9 from the ring in other directions (VW013 N/E/S 12.2, VW016 E/S 12.4, VW020
W/N/S 12.4-12.5, VW024 N 12.6, VW026 W/N 12.7-12.9, VE006 W 12.2, VE007 E/S 12.2-12.35, VE023 E 12.25, VCE007 N 12.15, VW022 E 12.2,
VW025 W 12.6, VW027 E 13.0, VCW030 N 12.6, VCE031 N/S 12.9 / 12.1); circle fits at r ~20 find **no circle** there (rms 14-30), so
these are edges of other items' clearances or free edges, not a second via clearance; the dense ones (VW013 / VW016 / VW020 / VW024)
lie in pocket K1 (section 8).

**(e) Holes** (radial / `circle`)
| hole | ring / disc r | pour edge r | gap raw | note |
|---|---|---|---|---|
| H1 | ring 47.68 | 56.32 (fit, 56/61 rays) | 8.65 (S 8.97, E 8.41) | westg01 |
| H4 | ring 26.48 | 33.50 | **7.02** (E 6.96, N 7.06) | place 10 |
| H5 | ring 26.33 | none within r 45 | > 18 | free edge (place 11) |
| H3 | ring 48.07 | lobe NW 8.59, W 18.2, SW 19.8 | -- | place 13 |
| TH2 (SHUTTER_A) | ring 29.86 | NW 8.62, S 10.2, N 16.8, W 17.3 | -- | westg03 arc, place 12 |
| H2, TH1 | ring 47.77 / ~29 | no pour round them | -- | laminate |
| NPTH H6 / H13 / H9 / H10 / H11 / H12 | -- | dark disc r 22.97 / 23.04-23.25 / 23.16 / 23.0 / 23.35 / 23.39 | 8.2-8.6 from the 29.53 bore | H13 N cut 8.19; H7 / H8 sit in bare laminate (+-30 dark) |

**NPTH: disc r 23.17 +- 0.17 (d 46.3; design r 23.07) -> 8.3 from the bore edge (0.21 mm).** Ring-type holes where the pour follows
them: 8.6 raw (H1, H3 NW, TH2 NW) = the via value; H4 7.0 is the exception.

**(f) Pour -> other-net pour:** only one clean spot on B.Cu: westg08 (+2V8 band end) -> westg03 strip **8.69** at (395, 287) (pour-pour
~ the land value). westg08 -> U1.2 (GND land) 7.34 at (407, 240) (place 7); eastg56 blob -> TP7's VDD track 8.63 at (1182, 280).
**(g) Fiducials:** FID4 fit 8.85 (S 8.78, E 8.32); FID5 W 8.59 (N 15.1: place 14); FID6 has no pour round it. -> ~8.6 raw = the via value.

## 2. Cut-out shape at land corners
Distance d from the drawn land corner to the pour along the 45-deg diagonal (`edges`); r = (c*1.414 - d) / 0.414 with the side gap c:
R28.1 BL d 10.21 (r 3.0), C28.2 TR 9.83 (2.9-3.9), C26.2 BL 10.07 (2.8-3.4), C24.2 BL 10.22 (3.0), C19.1 BL 11.02 (1.1-2.0), L4.2 BL
10.65 (1.8-2.3); C26.2 BR 12.4 / U1.3 TL 12.5 (other items). **Photo corner radius ~2.7 raw (1-4), not KiCad's r = clearance (~8):**
KiCad puts the fill ~2 closer to every other-net land corner (d 7.9 vs 10.2 design) -- small, systematic (place 15). The land corners
themselves read ~1.1 rounded on the photo (etch).

## 3. Joins
- **Via reliefs** (radial `cut --dark` in spoke-free directions, ring edge -> relief edge): VW002 E/W 10.90 / 11.74, VW004 S/E/45
  11.19 / 11.50 / 11.44, VW008 N/S 11.28 / 11.49, VW010 N 10.86, VW033 S/45/-45 11.70 / 11.57 / 10.07, VW014 W 12.13, VE005 N/E 10.96 /
  11.03, VCE015 S/W 11.55 / 11.07 -> **gap 11.28 +- 0.48 raw = 11.08 design (0.28 mm = 11.02)**. Spokes (width across mid-gap, `cut` at
  r 12): **5.80 +- 0.23 raw = 6.0 design (0.15 mm = 5.91)**, at 0 / 90 deg only. The relief's outer edge is not a clean circle where
  other clearances merge (VW004 / VW006). Gap pieces' ends: rounded (by eye on `relief_VW004.png`, r ~2-4; not measured).
- **Spokes per via (exceptions everywhere: one standard count does not fit):** VW002 S only; VW004 N + W; VW008 W (+ E neck 10.2 to
  C27.1); VW010 S + W (+ E neck 9.6 to R22.1); VW033 N + E + W (S closed); VW014 S + E; VE005 S (+ W trace from U6.1); VCE015 E only.
  Solid: VW007, VW028 (cuts 14.5-18 copper), VW003 (in J3), VW011, VW012, VCE016, VCE035, VCW031 (S side), VCE032 (wide neck).
  Closed gap (no spoke; joined by a track or not at all): VW009 (TBA024), VW029 (trace from C3.1), VE031 (track to L4.1).
- **Pad pockets** (thermal pads): gap C16.1 S / W 9.91 / 9.90, C4.1 N 10.35 -> **10.05 raw = 9.85 design (0.25 mm = 9.84)**; spoke
  width **5.87 +- 0.20 raw (20 spokes) = 6.07 design (0.15 mm)**; pocket outer corner (diagonal d): C16.1 BL 12.83 (r 2.8), C15.2 NE
  13.05 (2.3), C7.2 NE 12.59 (3.4), C4.1 NW 12.86 (2.8-4.3) -> **corner r ~3**. Spokes: C16.1 W/E/S (N = trace TBA024); C4.1 N/W + E
  (into N1), C3.1 W/E; C7.2 N/E/S (W = trace); C10.2 N (band) + S (lobe); C9.2 / C8.2 / C6.2 N (band); C18.1 N/E; C21.2 W/S; C15.2
  N/E/W/S; C28.1 N (+ E link to VW007); C26.1 S/E (+ broad W join); U6.1 S; J4 S + W end; J3 two spokes (NE / SW, reviewers).
- **Unusual joins:** C24.1 closed pocket (joined only by the VCW031 link; crop `K5_C24.1.png`); bridges R24.1 E (5.8-6.1, reviewer),
  L4.1 E (5.8), C19.2 W (~6): spoke-width bridges into strips; Q1.1 open on its E side (broad); C5.1 N neck 5.96; VW011 ~12 neck.
- **U2 balls joined to a pour:** A5 / A4 / A3 / A2 by one N finger each, **6.03 +- 0.23 raw** (spoke width); their pockets are the
  "W-notches" (A4 SW diagonal 15.2 = pocket + neighbour). A1 not joined (gap along the top pour's slanted east end). No other ball.

## 4. Edge pull-back (from the drawn outline; `edgeline --thr 150`)
| side | spots | edge (mean) | pull-back mean / sd / range | note |
|---|---|---|---|---|
| top, west pour x 212-350 | 14 | y 22.98 | 22.98 / 0.16 / 22.57-23.17 | FID4's and H1's clearances break it at x 140-210, 257-301 |
| top, J4 pour x 409-445 | 5 | y 21.52 | 21.52 / 0.41 / 20.86-21.96 | 1.6 nearer the edge (place 8) |
| top, U2 top pour x 637-865 | 16 | y 23.71 | 23.71 / 0.19 / 23.49-24.30 | lower edge at VCW003 (x 688-701) 26.1-26.3 not used |
| **top, all** | 35 | | **23.1** (one line within +-0.5 except J4: -1.6) | |
| **bottom** x 150-880 | 22 | y 440.49 | **31.90 / 0.38 / 31.47-32.59** (one line fits) | H10-H12 and lobes break it; J1 pour bottom = the J1.6 / J1.8 land ends |
| left | 4 | x 30.3-31.5 (y 141-168 only) | **30.7** (tangent fit) | below y ~170 the pour ends at x ~55 (H4 / H7 / H8, VW014 / VW017 / VW021): free edge, K3 |
| right | 0 | -- | -- | no B.Cu pour reaches the right side (laminate x > ~1358) |

**Top 23.1 vs bottom 31.9: 8.8 apart** (both read cleanly; the outline is the reference, as the brief says) -- worth a look by the
orchestrator. **Top-left corner: the pour's own arc, R 131.0 about (161.70, 154.00), tangent to x = 30.7 and y = 23.0**, rms 0.30, max
0.61 (12 points at 182-202 and 250-265 deg; 206-245 deg are J3's land / H6); radii about the outline centre run 128.3 -> 135.7, so it is
**not concentric** with the outline arc (R 158.9). **Bottom-left corner:** no pour along it (H5's ring, H9 / H10 discs and the bare band).
Right corners, H2: no pour; H3 / H4 / H5 see section 1(e).

## 5. Narrowest pour copper
| piece | raw width | gaps that make it | rules reproduce it? |
|---|---|---|---|
| N1 x ~186 (westg01, C15.2's join) | 3.38-3.96 (step 5a), 3.7 at y 338 | W: C4.1 / C3.1 pockets (10.0), E: C4.2 / C3.2 land clearance 7.94-8.15 | yes: 21.68 - 9.85 - 7.94 = 3.89 design, if pockets are square (round r 10 corners would bulge N1 to x ~179 between the rows) |
| GND band y 319 (x 983-1119) | 3.53 (x 1050); 3.2-4.2 (reviewer) | N: VDD lands 7.85-8.08; S: C*.2 pockets | yes, 3.86 design |
| sliver x ~1173 (eastg56) | 3.58 (y 190), 5.69 (y 235) | R24.1 pocket / R24.2 8.2; at R19: 7.37 / 8.23 | yes at R24 (3.88); at R19 / C23 one rule gives 5.47 raw vs 6.07 |
| strip x 950.8 / sliver x 744.5 | 3.6-4.0 / 3.6-3.8 (reviewers) | C21.2 / C24.1 pocket + C21.1 / C24.2 clearance 8.11 / 8.02 | yes (~3.9) |
| C7.2's finger x 389-400 | 11.41 (y 310) | free top end | outline |
| westg08 band x 393-404 | 7.21 (y 255.6) | R2 ends (same net) / U1.2 7.34 | outline + place 7 |
| VE012-VE013 bar | 14.90 tall | -- | outline |
All 0402-row strips are the same construction: 1.0 mm pitch minus the land (21.67) minus pocket 9.85 minus clearance 7.94 = **3.88
design** -> `min_width` <= ~3.5 keeps them. Thinnest pieces anywhere: these strips (3.4-3.8 raw). Slivers joining nothing: the top
pour's tooth at x ~765 (hangs from the pour, no join), the x 744.5 dead end, L3.5's dead-end band, C7.2's finger.

## 6. Free edges (not made by other-net copper)
West pour E edge x ~345.5 by R2 (y 225-285); the left boundary x ~55 (y 160-350); bottom pour top edge y ~383 (x 590-625, above
CAM_DATA0's channel); top pour W piece's bottom above A9; the top pour's slanted east end (877, 26)-(866, 41) (45 deg); C7.2's square
finger top (y ~291); the X1 stub's E side; FID5's N side; H3's W lobe end, TH2's N / W arcs, H5's surround. Straight or 45 deg except
the arcs about H3 / TH2 (not concentric).

## 7. Fill style, islands, stains, text
Solid fill everywhere (no hatching). **No floating copper island found** on B.Cu (every piece reaches a pad, via or track; the dead
ends above are attached). Stains (laminate darker reddish-brown, both sides dark: no false copper, but Otsu drops to thr 134-140):
x 920-1005 / y 60-130 (round X1), x 1020-1070 / y 190-275 (between L3's rows), x 360-420 / y 220-290 (round U1 / R2), round U4
(x 1240-1290, y 180-250). Yellow flux / solder rings at VW027 (408, 403) and two vias near (790, 400) / (785, 423). Grinding scratches
everywhere (thin straight lines; none bridges a gap). No copper text or logo on B.Cu.

## Proposed values (B.Cu)
| item | raw | design | round metric | note |
|---|---|---|---|---|
| pour -> lands (SMD, TP, oval) | 8.14 +- 0.21 | 7.94 | **0.2 mm = 7.87** | 24 spots |
| pour -> tracks | 7.21 +- 0.45 | 7.01 | **0.18 mm = 7.09** | 13 spots; scatter 6.6-8.0 |
| pour -> other-net via rings | 8.43 +- 0.23 | 8.23 | **0.21 mm = 8.27** | 27 readings |
| pour -> U2 balls | 7.69 (fits) | 7.49 | 0.19 mm = 7.48 | arcs eccentric 0.5-1.5 |
| pour -> plated hole rings, fiducials | ~8.6 (H1, H3 NW, TH2 NW, FIDs) | ~8.4 | as vias (0.21 mm) | H4 7.0 exception |
| pour -> NPTH bore | disc r 23.17 | 8.3 from the bore (r 23.07) | 0.21 mm | H6-H13 |
| pour -> other-net pour | 8.69 (1 spot) | 8.5 | as lands / vias | |
| via relief gap / spoke | 11.28 / 5.80 | 11.08 / 6.00 | 0.28 mm / 0.15 mm | 0 / 90 deg, spoke set per via; ends rounded r ~2-4 (est.) |
| pad pocket gap / spoke / corner r | 10.05 / 5.87 / ~3 | 9.85 / 6.07 / ~3 | 0.25 mm / 0.15 mm | square pockets needed for N1 / the strips |
| clearance corner r at lands | ~2.7 | ~2.7 | -- | KiCad: r = clearance |
| pull-back top / bottom / left | 23.1 / 31.9 / 30.7 | same | -- | right: none |
| top-left arc | R 131.0 about (161.70, 154.00) | | | tangent to both sides |
| min_width | strips 3.4-3.8 raw | <= 3.5 | | |

## 8. Where one rule will not reproduce the photo (crops `work\B\views\zsb\<name>.png`, `--overlay none`)
| name | where | photo vs rule | length / size |
|---|---|---|---|
| P_R2W | west pour E edge x ~345.5, y 225-285 (R2.1-R2.4 W) | 11.85-15.2 vs 7.94: fill ~4-7 closer | ~60 long; joins K1 |
| P_DATA0S | bottom pour top edge y ~383, x ~590-625 | 11.35 vs 7.0 from CAM_DATA0 (its N side 7.7) | ~35 x 4 |
| P_BANDA | band A bottom, x 940-985, y 188.4 | 6.6-6.7 to USB0_DM (the track low group) | ~45 |
| P_SLIVER | sliver x ~1170, y 205-265 (R19.1 / C23.1) | W side 7.33-7.37 vs E 8.23: one rule widens it ~0.6 | ~60 |
| P_X1STUB | band-A stub x 908-914, y 132-150 | 10.9 from X1.3 vs 7.94 | ~18 |
| P_A9TOP | top pour above A9, x 615-635 | 10.06 vs ~7.5 (A8 7.33) | ~20 |
| P_U1.2 | westg08 band E edge x 404, y 233-247 | 7.34 to U1.2 (GND land) vs 7.94 | ~15 |
| P_J4TOP | J4 pour top edge x 405-450 | pull-back 21.5 vs 23.1: one line cuts it 1.6 | ~45 |
| P_KROW | K-row strip under K10-K8 (x 575-665, y 349) | eccentric arcs: 6.35-6.8 below the balls vs 7.5 | strip ~1 thinner |
| P_H4 | H4 ring | 7.0 vs ~8.4 (H1 8.65): fill 1.4 closer if one rule | ring all round |
| P_H5 | right of H5 (x 78-95) | > 18 from the ring: no pour round H5 | ~30 |
| P_TH2 | TH2 N / W arc | 16.8-17.3 (NW 8.6, S 10.2) | ~half the ring |
| P_H3 | H3's W / SW lobe (x 1225-1256) | 18-20 (NW 8.6) | ~60 of arc |
| P_FID5N | above FID5 | 15.1 (W 8.6) | ~25 |
| (corners) | every other-net land corner in a pour | r ~2.7 vs KiCad r = c: fill ~2 closer along the diagonal | systematic, small |
| (U4.5) | U4.5 S side (1343.8, 223-232) | 8.84 vs 7.94 | ~25 |
| (track groups) | low 6.6-7.0 vs high 7.4-8.0 | one track rule misses each group by ~0.4 | -- |

## Pockets without a cause (bare laminate inside a pour, no other-net item makes it)
| name | centre | box | would join if filled | crop |
|---|---|---|---|---|
| K1_VCC14 | (335, 300) | x 300-370, y 258-345 (minus the CAM_VCC14 diagonal's and VW020's clearances; parts > 16 from any other-net copper) | nothing new (GND westg01 round it) | `K1_VCC14.png`, also `c_vias.png` |
| K3_LEFTBAND | (45, 255) | x 30-58, y 160-350 between the outline line x 30.7 and the free left edge x ~55 (outside the H4 / H7 / H8 and VW014 / VW017 / VW021 clearances, e.g. (35-55, 277-294)) | nothing new (GND vias already joined) | `K3_LEFTBAND.png` |
| P_DATA0S area | (607, 378) | x 590-625, y 376-383 (strip above the bottom pour's top edge) | nothing new | `P_DATA0S.png` |
| P_R2W area | (351, 255) | x 346-357, y 225-285 | nothing new | `P_R2W.png` |
(The U6 pour's dark blocks (`K4_U6.png`) and the channel above C16.2 (`K2_C16TOP.png`) were checked: pockets / clearances of C18.1,
U6.1 and the CAM_VCC14 trace -- caused, not listed.)

## Doubtful spots
- The 12.1-12.9 via-to-pour readings (section 1(d)): not circles; drafters should check each with a crop.
- Track clearance groups (6.6-7.0 vs 7.4-8.0): measured on 13 spots only.
- Top / bottom pull-back 23.1 / 31.9: large difference; left side only 4 points.
- Relief gap pieces' end radius: by eye only (r ~2-4).
- U4.5 8.84 and the U4 area: stain, Otsu thr 135-140.
