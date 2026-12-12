# Board B step 6a: F.Cu pour-rule survey, surveyor `zsf`, 2026-12-01

Report only: no project file changed. Frozen build `--work s6a`. Raw tool output `work\B\views\zsf\r1.txt` .. `r8.txt` (spot lists
`s1.txt` .. `s8.txt`); helper `mb.py` only batches `measure.py`; `pe.py` / `pr.py` / `pc.py` / `ps.py` only reprint its output.
Crops (all `work\B\views\zsf\`): overviews `ov_w|c|e.png`, places `w_*.png`, pockets `pk_*.png`, joins `j_*.png`, necks `n_*.png`.

## Method
- Spots chosen by eye on `view.py` crops (zoom 2 overviews, 3-8 details). Gaps: `cut --dark --len 9-16` across the gap (the dark
  plateau between the pour edge and the item); round items: `circle` (anti-pad / relief / clearance radius = the dark->light edge
  outside the ring); spokes: `cut` (copper) tangent to the mid-gap circle (r 12.9 N vias, 13.9 L) in 8 directions, plus `level` at
  r 21 to see whether copper lies beyond each direction; edges: `edgeline` (pull-backs, J6 / J2 boxes, channel), `edges` along rays
  (corner arcs, L marks, cut-out corners). Otsu everywhere (levels ~80 / ~230); near the edge a fixed `--thr 155` (mid-level).
- Offsets (step 5a): F.Cu copper reads 0.2 wide, so **design gap = raw + 0.2**, design width = raw - 0.2, an anti-pad / clearance
  radius design = raw + 0.1, a copper radius raw - 0.1. One reading scatters +-0.2-0.3; I give raw and design values.
- About 650 readings (~520 cut / edge points, ~110 circles / levels).

## 1. Clearance pour -> other-net copper (raw gap; design = raw + 0.2)

| object | spots (x, y) / command | raw | design | note |
|---|---|---|---|---|
| (b) tracks | CAM_CTRL x 446.6 (y 160 / 180), CAM_FRAME y 314.8 (x 560 / 640 / 700, both sides), SCK x 595.7 (y 120 / 200, both sides), SCK y 273.3 (650 / 680), SIO3 y 237.1 (680 / 690), USB DM y 134.4 (1000 / 1040), DP (1000), g34 y 272.1 (1060 / 1090, both sides), RESET_N y 366.3 (990 / 1000, both), g39 x 826.9 (y 300 / 330, both), g41 x 947.7 (E side), g32 y 414.8 / g33 y 406.3 (1120 / 1150), g32 x 1278 (E side), g25 x 367.1 (W side), g30 diag (610, 418.7) / (620, 408.7) both, N6 / N3 / N4 / tongue strips both sides; `cut --dark`, 0 / 90 / 45 deg | **6.74 +- 0.20** (6.29-7.48, n 53) | **6.94** | one value fits (0.175 mm = 6.89); low: N6 lower side 6.29, VE020 island - g33 5.89 / 5.99; high: N3 diag 7.48, g41 7.07-7.13 |
| (a) 0402 lands | C12.2 E 8.79 (845, 30.6); N8 strip -> R26.2 / C13.2 / C12.2 / L7.2 8.28 / 7.85 / 8.03 / 7.84 (813, y 66 / 135.4 / 30.6 / 100.5); TFC025 -> R25.1 / R25.2 7.69 / 7.63 (732.5, 35); g03 -> C25.2 7.56 (657, 31); N4 -> R1.2 7.84 / 7.42 (495.5 / 490, 418) | **7.89 +- 0.38** (n 10) | **8.09** | |
| (a) U5 (SON) lands | U5.7 E 8.52 / 8.48, U5.6 W 8.74 (716 / 742, 215-222); U5.1-U5.3 tops 8.44 / 8.82 / 8.49 (y 404); U5.1 W from the N7 island 7.93 / 8.40 (641, 427 / 435) | **8.48 +- 0.25** | **8.68** | photo lands read 0.15-0.44 larger than drawn: from the drawn land ~8.8 |
| (a) U3 bond fingers | finger tips (296.8) to the die copper edge x 288.3: U3.3-U3.6, U3.10, U3.17, U3.18 (`cut` at x 291) | **8.42 +- 0.15** | **8.62** | the die edge is one straight line x ~288.3 (rule-made by the aligned tips) |
| (a) J2 lands (0.5 mm FPC) | tops (y 172) 6.72 / 6.63 / 6.54; J2.1 W 7.05 / 6.91; J2.5 E 7.33 / 7.69; box edges `edgeline`: top y 170.07 (rms 0.19), W x 899.71 (0.07), E x 1004.51 (0.10) | **6.98 +- 0.38** | **7.18** | **not the land value**: J2 is cut like a track (box: W 7.2 / top 6.9 / E 7.7 from the drawn lands) |
| (a) J2.MP tabs (no net) | R tab E 8.36, top 8.01, bottom 9.42; L tab top 8.22, bottom 7.86 | 8.37 (7.86-9.42) | 8.57 | |
| (a) J6 lands | J6 sits in a bare rectangle (below, W1): land -> edge 10.95 W, 12.45 E, 13.94 top, 16.1 bottom | -- | -- | not a clearance |
| (a) TH1 / TH2 (netted PTH) | TH1 E 6.95 (550, 47.6), S 7.86; TH2 E 6.65 (511, 362), S 9.81 (476, 396), N 15.1 | 6.65-9.81 | 6.85-10.0 | no single value: W5 |
| (c) other-net via rings | `circle` anti-pad radius at VW005, VW015, VW018, VW019, VCW013, VCW017, VCW021, VCW025, VCE034, VE002, VE003, VE004, VE007, VE026, VCE022, VCE029, VCE024, VE024 (rms <= 1.4 mostly) | anti-pad r **16.08 +- 0.11** (15.90-16.39, n 18) | r 16.18 (d 32.4) -> gap to the 15.5 ring **8.43** | one value; L via VE017 (other net) gap 8.19 raw (N2); VE016's circle unclean |
| (d) H1-H5 rings | H1 `circle` 8.27 + cuts W / E / S 8.72 / 8.45 / 8.25; H2 S 7.81; H3 N 8.31; H4 `circle` 7.84, E 8.03; H5 E 8.25 | **8.21 +- 0.27** | **8.41** | = the via value |
| (d) H6-H13 (NPTH d 29.53) | clearance radius: H13 22.97 (`circle`, rms 0.9), H6 22.75, H7 22.9, H9 23.2, H10 23.0, H11 23.0, H12 22.9 (cuts) | r **22.96 +- 0.13** | r 23.06 (d 46.1, 1.17 mm); hole -> pour **8.30** | H8 / H5 / H9 / H10 merge with each other and the pull-back |
| (f) fiducials | FID1 r 22.25 (land 13.54), FID3 21.91 (13.95) `circle`; FID2's clearance merges with traces | r 22.08 | r 22.18 (d 44.4) -> gap to the 27.44 land **8.46** | |
| (e) pour -> other-net pour | the VDD band (C25.2 + VCW003 + R25.1, x 668-722, y 23-37) to the GND band of g03 (y 47.4-57): (690 / 700, 43) | **10.37 / 11.00** | 10.6-11.2 | the only F.Cu place of two pours of different nets side by side (W3) |
| test lands | none on F.Cu (TP1-TP9 are on B.Cu) | | | |

**Per type**: tracks 6.94; vias 8.43, plated rings 8.41, NPTH 8.30, fiducials 8.46, lands 8.1 (0402) / 8.6 (U3) / 8.7 (U5) /
8.6 (J2.MP) -> **one "land / via / hole" value ~8.4 (0.213 mm) fits all of these within +-0.35**; the exceptions are J2 (7.18) and
TH1 / TH2 (W5). Tracks are clearly a second value (1.5 below). If per-type land values are wanted: 0402 8.1, U3 8.6, U5 8.7.

## 2. Cut-out shape at rectangular lands
Diagonal `edges` from the land corner to the pour edge, against the two straight side gaps (a square corner gives sqrt(a^2+b^2),
KiCad's round corner (r = clearance) gives the clearance itself):

| corner | side gaps (raw) | square | KiCad round | photo | corner radius rho = (square - photo) / 0.414 |
|---|---|---|---|---|---|
| J2.1 NW (906.9, 177.0) | 7.2 / 6.9 | 9.95 | ~7.0 | 8.6 | 3.3 |
| J2.5 NE (996.8, 177.0) | 7.7 / 6.9 | 10.33 | ~7.3 | 8.97 | 3.3 |
| J2.MP right tab NE (1029.3, 223.1) | 8.36 / 8.01 | 11.58 | ~8.2 | 10.2 | 3.3 |
| U5.1 NW (646.3, 411.4) | 8.2 / 8.44 | 11.77 | ~8.3 | 10.5 | 3.1 |
| R1.2 NW / NE (486.7 / 504.4, 422.3) | ~7.8 / 7.8 | ~11.0 | ~7.8 | 9.5 / 9.6 | 3.4-3.6 |

**The original's cut-outs are rectangles with small corner radii, ~3.3 (0.085 mm)**, not KiCad's arcs of r = clearance about the
land corner. KiCad will leave ~2 mil more copper diagonally at each land corner (a ~5 mil^2 sliver per corner): below 1x visibility.

## 3. Joins (spoke widths raw at mid-gap; design = raw - 0.2)
**Via reliefs (N vias)**: relief outer radius **18.03 +- 0.19** raw (17.59-18.42, n 17) -> design r 18.13 (d 36.3), **gap from the
15.5 ring 10.38** (0.26 mm = 10.24 within noise). **Spokes 6.10 +- 0.29 raw (n 82) -> 5.90 design (0.15 mm)**, at 0 / 90 deg
(N / E / S / W) on every via but VW003. Spoke width across the radius (VCW031 N, VE011 E, VW004 N, VCE001 S, VE035 W, VE021 W):
r 9: 6.05-6.48, r 10.5-13.8: 5.8-6.6 (constant), r 15.3: 6.76-7.07, r 16.8: 9.4 / open -> **parallel spokes; the gap pieces' outer
corners rounded rho ~4.5-5 (about half the gap), the inner corners (at the ring) sharp (rho <~ 1)**. Ends: `j_ve005.png`,
`j_vcw031.png`, `j_vw002.png`. **L vias**: spokes 5.5-6.4 raw at r 13.9; relief radius VW032 18.61 (gap 9.9 from the 17.6 ring),
VE010 16.82 (sector circles): not settled (2 readings), take the N values unless the drafter sees a difference.

Spoke directions (cut at mid-gap; "Cu beyond" = `level` at r 21 is copper):
| group | via | spokes | Cu beyond without a spoke | note |
|---|---|---|---|---|
| g01 | VW007, VW009, VW028, VW029, VW030, VW031 | **solid** (no relief) | | |
| g01 | VW003 (L) | **NE / SE / SW (45 deg)** | | the only diagonal relief; sits on the TL corner arc |
| g01 | VW011 | N, E (+ U3.1's track from SW) | **W** (copper at x < 308) | W gap piece runs on round NW (`pk_VW011_W.png`) |
| g01 | VW014 E, S; VW017 E; VW021 N, E; VW032 (L) N, E, W | | | VW021's S faces H5's ring |
| g02 | VW001 (L) E, S, W; VW002 N, S, W; VW004 N, E, W; VW008 E; VW010 E, S; VW012 N; VCW026 E, S, W | | | |
| g03 | VCW002 | E (7.8 wide), S, W | | |
| g10 | VCW022 | **broad** (N 9.1, E 14+, SE 7.9, S 4.6 at mid-gap) | | +2V8 region; one relief-like void SE (PK-G10) |
| g17 | VE001 (L) E, W; VE005 S, W (N / E closed by VE003's / VE006's anti-pads); VE010 (L) N, S, W; VE011 E, S, W; VE012 S; VE013 N, E, S; VE014 N, S, W; VE018 N, W; VE021 N, S, W (E = VE022's ring); VE022 N, S; VE035 N, S, W; VE036 (L) E, W; VCE001 E, S, W; VCE025 E; VCW031 N, E, W; VCE032 N, E + S link (track) to U5.4 | | | |
| g38 | VCE016 S; VE031 E, S, W (+ 8.6 of copper NW at mid-gap: a neck?) | | | |
| islands | VCW024 E; VCW027 N, W; VCW029 E; VCE015 S; VE029 W; **VE020 E only** | VE020: **N and S** (its relief lobes run into the island) | | `j_VE020.png` |
| g06 / g11 | VCE002 E = track to R26.1; VCW009 S = neck / track to C22.1 | | | |

Every other "missing" direction faces other-net copper or bare laminate at r 21 (rule-consistent). One-spoke reliefs (VW008, VW012,
VW017, VE012, VCE016, VCE025, VCW024, VCW029, VCE015, VE029, VE020) will be "starved thermal" DRC items (KiCad's default needs 2):
step 8. **Pads**: **R26.1, L7.1, C13.1 (g06) each join the N8 strip by one E spoke** (5.7 / 5.8 raw at x 806, on the land centre
lines y ~66 / ~100.5 / ~135) across a pocket **10.2 raw (10.4 design = the via relief gap)**: pad reliefs, 1 spoke E; their pockets
are square (`pk_N8_slots.png`). C22.1: broad neck W (5.85-6.45 raw, y ~131.5) from its left GND area; C25.1 solid in g03 (all light,
`level` 232-239); U5.4 solid on its E side + VCE032's link N; R1.1 neck N (6.4) to the N4 sliver + VW033 link (track); U5.8 broad
into g10; C22.2 / L6.1 by tracks; U3.1 track to VW011, U3.13 / U3.15 bars (tracks).

## 4. Edge pull-back (from the drawn outline)
| side | spots (`edgeline`) | edge | pull-back mean / spread | one line? |
|---|---|---|---|---|
| top (y 0) | g01 x 212-256 22.8-23.4, x 302-372 23.2-23.3 (rms 0.1); g02 x 447-483 23.3-23.4; g03 x 628-646 22.8; VDD band x 670-718 22.4-22.8; VCE001 pour x 850-880 23.9-24.4; g17 x 920-1215 23.4-24.0 (fit rms 0.11, tilt -0.10 deg); x 1256-1274 23.0-23.3 | | **23.3**, sd 0.44, 22.4-24.4 | within ~0.5 except the VDD band / g03 (0.7 high) and x 850-880 (0.8 low) |
| right (x 1383.89) | y 104-241, 277-361: 1355.2-1355.7 (fit 1355.38, rms 0.13) | | **28.5**, +-0.2 | yes |
| bottom (y 472.39) | g17 x 840-1275 440.7 (rms 0.11); west between the holes x 150-174 439.5, 226-235 439.7, 283-292 439.6, 333-370 440.1, 449-461 440.1, 488-497 440.0, 604-635 440.3 (`--thr 155`) | 440.3 | **32.1** (east 31.7, west 32.3-32.9) | within ~0.6 |
| left (x 0) | only y 145-165: x 30.1-30.8 (`edges` rays); the rest of the left end is the hole clearances | | **30.3** | short |
| TL corner | 18 points at 182-218 / 238-266 deg about (158.9, 158.9): pull-back about the outline centre runs 30.1 -> 23.3 | | | **own arc: centre (162.3, 154.6), r 132.0, rms 0.17**; tangent to x 30.3 and to y 22.6 (the top side's 23.3 within 0.7); not concentric with the outline |
| BL corner | rays 92-176 deg meet H10 / H9 / H5 clearances (r ~23) and H5's ring | | | **no pour arc**: hole clearances only (`w_BL_holes.png`) |
| right corners | H2 / H3 clearances reach the right pull-back line: no pour right of H2 (y < 104) or H3 (y > 362) or above / below them | | | **no corner arcs** (`c_tr.png`, `c_br.png`) |

The four sides differ (23.3 / 28.5 / 32.1 / 30.3): top + bottom 55.4, left + right 58.8. If the original had one pull-back, the routed
edge sits ~4.4 lower relative to the copper than drawn (orchestrator: compare with B.Cu / the outline re-read of step 9).

## 5. Narrowest pour copper (raw width; gaps on both sides raw)
| neck | width raw / design | gap side 1 | gap side 2 | do the rules reproduce it? |
|---|---|---|---|---|
| N2 (1114.4, 239.8) cut 41 deg | 1.38 / 1.18 | 8.19 to VE017's anti-pad (L via, USB_DP) | >= 9.2 to VE018's relief | 36.31 c-c - (8.8 + 8.43) - (7.75 + 10.38) = **0.96** design: yes, a little thinner |
| N4 (470-500, 413.6) | 2.28-2.45 / 2.1-2.25 | 6.54 / 6.64 to CAM_MCLK (y 403.8) | 7.82 to R1.2 (8.56 at x 470) | 16.33 between drawn edges - 6.94 - 8.1..8.4 = **1.0-1.3**: ~1 thinner (`neck_N4*` by wso) |
| N5 (704.9, 245.9) cut 45 | 2.53 / 2.33 | 8.26 (along 45 deg) | 6.56 | likely (not computed) |
| N6 (630-700, 324.8) | 1.95-2.06 / 1.75-1.86 (wso) | 6.73 / 6.55 to g21 | 6.29 / 6.29 to g25 | 15.37 - 2 x 6.94 = **1.49**: 0.3 thinner |
| N7 (659.5, 383) | 0.74 / 0.54 | 6.84 to the g30 diagonal | 8.37 (VCW030's anti-pad side) | about (9.76 - 2.17 - 6.94 = 0.65 from the track side) |
| N8 strip x ~811-815, y 25-150 | 3.5-3.9 / 3.3-3.7 (wso); 5.23 at y 30.6 | 10.2 pad pockets of R26.1 / L7.1 / C13.1 (same net) | 7.84-8.28 to the other-net 0402s | yes, with 1-spoke pad reliefs of gap 10.4 and land clearance ~8.1-8.4 |
| g17 below VE004 (1188.2, 108.1) | 6.01 / 5.81 | 6.94+ (J6 field top) | 7.01+ (VE004 anti-pad) | yes if the J6 field is a keep-out at y 111.15 |
| g17 tongue (1268, 343.7) / diag strip (1264.2, 347.2) | 4.93 / 4.55 (wso) | 6.59 / 6.66 | 7.46+ / 7.48 | yes (track gaps) |
| g17 x ~1053 / (1083, 136) / E of VCE032 / H2-VE009 | 9.69 / 14.6 / 12.5 / 13.3 (wso) | | | wide |
Thinnest pour pieces elsewhere: TFC024's GND finger x 607.1 (4.5-4.7 raw, between SCK and SIO3, 6.9 each side: a track already),
the TFC025 stub (5.5), N4's finger x ~477 (dead end). Slivers that join nothing: N4 + its finger + the blob (512-546, 411-433) (R1.1's
dead end), N5 / N6 (dead ends of the VCW024 / VCW027 islands).

## 6. Free edges (not made by other-net copper)
- The outer sides (pull-backs) and the TL arc (section 4).
- **CH1 channel** between g01 and g02 (both GND): straight vertical edges **x 374.61 (rms 0.12)** and **x 406.74 (rms 0.09)**,
  y 35-~225, empty 32.1 wide, open at the top pull-back (`w_CH1_channel.png`).
- **J6 field**: a bare rectangle **x 1136.5 - 1236.7, y 111.15 - 355.7** (top rms 0.10; left 1136.5 where no relief interrupts;
  right 1236.6-1236.8; bottom 355.6-355.8), straight sides (`w_J6_field.png`).
- The **U5 field** inside the SCK loop (x ~600-760, y ~60-175): bare around the U5 top-row vias (`w_U5_field.png`). With the via
  value 8.43 the anti-pads (d 32.4) on the 31.6 grid overlap, leaving only ~12-mil diamonds at the grid diagonals that join nothing
  (removed as islands): probably rule-made + island removal; the drafter should check its edge near C22.1's area / VCW009.
- N8 strip's left side and the J2 box are rule-made (pad pockets 10.4; J2 land value 7.2).

## 7. U3's die copper
- No outline of its own: it is g01's pour (continuous left, up and down); the **right side is the finger clearance**, one straight
  edge x ~288.3 at 8.42 raw from the aligned finger tips (296.8). A bluish film covers x ~95-290, y ~140-440 (die-attach residue).
- **Four L-shaped voids = the die placement marks** (etched): outer corners TL (121.1, 201.9), TR (285.4, 202.5), BL (120.7, 392.6),
  BR (284.9, 393.2) -> a rectangle **164.3 x 190.7** (4.17 x 4.84 mm), centre (203.0, 297.6) (U3's finger column centre y 297.3);
  arms 18.7-20.1 long, 8.2-8.6 raw thick (8.4-8.8 design), opening inward (`pk_U3_L_*.png`). On / at the die: VW015 (CAM_VBIAS) in a
  closed anti-pad (outside the marks), VW007 / VW009 above and VW028-VW031 below solid; no lands.

## 8. Fill, islands, stains, text
- **Solid fill** everywhere (no hatching).
- **Floating copper (no pad / via / track)**: (1) the N7 island x ~600-638, y ~410-443 (wso's box), joined to g17 only by the 0.75
  hairline N7; (2) **a new one: the piece x ~866-900, y ~178-212** east of VCE011 / north of the left J2.MP tab, dark all round on the
  crop (edges made by VCE011's anti-pad, the J2 box, the J2.MP tab's and the y 170.7 trace's clearances; `w_E_VCE011.png`): it joins
  nothing (no hairline seen) -> KiCad removes it as an island unless it is kept on purpose.
- Stains / films: the bluish film on the die area; yellow-green blob (150-175, 420-445) by H10 / H11; a yellowish band (65-75,
  395-415) between H5 and H9; yellowish rings on VW005's / VW003's surroundings; TH2's olive patch (440-446, 355-370) (n1_F); a
  greenish glow round H7 / H8 (laminate); grinding scratches everywhere (they give false 0.2-1.5 plateaus: dropped). None changes an edge.
- **No copper text or logo on F.Cu** ("PN 297", "MyRsky", the UL mark do not show in copper).

## 9. Proposed values (F.Cu; design values, the orchestrator decides)
| rule | value | basis |
|---|---|---|
| pour -> other-net track | **6.94** (0.175 mm = 6.89 fits) | 53 spots, sd 0.20 |
| pour -> other-net land | **8.4** (one value; per type 0402 8.1 / U3 8.6 / U5 8.7) ; **J2 lands 7.18** (local) | sections 1-2 |
| pour -> other-net via ring | **8.43** (anti-pad d 32.4) | 18 vias, sd 0.11 |
| pour -> plated hole rings (H1-H5) / NPTH holes / fiducial lands | **8.41 / 8.30 (d 46.1) / 8.46** -> the same 8.4 | |
| pour -> other-net pour | **10.6-11.2** (one place) | W3 |
| via relief (N) | gap **10.38** (relief d 36.3), spokes **5.90**, 0 / 90 deg where copper lies; gap-piece outer corners **r ~4.7**, inner sharp; VW003 at 45 deg | 17 + 82 readings |
| pad relief (0402s on the N8 strip) | gap **10.4**, spoke **5.5-5.6**, 1 spoke E, square pockets | 3 pads |
| solid joins | VW007, VW009, VW028-VW031; U5.4 E side; C25.1 | |
| cut-out corner radius at lands | **~3.3** (KiCad rounds with r = clearance) | 6 corners |
| pull-back | top **23.3**, right **28.5**, bottom **32.1**, left **30.3**; TL arc **c (162.3, 154.6) r 132.0**; no BL / right corner arcs | section 4 |
| min_width | below N7 0.54 (the narrowest kept neck) if N7 / N2 stay | section 5 |

## 10. Where one rule will not reproduce the photo (each with a crop)
| name | where | photo | one rule gives | crop |
|---|---|---|---|---|
| W1 J6 field | x 1136.5-1236.7, y 111.15-355.7 | bare rectangle, 10.95 / 12.45 / 13.94 / 16.1 from the lands | 8.4 round each land | `w_J6_field.png` |
| W2 J2 lands | box x 899.7-1004.5, top y 170.1 (around J2.1-J2.5) | 6.5-7.7 raw (7.18 design) | 8.4: ~1.2 more gap | `w_J2_box.png` |
| W3 VDD band - g03 GND band | x ~668-722, y 37-47.4 | 10.4-11.0 raw gap | 8.4 (land) / 6.94 | `w_VDD_band.png` |
| W4 TH1 / TH2 | TH1 E 6.95 / S 7.86; TH2 E 6.65 / S 9.81 / N 15.1 | 6.65-15.1 | 8.4 | `w_TH2.png` |
| W5 VE020 island - g33 | x ~1263.8, y 280-300 (~20 long) | 5.89 / 5.99 | 6.94: island ~1 narrower | `j_VE020.png` |
| W6 N4 / N6 | (470-500, 413.6); (630-700, 324.8) | 2.1-2.25 / 1.75-1.86 design | ~1.0-1.3 / ~1.5 | wso `neck_N4*`, `neck_N6*` |
| W7 C12.2 E side | (845, 25-45) | 8.79 | 8.4 (0.4) | `a_0402.png` |
| W8 land corners | every rectangular land in a pour | r ~3.3 corners | r = clearance | -- |
| W9 TL corner / left end | TL arc own centre; left side only y 145-165 | | outline-concentric arcs would be wrong by up to 7 | `w_TL_arc.png`, `w_BL_holes.png` |

## 11. Pockets without a cause (fill joins / changes; crops `--overlay none`)
| name | centre / box | what filling does | crop |
|---|---|---|---|
| PK-L1..L4 U3 die marks | L's with outer corners (121.1, 201.9), (285.4, 202.5), (120.7, 392.6), (284.9, 393.2); each ~20 x 20, arms 8.4 | removes the etched marks (joins nothing new) | `pk_U3_L_TL / TR / BL / BR.png` |
| PK-G10 void | x ~640-646, y ~199-208 (+2V8 region, SE of VCW022) | closes VCW022's lone relief piece; joins nothing new | `pk_G10_void.png`, `j_VCW022.png` |
| PK-VW011W | VW011's W / NW gap piece (x ~308-320, y ~188-212) | a W spoke to the copper at x < 308 (same group) | `pk_VW011_W.png`, `a_vw011.png` |
| PK-VE020 lobes | VE020's N / S lobes (x 1240-1257, y 245-252 / 265-272) | N / S spokes into its own island | `j_VE020.png` |
| PK-CH1 | x 374.6-406.7, y ~23-225 (open at the top) | **joins g01 and g02** (both GND, separate on the photo) | `w_CH1_channel.png` |
| PK-N8 slots | x 800.8-811, between the spoke stubs, y ~57-144 | merges R26.1 / L7.1 / C13.1 with the strip (already joined): rule-made if the pads get 1-spoke reliefs | `pk_N8_slots.png` |

## Doubtful spots
- J2.MP right tab's S gap 9.42 (others 7.9-8.4); TH2's N 15.1 may be made by other copper (not traced).
- VE031's NW 8.6 of copper at mid-gap (a neck or a 4th spoke): look at it when drafting g38.
- L via reliefs (VW032 18.61 vs VE010 16.82): two readings only. VW001's F ring read 7.0 by `circle` (damaged ring?).
- The E1 island (866-900, 178-212): looked closed on one crop at zoom 6; confirm before deleting it.
- C12.2 E 8.79 and the 0402 spread (7.42-8.79): one land value 8.4 leaves R1.2 / C25.2 / R25 0.3-0.6 wide of the photo.
