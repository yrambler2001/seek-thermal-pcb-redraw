# G5 method survey and fab probe g5m304: S304_full and S304_half (step 9, 2026-12-03)

Opus survey agent g5m304, report only plus the four probe variant files `S304_full/decisions/variants/jlcpcb.yaml` /
`pcbway.yaml` and `S304_half/decisions/variants/jlcpcb.yaml` / `pcbway.yaml` (global entries only, the prior answers
applied; the limits as read by the orchestrator 2026-12-03). Private builds `--no-photos --drc`: S304_full `g5pff`
(faithful), `g5pfj` (jlcpcb), `g5pfp` (pcbway); S304_half `g5phf`, `g5phj`, `g5php`. Helpers and raw outputs in
`work/sensors/g5m/g5m304/` (`geo.py` loader, `gaps.py` copper / hole / edge distances, `fills.py` faithful-vs-variant
fills, `necks.py` / `cwidth.py` narrow copper, `mask.py` webs and land openings, `drcl.py` DRC by kind, `crop2.py`
photo | drawing crops, `zc_gerber.py` zonecheck on a private Gerber export; `gaps_*.txt`, `fills_*.txt`, `mask_*.txt`,
`build_*.log`). Units mil unless written mm. Positions are board coordinates (origin the outline's top-left, y down).

Summary: **JLCPCB and PCBWay give the same copper findings on both boards** (the fills are identical; PCBWay only adds
the 0.25 mm edge pull-back on S304_half's F pour corner and its plated-hole ring class); every kind maps to a prior
answer except two small new kinds (S304_full H2's ring at PCBWay, merged openings on both boards) and the thickness.

## Builds

| build | readback | DRC (violations / unconnected; excluded) | by kind |
|---|---|---|---|
| S304_full g5pff (faithful) | 0 | 0 / 0; 1 excluded (EXF01 V057) | - |
| S304_full g5pfj (JLCPCB) | 0 (80 tracks widened to 4, 10 zones min width 4, 0 silk widened) | 26 / 0; 1 excluded | 13 clearance, 5 hole clearance, 8 connection width (warning) |
| S304_full g5pfp (PCBWay) | 0 (the same) | 22 / 0; 1 excluded | 13 clearance, 1 annular (H2), 8 connection width |
| S304_half g5phf (faithful) | 0 | 0 / 0 | - |
| S304_half g5phj (JLCPCB) | 0 (83 tracks widened, 11 zones min width 4, 0 silk) | 9 / 0 | 4 clearance, 3 hole clearance, 1 annular (H1), 1 connection width |
| S304_half g5php (PCBWay) | 0 (the same) | 6 / 0 | 4 clearance, 1 annular (H1), 1 connection width |

No PROBLEM lines. Tool lesson from the probe (fixed in the files before these builds): KiCad takes the **last
matching** custom rule, not the largest; a first `jlc_pth_inner` (hole_clearance 0.3 mm on inner layers) that also
matched zones replaced the planes' own larger cut-outs (`plane_TH_In1` 17.0, `plane_H2_In1` 12.4, S304_half
`plane_TH_hole_In1` 16.1) and grew the In1 plane in to 11.81 round TH1 / TH2 / H2. The rule now reads `A.Type != 'Zone'
&& ...`; the planes keep their measured cut-outs (all >= 11.81 already). The drafters' fab rules must do the same
wherever a faithful zone rule is larger than the fab's limit.

---------------------------------------------------------------------------------------------------------------------

## S304_full (PCB2436 REV3)

### 1. Materials

- **Mask**: blue on both faces (`work/sensors/g5m/g5m304/mat_S304_full_F.Mask.png`, `mat_S304_full_B.Mask.png`): the
  sensor side a thin blue mask with one window to the outline (the cream / bare field round the die: the bond lands, the
  die strip, 6 vias V002 / V003 / V060 / V063 / V065 / V066, H1-H3), TH1 / TH2 their own openings; the component side
  land openings only plus H3's printed circle (GMB01).
- **Silk**: white, component side only (16 designators, "PCB2436", "REV" + "3", U2's dot). No sensor-side silk.
- **Finish**: **ENIG** -- the never-soldered lands are pale gold: TP1-TP17, H1 / H3's component-side rings
  (`mat_full_H3B.png`), the bond lands in the window; the lands that carried parts (P3, L1-L3, the 0402s) are silver =
  solder left from removing the parts (as on C / D). The bond lands need a wire-bondable finish (ENIG at least).
- **Board text / revision** for the title block: "PCB2436 REV 3" (printed as "PCB2436" / "REV" "3"); fab marks on B.Fab
  (not printed): UL, the triangle, JK1, 94V-0, date code 1320.
- **Copper weights**: not readable on any photo (outer and inner).
- **Thickness**: see "The board thickness" below (both boards).

### 2. Probe files (`S304_full/decisions/variants/jlcpcb.yaml`, `pcbway.yaml`)

B's global entries, adapted to 4 layers (the table of the brief), the prior answers applied, this board's numbers in
every note:
- both: `min_track` 4 (80 tracks / 309 segments: the 2.76 class on F / B / In1 / In2 and F's three 3.94 die-strip
  run-ons), `via_drill` 0.15 mm (nothing changes: S 0.175 / L 0.218 mm), `zone_min_width` 4 (faithful B.Cu 1.0, F.Cu
  2.5, In1 2.0), `silk_min_line` 0.15 mm (nothing to widen: texts + U2's dot 0.21 mm), `rules` clearance / min_track /
  min_connection 4, an add_rule `*_clearance` 4 for every non-zone pair (zones keep pour_* / plane_*).
- JLCPCB: hole clearance 0.2 mm, hole to hole 0.2 mm, min hole 0.15 mm, min via 0.25 mm, annular 0.05 mm, edge 0.2 mm;
  add_rules `jlc_pth_ring` (annular 0.15 mm on pads), `jlc_pth_outer` (PTH hole to copper 0.28 mm, outer, zones
  included: 7a), `jlc_pth_inner` (0.3 mm, inner, zones excluded: see Builds), `jlc_pad_holes` (pad hole to pad hole
  0.45 mm).
- PCBWay: hole clearance 7 (4 layers), hole to hole 11, min hole 0.15 mm, annular 4 (9a), edge 0.25 mm (D's normal
  class); add_rules `pw_pth_ring` (annular 8 = 1 oz medium, q5a), `pw_pad_holes` (component hole 14 = medium).
- **Exceptions / exclusions at 4 / 4**: no step-8 spacing exception on this board (no `rules/` folder). **EXF01 (V057,
  via_dangling) kept** in both fab sets: the via and its F.Cu trace TF016 from U3.4 (widened 2.76 -> 4) are the
  original's dead end (U3_4 is a two-point net); a dangling via is no fab problem. The pour rules (incl. ZB04's
  `pour_U2band_B` 7.07, `pour_H2_outer` 7.58) are kept.

### 3. Builds: see the table above.

### 4. Measured by kind (`gaps_g5pf*.txt`, `fills_g5pfj.txt`, `mask_g5pf*.txt`, `drcl.py`)

- **Track classes** (DRAFTING "Width classes, sensor boards"): thin 2.76 (0.07 mm) everywhere incl. In1 / In2, own
  0.1 mm (3.94) on F's die-strip run-ons, 4.33 (1 F track), 6.69 (B41, keyholes), 8.66 wide, 9.84 (U2 strip). Below 4:
  80 tracks, all widened (+0.62 per side for 2.76).
- **Gaps below 4 after widening** (both fabs; faithful 4.90-4.95 there): B.Cu P3 field ARESET_N TB021 / FRAME TB019
  3.68 at (629.8, 211.6), 3.72 at (629.8, 244.6), 3.80-3.84 at (629.3, 210.2) / (602.5, 183.5); ARESET_N TB021 / GND
  TB025-TB026 3.87-3.91 at (623.9, 265.9), (623.8, 292.1), (623.8, 319.2); F.Cu die fan CAM_DATA5 TF013 / CAM_DATA4 TF012
  3.82-3.86 at (222.6, 361.7), (238.9, 345.4). 13 DRC items, 6 spots, each <= 0.32 short. The faithful finest gap is
  4.90 (L1.8 - TB028 MCLK at (505.0, 261.7); 4.28 after widening, fine).
- **Die bond lands** U3: 23 lands 14.1 x 4.26 (0.358 x 0.108 mm) at 0.24 mm (9.449), gap 5.19 (0.132 mm): >= 4 in both
  fabs; the fan after widening keeps >= 4.34 to the next land (U3.8 - TF011 at (269.9, 334.9)). In the F window (mask 0).
- **P3** (DF40C-24DP, 0.4 mm): lands 7.25 x 37.55 (0.184 x 0.954 mm), gap 8.50 (0.216 mm): fine. Its openings (2.6)
  leave **28 mask webs of 3.30** (below JLCPCB 4 and PCBWay 4.5).
- **Vias** (67, through): S 56 x hole 6.9 (0.175 mm) / pad 15.5 (0.394 mm), annular 4.3; L 11 x 8.6 (0.218 mm) / 18.5
  (0.470 mm), annular 4.95; inner pads = the outer ring, only where joined (In1 35, In2 18). JLCPCB: all fine (hole
  >= 0.15 mm, pad >= hole + 0.1 mm, pad >= 0.25 mm) at every thickness. PCBWay: rings 4.3 / 4.95 below normal 5, within
  medium 4 (9a); thickness : hole see the thickness table (S medium at 1.6 mm, 8a; normal at <= 1.4 mm).
- **Plated holes**: TH1 / TH2 42.68 / 60.72 (ring 9.02), H1 93.67 / 146.3 (26.3, GND), H2 65.81 / 80.33 (7.26, no net),
  H3 68.32 / 86.62 (9.15, GND). JLCPCB 0.15 mm (5.91): all fine (H2 below the recommended 0.20 = 7.87). **PCBWay 1 oz
  medium 8: H2 7.26 fails** (DRC annular_width; within the 18 um row's medium 6); TH1 / TH2 / H3 medium; H1 normal.
- **TH1 / TH2 inner pads** (step 8b, `MH_PTH_43_61` with In1, `MH_PTH_43_61_IN2`): TH1's In1 pad r 30.36, the In1 GND
  plane 17.0 from its hole (r 38.34: 7.98 from the pad); TH2's In2 pad: the nearest In2 copper TK005 22.6 from the hole;
  no other-net inner copper within 12 of either hole: **JLCPCB 0.3 mm (11.81) and PCBWay 7 met**.
- **Holes to inner / outer copper** (faithful -> at 4 mil): In2 DATA1 TK007 / DATA2 TK008 past V030 (FPA_EN) 8.17 ->
  **7.55**; In2 +2V8 TK001 past V021 (GND, L) 8.12 -> **7.50** (JLCPCB 7.87: 3 DRC items; PCBWay 7 met); In2 +2V8 TK001
  past **H1** (PTH, GND) 11.22 -> **10.60** at (465, 33) / (446, 52) (JLCPCB 0.3 mm: 2 DRC items; already below it in
  the faithful). Outer PTH to copper >= 12.3 (H2 - TB001 CAM_MCLK); outer via hole to track >= 9.05 (V051 - TF016).
- **Hole to hole**: closest 14.63 (V039 / V031), then 14.67 (V040 / V039): both fabs fine. Pad holes to the nearest via:
  H2 24.53 (V010), TH2 25.35 (V020), TH1 40.82, H3 43.69, H1 48.13: JLCPCB 0.45 mm and PCBWay 14 / 16 met.
- **Copper to edge**: 19.55 (the F / B / In1 GND pours' straight sides), In2 25.7: both fabs fine. Hole edges to the
  outline: H1 47.3, TH1 61.7, H3 71.1.
- **Pours at the 4-mil zone minimum** (JLCPCB = PCBWay, `fills_g5pfj.txt`): -4,743 mil^2 (B.Cu -2,149, F.Cu -393, In1
  -2,201):
  - **pull** (the pours keep their rule from the 0.62-wider tracks): 2,184 (In1 1,765 along the island tracks TJ001-TJ004,
    B.Cu 384, F.Cu 36);
  - **pieces cut off** (>= 4 wide, lost through a neck < 4) 1,758 + one neck 38 + two loose bits 36: B.Cu the GND strip
    beside the cap column (x ~128-131, 3.2 wide, `work/sensors/g5m/g5m304/v_capcol_f.png` / `_j.png`) with its pieces
    (150.7, 280.5) 190, (111.4, 422.6) 188, (117.2, 351.0) 162, (127.9, 386.8) 104, (128.5, 458.0) 98, (128.4, 315.8) 98,
    neck (129.8, 292.0) 38; the strip between R5.2 and C3.2 (x 666.6, 1.79 wide) (666.6, 114.3) 275; between V011 / V015's
    reliefs and the right pour edge (705.6, 186.9) 106 (also F 101, In1 103 at the same place: `v_redge_f.png` /
    `_j.png`); (426.6, 187.4) 101; (638.4, 94.8) 46; F / In1 (550.6, 318.1) 93 each; loose (707.9, 417.7) 20, (672.4,
    417.4) 15;
  - **tapers / tips** 724 (B.Cu 146 / 323 incl. the via-cap links ZL01-ZL03 7-8 each, still joined; F.Cu 109 / 162;
    In1 84 / 240); the largest (129.8, 481.6) 40 (the strip's end), (692.9, 94.7) 26, (696.7, 55.3) 21, In1 (206.9,
    388.6) 27 (`work/sensors/g5m/g5m304/tapers.png`). No dead-end finger (3a) found.
  - **connection width** (KiCad, 8 warnings, both fabs): ZB01 / ZJ01 / ZF01 3.571 and 3.839 each, C6.2 - ZB01 3.26 /
    3.756. KiCad marks them at the zone's first point; located with `cwidth.py`: the GND strip along the bottom pour edge
    between the via reliefs (128.6-139.2, 618.4) 2.9-3.8 on F / In1 / B (`v_cw1_j.png`), (683.2, 152.6) 3.85 on F /
    In1, (705.3, 60.4) 3.73 on B; C6.2's not located (probably its S / W spoke into the narrowed cap-column strip).
  - Faithful finest necks: B.Cu 1.2 at (100.0, 422.6) (cap column), F.Cu 1.75 at (707.8, 178.5), In1 2.3.
- **Mask** (`mask_g5pff.txt`; unchanged in the fab sets): webs < 4: P3 28 x 3.30; R5.2 | TP1.1 0.80 / 1.97 (the photo
  prints one merged opening there: q2); L1.1 | TP9.1 3.02, R1.2 | TP3.1 3.03, L3.5 | TP12.1 3.23 (the photo shows webs
  ~1.5-3: `work/sensors/g5m/g5m304/v_web_three.png`); L1.6 | TP7.1 0.9 (wedges; the photo's web ~7, L1-L3's openings ~1
  inward on the photo: a step-7 known difference; `work/S304_full/views/g5m/q2_l16_tp7_BMask.png`). Webs 4-4.5
  (PCBWay only): L1-L3 21 x 4.24. F window: 6 corner wedges 0.17 thick (0.11 mil^2 each) and 20 slivers 0.05-0.77 where
  the window's chords meet the outline arcs (<= 1.1 mil^2): zoom-level.
- **JLCPCB land openings < 0.09 mm (3.54) from other-net copper** (fab sets; faithful in brackets): L1.8 - TB028 MCLK 1.18
  (1.80), TP5 - TB017 RW 1.62 (2.24), TP8 - TB018 FRAME 1.68 (2.30), H2 - TB001 CAM_MCLK 1.96 (2.58), R2.5 (no net) -
  TB056 CAM_VCC21 2.25, TP11 2.54, TP14 2.54, TP15 2.58, TP10 2.62, P3.12 / P3.8 - TB025 GND 2.64, TP7 2.82, P3.6 -
  TB028 MCLK 2.84: 13 openings. The 26 F land openings lie in the window (not counted).
- **Silk**: no line below 0.15 mm (texts and a 0.21 mm dot): `silk_min_line` widened 0.
- **Excluded item**: V057 (230.1, 460.0) stays excluded (above).
- **H3 and its mask circle**: land 86.62 (GND, in the B pour), ring 9.15; B opening = GMB01 (circle d 87.94 at (564.78,
  541.95), +1.06 / +0.77 from the land: the printed opening) over H3's own -1.0 opening; only GND copper inside, so 13a
  does not apply; no web; F side in the window; not a custom padstack, so KiCad plots its -1.0 margin as drawn. PCBWay
  ring medium (9.15 < normal 10). Hole edge to the nearest via 43.69 (V065), to the outline 71.1. KiCad's saved board
  gives H3 (and H1) an In1 pad (`zone_layer_connections "In1.Cu"`: their solid join to the GND plane) that the readback
  does not list; inside the plane's own copper, so no Gerber difference (section 6).

### 5. Each kind and its prior answer

| kind | S304_full (both fabs unless said) | answer |
|---|---|---|
| tracks < 4 | 80 tracks widened (2.76 / 3.94 -> 4) | min_track (4 / 4) |
| gaps < 4 after widening | 6 spots / 13 items, 3.68-3.91, <= 0.32 to nudge | **1a** nudge |
| via / PTH hole to inner copper after widening | V030 7.55, V021 7.50 (JLCPCB only); H1 10.60 (JLCPCB, already 11.22 faithful) | **1a** nudge the supposed In2 tracks (as step 8b; C's T2012) |
| pour pieces cut off / necks / loose | ~14 spots, 1,832 mil^2 (list above) | **2a** ease the pinching neighbour |
| pour pulled back from widened tracks | 2,184 mil^2 | **2a** as B's `jlc_pour_w4` (pour-to-track rule minus the widening: outer 8.0 -> 7.38, In1 7.5 -> 6.88, F 3.94-tracks -0.03) |
| connection width < 4 | 8 warnings (located above) | **2a** (or a documented loop rule as C's / D's plane loops) |
| tapers / tips / crumbs | 724 + 3 mil^2 | **4a / 5a** accept |
| dead-end fingers | none | (3a) |
| ring at the edge | none | (6a) |
| PTH inner cut-outs | planes already >= 11.81 / 7 | (7a: nothing to grow) |
| small via holes / rings | S 0.175 mm (ratio 9.1 at 1.6), rings 4.3 / 4.95 | **8a / 9a** PCBWay medium |
| PTH rings | TH1 / TH2 9.02, H3 9.15 medium; **H2 7.26 below 1-oz medium** | **q5a**; H2: **new kind q1** |
| inner pads | TH1 In1 / TH2 In2 fine | (10a / q2a: nothing) |
| mask webs < 4 / 4.5 | P3 28 x 3.30 (P3 across expansion 2.6 -> 2.22 JLCPCB / 1.97 PCBWay), TP9 / TP3 / TP12 3.02-3.23, L1.6 / TP7 0.9; PCBWay also L1-L3 21 x 4.24 (L across 3.1 -> 2.94) | **12a** / D's "shrink just enough" (>= 4.05 JLCPCB, >= 4.55 PCBWay blue) |
| webs where the original prints one opening | R5.2 | TP1.1 (FPA_EN, same net) | **new kind q2** |
| JLCPCB land openings < 0.09 mm | 13 openings | **13a** |
| silk < 0.15 mm | none (texts kept) | q3a |
| finishes | four | **14c** |

### 6. Plated-hole inner pads (the S4b tool finding)

`kicad-cli pcb export gerbers --layers In1.Cu,In2.Cu` on `g5pff`, compared with `zonecheck.py ... --gerber` (wrapper
`zc_gerber.py`: the private export has no fab.yaml origin, so the page origin -4000 / -4000 is used): **In1 11.4 / In2
12.8 mil^2 of edge pixels differ, 0.0 after slivers < 0.75: no GERBER blob, no EXTRA / MISSING inner pad at any plated
hole.** The saved board: TH1 In1 / TH2 In2 (as decided in 8b), H1 and H3 In1 (KiCad's, inside their own GND plane: no
copper difference), H2 none.

### 7. Assembly

Placed (component side, 16): P3, U2, L1-L3, R1, R2, R5, C1-C7, C9; BOM 8 lines (P3; U2 LP5907SNX-2.8; L1-L3 filter array
(no MPN read); R2 10R array; R1 51R; R5 22k; C 2u2 x 5 (C1 / C3 / C4 / C6 / C9); C 1n x 3 (C2 / C5 / C7)). Not placed
(25): U3 (the bare die, wire bonded), TH1 / TH2 (the shutter by hand), H1-H3, TP1-TP18 (bare test lands; TP18
mask-defined), and the board-only MW1. No fiducials. No paste on the bond lands and TPs.

### 8. The faithful spec sheet's numbers (for fab.yaml)

- Vias: 67 through, tented both faces except the 6 in the sensor-side window; S 56 x hole 0.175 mm / pad 0.394 mm; L 11 x
  0.218 / 0.470 mm; inner pads the same size, only where joined. V067 (205.4, 606.05) has no net.
- Plated holes: H1 2.379 / land 3.716 mm (GND), H2 1.672 / 2.040 (no net), H3 1.735 / 2.200 (GND; B opening a printed
  circle d 2.234), TH1 / TH2 1.084 / 1.542 (+ In1 / In2 pad). Unplated: none.
- Finest track 2.76 (0.070 mm) on all four layers; F's die-strip run-ons 0.1 mm. Finest gap 4.90 (L1.8 - MCLK at (505.0,
  261.7)). Finest pour necks B.Cu 1.2 (100.0, 422.6), F.Cu 1.75 (707.8, 178.5), In1 2.3.
- Copper to edge 19.55 (F / B / In1 GND pours' sides), In2 25.7.
- Outline 18.610 x 16.419 mm, four corners R 1.948 mm (76.7 mil).
- U3's bond lands: 23, 0.358 x 0.108 mm, pitch 0.240 mm, gap 0.132 mm; wire-bond lands, no paste; in the F window.
- Silk (component side only): 16 designators 12.08 / 3.02 mil (0.307 / 0.077 mm; narrowest stroke 2.85 at C1); board
  text 33.7 / 7.0 (0.856 / 0.178 mm); U2's dot d 0.21 mm.
- Mask expansion 0-3.1 mil (default 3.1; P3 2.6, U2 0.7, TP18 / H1 / H3 / U3 0; H3 -1.0 under its circle); the sensor
  side one window to the outline; no mask pull-back from the edge drawn.
- To tell the fab: the inner layers are supposed (not read from the board); the sensor-side window leaves the die fan,
  6 vias and the die strip bare (ENIG); bond lands 0.24 mm pitch for wire bonding; P3 0.4 mm pitch.

---------------------------------------------------------------------------------------------------------------------

## S304_half (PCB1887 REV3, "QVGA")

### 1. Materials

- **Mask**: blue on both faces (`mat_S304_half_F.Mask.png`, `mat_S304_half_B.Mask.png`): the sensor side thin blue mask,
  one window to the outline (olive bare laminate round the die, the bond lands, 6 vias V001 / V002 / V012 / V052 / V067 /
  V068, H1, H2), TH1 / TH2 own openings; the component side land openings, U2's window (GMB01) and the potting circle
  (GMB02, r 115.54, V001 / V008 / V009 inside).
- **Silk**: white, component side only (20 designators, "PCB1887", "REV 3", "QVGA", U3's dot).
- **Finish**: **ENIG** (the bond lands gold; TH1 / TH2 rings and TP1 pale / silver: solder from the shutter pins and
  probing, `mat_half_TH1F.png`, `mat_half_TP1.png`; the part lands silver = solder).
- **Board text**: "PCB1887 REV 3" (+ "QVGA"); fab marks on B.Fab: UL, JK1, the triangle, 94V-0, date code 1519.
- **Copper weights**: not readable.

### 2. Probe files (`S304_half/decisions/variants/jlcpcb.yaml`, `pcbway.yaml`)

As S304_full's (same entries and add_rules), with this board's numbers: 83 tracks / 310 segments of the 3-mil class
(0.0762 mm) widened (+0.5 per side); vias 6.1 (0.155 mm) / 15.7, annular 4.8; zones' minimum 2.0 everywhere; edge
faithful 9.6 (the F pour's top-left corner arc 9.63). **`drop_rules: ring_H1`** in both sets (the step-8 exception
`rules/step8.yaml`, annular 2.4): the user's S1a 2a "the fab sets widen the ring", so H1's 2.45 is flagged by
`jlc_pth_ring` / `pw_pth_ring` until the drafters grow the land. No exclusions on this board.

### 4. Measured by kind (`gaps_g5ph*.txt`, `fills_g5ph*.txt`, `mask_g5ph*.txt`)

- **Track classes**: thin 3 (incl. In1 / In2 and the F supplies), mid 7, wide 9, own 4.72 (CAM_VCC2). Below 4: 83
  tracks.
- **Gaps below 4 after widening** (both fabs): the L arrays' own tight gaps (faithful 4.28-4.47, the photo's): DATA4
  TB022 - L3.6 **3.78** at (491.3, 369.0), DATA5 TB023 - L3.7 **3.79** at (491.3, 388.7), DATA3 TB017 - L3.4 / L3.5
  **3.97** at (422.7, 349.3) / (468.3, 349.3); F.Cu CAM_FRAME TF006 - CAM_RW TF005 3.997 at (249.6, 275.4) (KiCad passes
  it by rounding). L1.6 / L1.7 - FRAME / ARESET_N 4.68 -> 4.18 fine. Faithful finest gap 4.28 (L3.6 - DATA4).
- **Die bond lands** U5: 23 x 12.4 x 4.18 (0.315 x 0.106 mm) at 0.24 mm, gap 5.27 (0.134 mm): fine; no fan gap below 4.8
  after widening. Their openings (default 1.9) lie in the F window.
- **P3**: lands 7.25 x 37.55, gap 8.50; openings `[1.0, 2.3]` -> webs 6.50: fine.
- **Vias** (68, one type): hole 6.1 (0.155 mm) / pad 15.7 (0.399 mm), annular 4.8; inner pads In1 25, In2 30. JLCPCB:
  fine (just above 0.15 mm). PCBWay: ring medium (9a); thickness : hole 10.3 at 1.6 mm (C's own 0.157 mm holes were 10.2:
  the user's 8a kept them in the medium class), normal at <= 1.2 mm.
- **Plated holes**: TH1 / TH2 42.6 / 60.9 (ring 9.15: PCBWay medium, JLCPCB fine), **H1 59.1 / 64.0 (ring 2.45)**: below
  both fabs (JLCPCB 0.15 mm -> land >= 70.9, recommended 0.20 -> 74.85; PCBWay 1 oz medium 8 -> 75.1, normal 79.1). H1
  is GND, joined solid to the F / B GND pours, not joined on In1 (the plane's own hole r 41.5), no other-net copper within
  65 of its centre on any layer, its land edge 42.8 from the outline at 75.1: a larger land changes nothing else. H2 NPTH
  66.9: no copper; In1 plane 10.77, F / B pours 11.57 from its hole (both fabs fine).
- **TH1 / TH2 inner pads** (`MH_PTH_42.6_60.9_IN1`, In1 pads on both): the In1 plane 16.1 from the holes (6.95 from the
  pads): fine. In2 (no pad there): **CAM_VCC21 TK004 10.53 from TH2's hole (faithful) -> 10.03 at 4 mil**: below JLCPCB's
  0.3 mm (11.81; DRC item), PCBWay's 7 met. TH1: nothing within 12. Both TH pads also carry a KiCad **teardrop on In1**
  (FLAG- / FLAG+, 199 mil^2 each, the board's round class: S304_half's TH types have no `teardrops: false`, S304_full's
  have): in the design and the Gerbers, supposed copper; a note for the orchestrator, not a fab item.
- **The In1 FLAG- run TJ004** (re-traced in step 8, 6 segments, TH1 -> V039): nearest other-net hole V051 (GND) 12.57 ->
  12.07 at 4 mil, then V062 14.07, V066 19.4: both fabs fine; the plane keeps `plane_track_In1` 6.0 from it; it still
  stacks over In2's U3_VCC TK007 (as rr8 noted).
- **Via hole to inner copper**: In2 DATA3 TK014 past V043 (FLAG+) 7.87 -> **7.37** (JLCPCB 7.87: 2 DRC items; PCBWay
  fine); the step-8b moves DATA1 8.46 / +2V8 8.60 -> 7.96 / 8.10 fine.
- **Hole to hole**: closest 15.68 (V036 / V031): fine. Pad holes to the nearest via: TH2 48.41, TH1 51.61, H2 99.36, H1
  106 (TH2): fine.
- **Copper to edge**: F.Cu 9.63 (ZF01's corner arc by H1 at (36.5, 24.0)): **PCBWay 0.25 mm pulls it back 0.21 (2.9
  mil^2)**; JLCPCB fine. In1 11.55, B.Cu 13.2, In2 22.7. H1's hole edge 50.8, H2's 41.2 from the outline.
- **Pours at the 4-mil zone minimum** (JLCPCB; PCBWay + 2.9 at the edge): -3,882 mil^2 (B.Cu -1,320, F.Cu -144, In1
  -2,419):
  - **pull** along the widened tracks 2,184 (In1 1,555 along the island tracks and TJ004, B.Cu 584, F.Cu 46);
  - **pieces cut off** 1,145: **In1 (563.0, 264.9) 764** (the plane piece between V017 / V020 / V024's anti-pads and the
    FPA_EN island TJ003, joined through two necks ~3: `work/sensors/g5m/g5m304/v_in1piece_g5phf.png` / `_g5phj.png`), B.Cu
    (427.7, 547.7) 243, (80.9, 489.3) 138;
  - **tapers** 551 (B.Cu 189 / 355 incl. ZB02-ZB09's tips 1.7-7 each, F.Cu 38 / 97, In1 40 / 100); the largest B.Cu
    (693.7, 37.4) 40, (81.8, 515.0) 36, the top-edge strips (612.8, 15.2) / (628.1, 15.2) 27 each, (623.8, 81.9) 23; F.Cu
    (668.7, 205.3) 30 (`tapers.png`). No dead-end finger.
  - **connection width**: ZB01 3.783, located at (318.1, 539.9) (B.Cu); also 3.99 at (197.5, 562.0 / 576.2).
  - Faithful finest necks: B.Cu 0.51 at (600.7, 77.2) / (605.9, 82.4) (U2's relief area), F.Cu 2.2 (199.3, 237.0), In1
    2.5.
- **Mask** (`mask_g5phf.txt`): B webs < 4: the potting circle GMB02 | L1.4 0.12 / 0.53 and | L1.3 1.45 / 2.46 (the
  circle's edge crosses L1.4's opening and touches L1.3's corner; the photo shows the potting area merged with both
  openings: q2, `work/S304_half/views/g5m/q2_potting_L1_BMask.png`); C4.1 | R2.6 2.56 (CAM_VCC19 both, joined by a 9-mil
  track; the photo shows one opening with solder across: q2, `q2_c4_r2_merged_BMask.png`). No P3 / array web below 4.5.
  F window: 22 corner wedges / chords 0.17-0.77 thick (<= 1.1 mil^2 each) and 50 slivers at the outline (46 <= 0.05 along the arcs, 4 x 0.77 where the window meets the edge):
  zoom-level (the islands join edge blocks, no holes).
- **JLCPCB land openings < 0.09 mm** (fab sets; faithful +0.5): L3.6 1.88, L3.7 1.89, L3.4 / L3.5 2.07, L1.6 / L1.7 2.28,
  L3.8 2.61, L1.5 2.99 (the arrays' openings vs the DATA / control tracks between them), P3.2 - MOSI teardrop 3.27, C4.1 -
  TB055 CAM_VCC2 3.29: 10 openings. 25 F and 13 B land openings lie in windows (not counted).
- **Silk**: nothing below 0.15 mm.

### 5. Each kind and its prior answer

| kind | S304_half | answer |
|---|---|---|
| tracks < 4 | 83 widened (3 -> 4) | min_track |
| gaps < 4 after widening | 4 at L3 (3.78-3.97) + 1 F (3.997) | **1a** nudge (<= 0.22) |
| hole to inner copper after widening | V043 7.37 (JLCPCB); TH2 - TK004 10.03 (JLCPCB 0.3 mm; 10.53 faithful) | **1a** nudge the supposed In2 tracks |
| pour pieces cut off | In1 764, B.Cu 243 + 138 | **2a** |
| pull along widened tracks | 2,184 | **2a** (B's jlc_pour_w4: F 6.1 -> 5.6, B 6.0 -> 5.5, In1 6.0 -> 5.5 for the widened tracks) |
| connection width | 1 warning (318.1, 539.9) | **2a** |
| tapers / edge | 551 + PCBWay's 2.9 at the corner | **4a / 5a** |
| via holes / rings | 0.155 mm (10.3 at 1.6 mm), ring 4.8 | **8a / 9a** (C's 10.2 case) |
| H1's burnt ring | 2.45 | **S1a 2a** (widen in the fab sets) to each fab's minimum (q2a / q5a: JLCPCB land >= 70.9, PCBWay >= 75.1) |
| TH rings | 9.15 | **q5a** PCBWay medium |
| mask webs where the original prints one opening | potting circle - L1.3 / L1.4; C4.1 - R2.6 | **new kind q2** |
| JLCPCB land openings < 0.09 mm | 10 | **13a** |
| finishes | four | **14c** |

### 6. Plated-hole inner pads

In1 18.1 / In2 2.4 mil^2 of edge pixels, 0.0 after slivers: **no GERBER blob at any plated hole**. Saved board: TH1 In1
(track + its In1 teardrop zone), TH2 In1 (track), H1 none (the plane's own hole), H2 NPTH.

### 7. Assembly

Placed (21): P3, U2 (LP5907SNX-2.8), U3 (MX25L3233F), U4 (SC70-5 "AG": part not identified), X1 (oscillator, frequency
not read), L1-L3, R2 (10r array), R5 / R6 / R7 (22k), C1 / C3 / C4 / C5 / C8 / C10 (2u2), C2 (1n), C11 / C13 (100n);
BOM 11 lines (U4 / X1 / L1-L3 without an MPN). Not placed: R1 (DNP), TP1, U5 (the bare die), TH1 / TH2 (shutter by
hand), H1, H2, MW1. No fiducials.

### 8. The faithful spec sheet's numbers

- Vias: 68 through, hole 0.155 mm / pad 0.399 mm, tented both faces except the 6 in the F window and the 3 in the potting
  circle; inner pads the same size, only where joined.
- Plated holes: H1 1.501 / land 1.626 mm (GND; ring 0.062 mm: the burnt land as measured, faithful set only), TH1 / TH2
  1.082 / 1.547 (+ In1 pads). Unplated: H2 1.699 mm.
- Finest track 3.0 (0.076 mm) on all four layers. Finest gap 4.28 (L3.6 - DATA4 at (491.3, 369.0)). Finest pour necks
  B.Cu 0.51 (600.7, 77.2), F.Cu 2.2, In1 2.5.
- Copper to edge 9.63 (F.Cu corner arc by H1, (36.5, 24.0)); In1 11.55, B.Cu 13.2.
- Outline 18.408 x 16.349 mm, four corners R 2.000 mm (78.74 mil).
- U5's bond lands: 23, 0.315 x 0.106 mm, pitch 0.240 mm, gap 0.134 mm; no paste; in the F window.
- Silk: 20 designators 16.75 / 4.0 mil (0.425 / 0.102 mm), "PCB1887" / "REV 3" 34.55 / 7.7 (0.878 / 0.196 mm), "QVGA"
  47.2 / 10.3 (1.20 / 0.26 mm), U3's dot d 0.38 mm.
- Mask expansion 0-2.4 (default 1.9; P3 [1.0, 2.3] as `mask xy` polygons; TP1 2.4; U2 / X1 / C11 / R1 0); windows: F
  one to the outline; B U2's and the potting circle. No pull-back from the edge drawn.
- To tell the fab: inner layers supposed; H1's ring (faithful set) below every fab's minimum (the fab sets widen it);
  H2 NPTH; the bare die and wire-bond lands as S304_full.

---------------------------------------------------------------------------------------------------------------------

## The board thickness (both boards)

**No photo, scan or X-ray shows the board's edge or measures its thickness.** The X-rays give only thickness / source
distance (S304_full's two faces project ~1.5 % apart in scale; S304_half's X-ray is oblique, the component side ~5-6 mil
right), the board-to-board plug (its stack height is set by the plug / receptacle pair) and the shutter pins / posts say
nothing. An indirect hint, not a measurement: the finished via holes (0.175 / 0.218 mm, S304_half 0.155 mm) are ordinary
for 0.8-1.2 mm boards and at a fab's tight end at 1.6 mm. The calipers decide. What each thickness changes (nothing else
in the findings depends on it: spacing, pours, mask, edge, rings):

| thickness | 0.8 mm | 1.0 mm | 1.2 mm | 1.6 mm (board.yaml) |
|---|---|---|---|---|
| S304_full S vias 0.175 mm: thickness : hole | 4.6 | 5.7 | 6.9 | 9.1 (PCBWay medium, 8a) |
| S304_full L vias 0.218 mm | 3.7 | 4.6 | 5.5 | 7.3 |
| S304_half vias 0.155 mm | 5.2 | 6.5 | 7.7 | 10.3 (PCBWay beyond 10: C's 8a case) |
| PCBWay class | normal | normal | normal | medium (S304_full normal up to 1.40 mm, S304_half up to 1.24) |
| JLCPCB | listed; +-0.1 mm; 0.1 / 0.2 mm vias allowed (<= 1.0 mm, ENIG / OSP; not needed) | the same | listed; +-10 % | listed; +-10 % |

JLCPCB states no aspect-ratio rule and its 0.15 mm via minimum holds at every thickness, so the JLCPCB sets are the same
at any listed thickness. PCBWay 4-layer boards are normal from 0.6 mm (0.4 medium).

## Proposals for the G5 method (S304_full + S304_half)

- **Variant drafters** (Opus, small batches, part files `<fab>.<kind>.yaml`, private variant builds; no reviewer agents,
  as B / C; the user on the three review pages per board):
  1. `v9t304` tracks / vias / rings, both boards: S304_full 6 gap nudges + V030 / V021 / H1's In2 tracks (JLCPCB) + H2's
     ring (PCBWay, after q1); S304_half 5 nudges + V043 / TH2's In2 tracks (JLCPCB) + H1's land per fab (S1a 2a).
  2. `v9z304f` and `v9z304h` pours, one per board: the eased pour-to-widened-track rules (2a, as B's jlc_pour_w4), the
     cut-off pieces and necks (S304_full ~14 spots incl. the cap-column strip, the R5 / C3 strip, the right-edge relief
     pieces on three layers; S304_half the In1 764 mil^2 piece and two B pieces), connection widths to 0 (widen or a
     documented loop rule), tapers accepted.
  3. `v9m304` mask, both boards: P3's 28 webs (S304_full), the TP / array webs, PCBWay's 4.5 on the L arrays, the merged
     openings (q2), JLCPCB's 13 + 10 land openings (13a).
- **fab.yaml** (orchestrator): 4 layers, the thickness from the user, blue mask both faces, white silk, ENIG, four
  finishes (14c); origin the outline's bounding-box bottom-left: S304_full (0, 646.42), S304_half (0, 643.68); marking
  "PCB2436 REV 3" / "PCB1887 REV 3"; not placed as section 7; no paste on the bond lands and test lands.
- **For the user** (method page): the thickness (calipers, or a choice: 1.6 mm as B / C, or 1.0 / 0.8); **q1** and
  **q2** below. Everything else maps to the answers above.

### New kinds (questions, recommendation first)

- **q1 S304_full H2's plated ring at PCBWay** (no-net mounting hole, hole 65.81 / land 80.33, ring 7.26): PCBWay's 1-oz
  medium class is 8 (normal 10); q5a accepted medium rings that met it, H2 does not (it meets the 18-um row's medium 6;
  JLCPCB's 0.15 mm is met). (a) grow H2's land to d 81.81 (ring 8.0) in the PCBWay set, its pour rule `pour_H2_outer`
  eased by 0.74 so the pour stays (TB001 CAM_MCLK then 4.29 from the land) [rec.; as S1a 2a / 10a] / (b) keep 7.26 and
  order 18-um base outer copper / (c) keep it and leave it to PCBWay's review. Crops
  `work/S304_full/views/g5m/q1_h2_ring_BCu.png`, `q1_h2_ring_FCu.png` (photo | drawing, the cross on the ring).
- **q2 mask slivers where the original prints one opening** (both boards): S304_full R5.2 | TP1.1 (FPA_EN both) 0.80 /
  1.97; S304_half the potting circle | L1.4 0.12 / 0.53 and | L1.3 1.45 / 2.46, C4.1 | R2.6 (CAM_VCC19 both) 2.56. Each
  land keeps its own expansion in the design, which leaves a sliver the photo does not show (merged openings, solder
  across). (a) merge them into one opening in the fab sets (as the photo; same net or a window) [rec.] / (b) shrink the
  openings to a 4.05 / 4.55 web (D's rule: a web the original does not have) / (c) leave them (the fab drops the sliver).
  Crops `work/S304_full/views/g5m/q2_r5_tp1_merged_BMask.png`, `work/S304_half/views/g5m/q2_potting_L1_BMask.png`,
  `work/S304_half/views/g5m/q2_c4_r2_merged_BMask.png`.

## Outside the probe's files (for the orchestrator)

- `zonecheck.py --gerber` / `gerber.py` need `decisions/fab.yaml`'s origin; a private Gerber export before fab.yaml
  fails (`work/sensors/g5m/g5m304/zc_gerber.py` stands in the page origin).
- KiCad's last-rule-wins: a fab rule that also matches zones replaces a larger faithful zone rule (see Builds).
- S304_half TH1 / TH2 have In1 teardrops (199 mil^2 each) from the board's round class; S304_full's TH types have
  `teardrops: false`. Supposed copper; whether the half board's TH types should say `teardrops: false` too is a faithful-
  design point (step 8), not G5's.
- KiCad's saved board gives S304_full H1 / H3 In1 pads (solid join to the GND plane) that the readback does not list;
  no copper difference.
- KiCad's connection-width markers sit at the zone's first point; the spots above were located geometrically
  (`cwidth.py`, vertex pairs across copper), C6.2's two not.
- S304_full V067 has no net (an isolated through via; DRC silent): the IPC-D-356 netlist will list it without a net.

## Crops

- `work/S304_full/views/g5m/q1_h2_ring_BCu.png`, `q1_h2_ring_FCu.png` (q1)
- `work/S304_full/views/g5m/q2_r5_tp1_merged_BMask.png`, `q2_l16_tp7_BMask.png` (q2; L1.6 | TP7 is a real web: 12a)
- `work/S304_half/views/g5m/q2_potting_L1_BMask.png`, `q2_c4_r2_merged_BMask.png` (q2)
- helpers' views in `work/sensors/g5m/g5m304/`: `v_capcol_f.png` / `v_capcol_j.png` (the cap-column strip, faithful /
  JLCPCB), `v_redge_f.png` / `v_redge_j.png` (right-edge relief piece), `v_cw1_j.png` (bottom-edge strip),
  `v_in1piece_g5phf.png` / `_g5phj.png` (S304_half's In1 piece), `v_pot_L1.png`, `v_r5tp1.png`, `v_web_three.png`,
  `v_web_c4r2.png`, `tapers.png`, `mat_*.png` (materials).
