# G5 method survey g5m27: S304_full_27 (PCB5103 REV1), step 9 fab outputs (2026-12-03)

Survey agent g5m27 (Opus), report only, plus the two probe files `S304_full_27/decisions/variants/jlcpcb.yaml` and
`pcbway.yaml` (global entries only, the prior answers applied). Private builds `g5zf` (faithful), `g5zj` (`--variant
jlcpcb`), `g5zp` (`--variant pcbway`), each `--no-photos --drc`. Helpers and their outputs in `work/sensors/g5m/g5m27/`
(`gaps.py` copper gaps / hole-to-copper / edge from a readback, `pairs.py`, `room.py` room for a nudge, `ring4.py`
PCBWay rings at the flats, `fillcmp.py` / `necks.py` / `thin.py` fills and necks, `maskweb.py` webs and openings,
`drckinds.py` DRC items by kind, `zcblobs.py` / `zc_gerber.py` inner Gerbers vs the design, `xthick.py` X-ray
parallax, `finish.py` colours, `crop2.py` crops). Crops `work/S304_full_27/views/g5m/`. Units mil unless written mm;
board frame (x right, y down, origin the outline's top-left).

The finest board of the five: 0.09 mm tracks, a 23-land die at 0.24 mm with 0.097 mm gaps, 62 vias of 0.152 mm on a
0.401 mm ring, 43 of whose outer rings the original trims flat (to 0.051 mm of ring). D (the same fab, "XY-M4", 0.8
mm) is the precedent for the flats.

## 1. Materials

- **Mask: blue on both faces.** F (sensor side) a thin blue mask, copper visible through it (HSV ~97 / 161 / 130 over
  the pour); B ~97 / 178 / 109. The mask runs to the outline on both faces: no pull-back from the edge (g4m27).
- **Silk: white, component side only** (12 designators, "PCB5103", "REV1", "QVGA"). The sensor side has none.
- **Finish: ENIG proposed, as D (same fab).** The sensor side's 23 bond lands are bare and wire bonded. Under the
  microscope they read pale cream-yellow: HSV hue 30-38, S 2-12, near saturation, overexposed (`finish.py`; crop
  `m_u3_bond_lands_F.png`). H3's F annulus reads the same (hue 40, S 6). The component side's lands read white-silver
  (S 1-5): solder left from removing the parts (B.Mask@Dirty shows flux / solder), as on D.
- **Board text for the title block: "PCB5103 REV1"** (rev "1"); also "QVGA". The fab marks stay on B.Fab: "XY-M4", the
  triangle, the dot, 94V-0, UL, the date code 2432.
- **Copper weights: cannot be read** from the photos (no cross-section).
- **Thickness: no measurement is possible from the inputs.**
  - Via holes: 6.0 mil = 0.152 mm (all 62). Thickness : hole is 5.2 at 0.8 mm, 6.6 at 1.0, 7.9 at 1.2, **10.5 at
    1.6**. A 0.15 mm mechanical drill at 10.5 : 1 is beyond most fabs' standard. This same fab drilled 0.147 mm via
    holes on D, which is 0.8 mm (set by D's USB-C plug, not by the fab). So a thinner board is plausible, not shown.
  - X-ray parallax (`xthick.py`, from r12s27's per-pose homographies and face shifts): the F-B face separation in the
    board plane is 0.17-0.42 mm across the four poses. That separation is thickness x tan(view angle), and the view
    angle is not known. The cone beam makes the parallax depend on the board's position, not only on its tilt.
    Estimating the tilt from each pose's foreshortening gives t = 1.05 / 2.96 / 3.84 / 1.09 mm (poses A-D):
    inconsistent, so the X-ray does not measure the thickness.
  - No photo shows an edge: the microscope stacks and the ruler scan are face-on.
  - P3 (DF40C-24DP plug, SMD) does not constrain the thickness. The shutter's posts through TH1 / TH2 have unknown
    length.
  - **A caliper reading decides it** (one number).
  - What each thickness means:

    | Thickness | JLCPCB | PCBWay (via 0.152 mm) |
    |---|---|---|
    | 0.8 mm | +-0.1 mm; 0.15 mm via OK; the 0.1 / 0.2 mm via option (<= 1.0 mm, ENIG / OSP only) possible | 5.2 : 1, normal |
    | 1.0 mm | as 0.8 | 6.6 : 1, normal |
    | 1.2 mm | +-10 %; 0.15 mm via | 7.9 : 1, normal |
    | 1.6 mm (built) | +-10 %; 0.15 mm via (no aspect rule stated) | **10.5 : 1, the HIGH class (> 10)**. C's 8a (medium) does not cover it. A 0.2 mm hole would leave 3.9 on the round rings and 1.0-3.8 at the flats: not possible |

  - Nothing else changes with thickness: no impedance, no edge plating, and all four values are >= PCBWay's 0.6 mm
    normal minimum for 4 layers.
  - A thinner board helps only through the via drill class. At <= 1.0 mm with ENIG, JLCPCB's 0.1 mm via would give
    V011's F flat a 3.0 ring instead of 2.0 (not needed for JLCPCB itself).

## 2. Probe files

`S304_full_27/decisions/variants/jlcpcb.yaml` and `pcbway.yaml` are new files. They take B's global entries adapted to
4 layers, use the source strings of the 2026-12-03 read, and carry this board's numbers in every note.

- **Both fabs:**
  - `min_track` 4: 56 tracks of the 3.54 class widened (B.Cu TB008-TB040, F.Cu TF002-TF014 / TF017-TF019, In2
    TK002-TK008).
  - `via_drill` 0.15 mm: nothing changes (0.152 mm).
  - `zone_min_width` 4: was pours 3, In1 2, ZB04 and the 43 pad zones 1.
  - `silk_min_line` 0.15 mm: the silk is texts only, so 0 shapes are widened.
  - `rules`: clearance / min_track / min_connection 4.
  - `add_rules`: `jlc_clearance` / `pw_clearance` 4 for every non-zone pair. They load after `rules/step8.yaml`, so
    `clear_U3_lands` / `clear_P3MP_ARESET_N` (3.8) are checked at 4 here (B's q1a: per-item fixes).
- **JLCPCB:** hole clearance 0.2 mm, hole to hole 0.2 mm, min hole 0.15 mm, via dia 0.25 mm, annular 0.05 mm, edge
  0.2 mm.
- **PCBWay:**
  - hole clearance 7 (4 layers, normal);
  - hole to hole 11;
  - min hole 0.15 mm;
  - annular 4 (C's 9a, medium);
  - edge 0.25 mm (the normal class, the user's choice on D / C).
- **Kept from the faithful set** (the notes say so):
  - the pour / plane rules;
  - the 43 ring-flat pad zones and their rules;
  - the exclusions EXF01-EXF03.
- **The eleven ring-flat zone rules below 4 are left in the probe and measured (section 4), not re-added:**
  RWB02 / RE26 / RWF02 / RE40 (pad zone to pad zone 3.94), RWB28 / RWF22 / RWF24 / RWF26 / RWF29 3.94, RE07 3.95,
  RE34 3.9.
  - **Rule order:** D's answer re-adds them at 4. A re-added rule loads last, so here a blanket re-add would also
    override later specific rules: RWB16 / RWB30 (PZB_V009 to PZB_V005 5.15, PZB_V018 to PZB_V015 4.55) and RE35 /
    RE39 after RE34. That would cut those flats 0.2-1.0 deeper than the photo. The drafter re-adds them per item and
    re-adds the specific rules after them.

**What each step-8 exception and exclusion becomes at 4 / 4:**

| Item | Faithful | At 4 / 4 (proposal, prior answer) |
|---|---|---|
| `clear_U3_lands` 3.8 | 22 land pairs 3.82; fan traces 3.81 / 3.84 | left out of the fab sets. **B's q1a**: the 23 lands narrowed 5.63 -> 5.43 (gap 4.02) via `pads`, the in-land ends of the fan traces centred (`track_paths`). Tested (reverted): the 22 pairs go; TF011 / TF012's ends still 3.68 from lands 15 / 16 until centred |
| `clear_P3MP_ARESET_N` 3.8 | 3.81 drawn (photo 3.80) | 3.58 once TB025 is 4 wide. TB025 cannot move: TB030 is 3.52 on its other side. **B's q1a**: trim P3's bottom-left MP tab's lower edge by ~0.45 (crop `m_p3mp_aresetn_B.png`) |
| Ring-flat rules < 4 (11) | 3.9-3.95 | D's: re-add at 4 per item, in order (above) |
| EXF01-EXF03 (ZB06-ZB08, no-net islands) | excluded | kept. At 4 mil they lose 4.1 / 15.0 / 12.7 mil^2 crumbs and stay single islands. The exclusion is by zone, so it would also hide new pieces (B's caveat) |
| `min_via_dia` 9.9 / `min_annular` 1.9 | V011 F 10.0 / 2.0 | JLCPCB 0.25 mm (9.84) / 1.97: met by 0.16 / 0.03. PCBWay 4: 30 via layers below (section 4, Q2) |
| `hole_clearance` 6.3 | outer 6.38 (TF004 / V011) | JLCPCB 7.87: 19 pairs; PCBWay 7: 2 pairs (Q3) |

## 3. Builds

Each build was run with `--no-photos --drc`.

| Build | Readback | DRC |
|---|---|---|
| g5zf faithful | 0 differences; 605 items, 172 fill pieces, 115 teardrop pieces | **0 violations, 0 unconnected**, 3 excluded (EXF01-03) |
| g5zj JLCPCB | 0 (56 tracks widened, 54 zones' minimum width to 4, 0 silk shapes) | **175**, 0 unconnected, 3 excluded: clearance 144, hole_clearance 29, connection_width 2 (warnings) |
| g5zp PCBWay | 0 | **180**, 0 unconnected, 3 excluded: annular_width 30, clearance 144, hole_clearance 4, connection_width 2 |

No PROBLEM lines.

- **Clearance:** the 144 items are 60 distinct pairs (KiCad lists segment pairs): 22 U3 land pairs, the P3.MP /
  ARESET_N exception, and 37 pairs made by the widening (section 4).
- **Hole clearance:** JLCPCB's 29 items are 19 pairs; PCBWay's 4 are 2 pairs.
- **Connection width:**
  - ZF01 / ZF02 2.95 (F.Cu GND): kicad-cli gives the zones' anchors only. The two zones' fills have no neck below 3.9
    (`thin.py`), so this is probably KiCad measuring the 1-mil overlap of the two same-net pours (ZF02 laps ZF01's
    hole by 1 mil).
  - P3.24 / V058 3.57 (the GND island ZB05).
- **Annular width:** 30 via layers, 2.00-3.95.

## 4. Kinds, measured on the design

### Tracks below 4 and the gaps after widening

- 56 tracks of 3.54 widen to 4 (+0.23 per side). That leaves **37 distinct pairs at 3.50-4.00** (`pairs.py
  gaps_g5zj.txt`), plus the 22 land pairs and the exception.
- **F.Cu, the die fan above the lands** (crop `m_u3_lands_fan_F.png`):
  - TF011 / TF012 3.50 at (366.9, 257.6), TF013 / TF014 3.78, TF009 / TF010 3.85, TF012 / TF013 3.90, TF010 / TF011
    3.90;
  - lands vs in-land trace ends: TF012 / U3.16 3.58, TF011 / U3.15 3.58, TF016 / U3.22 3.84, TF014 / U3.18 3.86,
    TF013 / U3.17 3.95;
  - flatted via pads vs tracks: TF014 / V017 3.73, TF014 / V019 3.73, TF012 / V013 3.74.
- **B.Cu, the die fan:** TB020 / TB021 3.57, TB016 / TB017 3.82, TB017 / TB018 3.85, TB019 / TB020 3.88, TB015 / TB016
  3.94, TB014 / TB015 3.97, TB013 / TB014 4.00; TB011 / TB012 3.89; U1.8 / TB020 3.82; TB020 / V013 3.90; TB006 / V017
  3.98.
- **B.Cu, the P3 field:**
  - TB025 / TB030 3.52 at (535.0, 518.8), TB031 / TB032 3.57, TB030 / TB031 3.85;
  - P3.MP / TB033 3.71, P3.23 / TB032 3.75, P3.19 / TB030 3.78, P3.21 / TB031 3.80, P3.14 / TB025 3.85, P3.16 / TB039
    3.995, P3.8 / V031 3.994.
- **B.Cu, the L3 bus:** TB032 / TB033 3.61, L3.7 / TB033 3.89, L3.5 / TB031 3.93.
- **Room:** moving one segment alone (`room.py`), 25 of 121 segment cases fit; the rest need the neighbour moved too.
  These are chains of 0.03-0.53 mil in the two fans and the P3 field, of D's size (0.04-0.62).
- **Pad-zone gaps:** the pad zones keep 3.94 to the widened tracks (the flat follows the track 0.23 deeper by itself):
  - PZF_V013 / V016 / V017 / V019 and PZB_V017: 3.96;
  - P3.8 / PZB_V031 3.986, PZF_V037 / V041's round F ring 3.948, PZB_V012 / PZB_V018 3.99.
- **Hole clearance cuts new shallow flats (JLCPCB only):** KiCad's fill keeps the zones 7.87 from other nets' holes.
  That cuts PZF_V005 toward V009's hole (photo 7.37 -> 7.87: 0.5 deep, no photo flat there), PZF_V018 / PZB_V018
  toward V012's hole (0.45 / 0.05). Zoom-level.

### Die bond lands and P3 at 4 mil spacing

- **U3:**
  - Lands 5.63 x 14.75 at 9.447 (0.24 mm): gaps 3.82.
  - At 4: width <= 5.447, i.e. **5.43 (0.138 x 0.375 mm)**, gap 4.02.
  - What that leaves for wire bonding: the photo's bond feet are ~2.5-3 mil (0.06-0.08 mm) wide, in the upper middle
    of each land (y ~268-271; crop `m_u3_bond_lands_F.png`), so ~1.2-1.5 mil (0.03-0.04 mm) per side remains. C's own
    board bonds the same die on 4.18-mil (0.106 mm) lands.
  - Experiment (reverted): with 5.43 lands the land pairs go and the funnel teardrops of lands 16 / 17 / 21 come back.
  - Lands 14 / 15's funnels and V013's F teardrop stay missing until the TF011 / TF012 ends are centred and nudged.
    KiCad drops a teardrop it cannot fit at the 4-mil board clearance: 213 mil^2 of the original's funnels in the
    probes.
- **P3:**
  - Lands 8.5 x 39.6 at 0.4 mm: gaps 7.25, fine.
  - Trouble only at the lands' inner ends against TB030-TB033 (3.71-3.80, above).
  - Mask webs 4.37 (below).

### Vias against both fabs

- 62 vias, hole 0.152 mm, round ring 15.8 (0.401 mm, ring 4.9: below PCBWay's normal 5, within medium 4).
- The 43 outer ring flats draw a smaller round pad (`dia_layers` = 2 x the deepest flat) plus the pad zone. So the
  ring at the flat = dia_layers / 2 - 3.0.
- **JLCPCB:** every via meets pad >= hole + 0.1 mm and 0.25 mm. The smallest is V011 F.Cu 10.0 = 0.254 mm (ring 2.0
  vs 1.97).
- **PCBWay (medium ring 4): 30 via layers are below** (the 30 DRC items):
  - F.Cu 9: V011 2.00, V009 2.25, V006 2.60, V012 3.05, V016 3.10, V037 3.40, V005 3.45, V019 3.50, V018 3.70.
  - B.Cu 21: V016 2.35, V042 2.90, V023 2.90, V054 2.95, V047 2.95, V055 / V036 / V048 3.00, V009 3.15, V011 3.25,
    V019 / V024 3.30, V037 3.35, V049 3.40, V035 3.50, V012 / V041 3.55, V059 3.60, V006 3.80, V043 3.90, V058 3.95.
  - 8 of them are below A / D's PCBWay value of 3 mil (D: "advanced 3, as A"; D's flats were >= 3.6).
  - Inner pads: 15.8 / 15.4 / 14.6, rings >= 4.3, fine.
  - Room if every flat grew to ring 4 (`ring4.py`, `room.py` on a ring-4 copy):
    - 13 via layers have room already. Their photo flats are deeper than the clearance needs.
    - 17 need a neighbour moved: tracks 0.12-1.87 (TF004 1.87 between V011 and V012, which fits exactly with 4.15 each
      side; TB017 1.05; TF014 0.79; TB025 0.72; TF006 / TB012 0.65; TB021 0.59; TF007 / TB039 0.54; TB030 0.51; ...).
    - Most of those are chained in the dense fans.
    - Four P3 land ends trimmed: P3.MP 0.95 (V023), P3.12 0.79 (V036), P3.9 0.44 (V037), P3.7 0.27 (V035).
  - At ring 3 instead, only the 8 grow (to d 12.0): just TF004 (0.85) and TB017 (0.05) move, and PCBWay's 7-mil hole
    rule moves both anyway. Question Q2.

### Plated holes TH1 / TH2 and the NPTH H3-H5

- **TH1 / TH2:**
  - Hole 42.2, pad 61.1 on F / In1 / B: ring 9.45. JLCPCB's PTH 0.15 mm (rec. 0.20) is met; PCBWay's 10 normal is not,
    8 medium is: **B's q5a**.
  - Other-net copper >= 16.27 from both holes on every layer: JLCPCB's PTH 0.3 mm inner / 0.28 mm track and PCBWay's 7
    are met. C's 7a (grow inner cut-outs) has nothing to do.
- **H3-H5** (unplated, drills 60.6 / 64 / 68): copper lands d 86.5 / 97.9 / 94.4 joined to the GND pour (the
  original's). Other-net copper >= 12.97 from the holes; holes >= 34.4 from the edge.
- **Hole to hole:** 12.18 smallest (V011 / V005): both fabs met (7.87 / 11).

### Hole to copper at via holes

- **JLCPCB 7.87: 19 pairs** (in the 4-mil build):
  - F.Cu: TF004 / V011 **6.15** (photo 6.38), TF014 / V019 7.23, TF006 / V009 7.35, TF007 / V016 7.48.
  - B.Cu: TB017 / V016 6.95, P3.MP / V023 7.05, P3.12 / V036 7.21, TB025 / V042 7.30, TB012 / V011 7.35, TB021 / V019
    7.41, TB039 / V047 7.48, TB030 / V048 7.49, P3.9 / V037 7.56, TB040 / V049 7.73, P3.7 / V035 7.73, TB025 / V059
    7.75, TB012 / V012 7.85.
  - In1 (supposed): TJ003 / V030 7.60, TJ003 / V024 7.70.
- **PCBWay 7: 2 pairs:** TF004 / V011 6.15 (needs 0.85), TB017 / V016 6.95 (0.05).
- Room (`room.py`):
  - TF004 can move 1.74 (4.38 left to V012, but 7.43 from V012's hole: short of JLCPCB's 7.87).
  - TF006, TB040, TB025 / V059 and TJ003 fit alone; the others need chains.
- Crop `q_hole_TB017_V016_B.png`. Question Q3.

### Copper to edge

- Faithful smallest:
  - 7.87 (B.Cu ZB01 / In1 ZJ01 bottom-right corner); F.Cu 8.19;
  - the straight sides: B / In1 8.7 left, 8.85 right, 10.0 top, 9.8 bottom; F 8.3 / 10.6 / 10.7 / 9.8;
  - non-zone copper: H5's land 21.2, P3's lands 28.95.
- JLCPCB 0.2 mm (7.874): the fill moves <= 0.01.
- **PCBWay 0.25 mm** clips the pour strips along the sides: B.Cu 730 (left) + 860 (right), In1 the same, F.Cu 1,075
  (left) mil^2. **C's 5a: accept.**

### Pour and plane pieces lost at the 4-mil minimum

- Fill change vs faithful:
  - JLCPCB: B.Cu -366, F.Cu -398 (of which the teardrops -217), **In1 -6,518**, In2 +19 mil^2.
  - PCBWay: B.Cu -2,022, F.Cu -1,520, In1 -8,174 (incl. the edge strips).
- Pieces >= 4 mil^2 (`fillcmp.py`, `necks.py`), the same in both sets:
  - **In1 ZJ01: the whole band between the supposed strips x01 / x02, 6,465 mil^2** (x 289-539, y 63-279: round TH2,
    V014, TJ003; no GND item of its own).
    - Its only join is the web at **(289.7, 64.7), ~2.2 mil wide**, between V001's channel end
      (`plane_x02end_hole_In1` 11.5) and TJ001's channel (`plane_track_In1` 7.5) (crop `m_in1_band_neck.png`).
    - **C's 2a**: ease V001's hole rule to ~9.7 (still >= 7.87) and / or TJ001's channel for 4.
  - F.Cu ZF01: 72.7 at (553, 422) (neck between V042 / V041's F rings), 5.9 at (549, 452) (V048 / V049).
  - ZF02: 13.8 at (456, 282) (U3.23 / V023), 6.6 / 6.4 at (466, 341) / (466, 374) (V028 / V031 / V036).
  - B.Cu ZB01: 16.8 at (264, 153) (C6.2 / R2.8), 5.1 at (388, 153), 4.3 at (235, 230).
  - ZB07 15.0, ZB08 12.7, ZB06 4.1 (the no-net islands).
  - In1: 15.5 at (467, 374), 12.3 at (466, 341).
  - All are necks of 3.4-3.9 between anti-pads, except the In1 band (2.2).
  - **C's 2a** for the In1 band, ZF01's 72.7 piece and any piece a pad or track needs. The crumbs between anti-pads:
    2a or 4a, the drafter's call.
- Necks KiCad keeps but flags: ZB05's P3.24 / V058 3.57 (the island's only join: widen to 4, D's rule); the ZF01 /
  ZF02 2.95 (make ZF02 lap ZF01 by >= 4: no copper change).

### Mask

- **Webs:** P3's land openings (mask 1.44) leave **26 webs of 4.37** (one 4.55).
  - JLCPCB (blue 0.10 mm = 3.94): met.
  - **PCBWay (blue = other colour: 4.5 normal, 4 medium): below normal.** D's web answer: openings shrunk just
    enough, >= 4.55.
  - Arrays: webs 5.69. 0402: 11.2. The F window has no webs.
- **Stubs:** none. No mask island inside an opening. The window GMT01 holds the lands at 0 expansion.
- **JLCPCB land openings < 0.09 mm (3.54) from other-net copper: 37** (both builds), **C's 13a** (shrink locally):
  - C4.1 / TB005 1.81, U1.8 / TB020 1.81, L3.7 / TB033 1.89, L3.5 1.93, L3.6 2.09, C5.2 / V003 2.21;
  - P3.MP / P3.23 / P3.19 / P3.21 2.27-2.36, P3.14 2.41, C4.2 2.43;
  - P3.16 / P3.8 / P3.7 / P3.6 / P3.MP / P3.12 2.55-2.75;
  - U2.6-U2.8 2.77-2.83, P3.18 2.84, U1.7 / U1.6 2.86 / 2.88, U2.4 3.01;
  - L3.1-L3.4 / L3.8 (to PZB_V054 / V055) 3.13-3.17;
  - P3.20 / P3.10 / P3.15 / P3.17 / P3.22 3.24-3.35, C5.1 3.38, P3.MP / PZB_V024 3.48.
  - H3-H5's mask-defined openings touch the GND pour by design: not counted.

### Silk

Texts only, all kept as printed (A-D). The strokes are 0.107-0.165 mm (U1 4.23, C4 4.72, designators 5.25, "QVGA" 6.5)
and heights 0.48-0.86 mm, below both fabs' text minimums. No line or mark, so `silk_min_line` changes nothing (q3a).
Fab note: the original fab clipped its silk round tented vias.

## 5. Every kind against the prior answers

| Kind (this board) | Answer | What it changes |
|---|---|---|
| 37 gaps 3.50-4.00 after widening | C's 1a / D's "nudge all" | chains in the F / B die fan and the P3 field, 0.03-0.53 mil; the flatted via pads beside widened tracks (V013 F / B, V017 F / B, V019 F) shrink by the shortfall (D's VL036) |
| Bond lands 3.82 (`clear_U3_lands`) | B's q1a | 23 lands 5.43 wide; in-land trace ends centred (TF011 / TF012 / TF013 / TF014 / TF016) |
| P3.MP / ARESET_N (`clear_P3MP_ARESET_N`) | B's q1a | the MP tab's lower edge ~0.45 |
| Ring-flat zone rules < 4 (11) | D's re-add at 4 | per item, rule order kept |
| Pour necks / pieces | C's 2a | In1 band 6,465 mil^2 (neck 2.2); ZF01 72.7; ~120 mil^2 of crumbs |
| Connection width ZB05 3.57, ZF01 / ZF02 | D's (a joint widened to 4) / outline overlap | no photo change |
| PCBWay edge strips | C's 5a | 1,590 / 1,590 / 1,075 mil^2 accepted |
| JLCPCB land openings (37) | C's 13a | openings shrunk to 3.54 from other-net copper |
| P3 mask webs 4.37 (PCBWay) | D's webs | openings >= 4.55 |
| TH1 / TH2 rings 9.45 (PCBWay) | B's q5a | medium class |
| Via holes 0.152 mm (PCBWay) | C's 8a at <= 1.5 mm | at 1.6 mm the HIGH class: Q1 |
| Via rings 4.9 round (PCBWay) | C's 9a | medium |
| Inner hole to copper: TJ003 7.60 / 7.70 (JLCPCB) | the smallest fix (D / C) | TJ003 moved 0.3 (supposed) |
| Silk | q3a | nothing |
| Four finishes | 14c | ENIG first |

**New kinds (questions for the user, recommendation first):**

- **Q1 Board thickness** (G5's own question; section 1).
  - (a) The user measures one board with calipers [rec.].
  - (b) 1.6 mm as built: PCBWay's via holes fall in its high class (10.5 : 1).
  - (c) 1.0 mm: normal class at both fabs; the same fab drilled 0.15 mm holes on 0.8 mm D.
  - (d) 0.8 mm as D.
  - Crop `q_ringflat_V011_F.png` (the 0.152 mm hole).
- **Q2 PCBWay via rings at the ring flats.** The original's trimmed rings leave 2.0-3.95 at 30 via layers, against
  PCBWay's 4 (medium). JLCPCB's 1.97 is met.
  - (a) Every flat grows to ring 4 in the PCBWay set [rec.: meets the published limit]. The 13 with room grow free.
    For the 17 others, tracks nudge 0.12-1.87 (chains in the fans) and P3.MP / P3.12 / P3.9 / P3.7's inner ends trim
    0.27-0.95.
  - (b) Rings >= 3 (A / D's PCBWay value): only the 8 below 3 grow (d 12.0), and only TF004 / TB017 move, which the
    7-mil hole rule moves anyway. Cheapest; valid only if PCBWay still offers a 3-mil ring.
  - (c) Keep the original's flats, with a note asking PCBWay to accept.
  - (d) No PCBWay set for this board.
  - Crops `q_ringflat_V011_F.png`, `q_ringflat_V016_B.png`.
- **Q3 JLCPCB's via hole to copper 0.2 mm on the outer layers.** 17 outer pairs at 6.15-7.85: the original's own
  copper. D / C's "smallest fix" covered single inner items.
  - (a) The smallest fix per item in the JLCPCB set [rec.]: tracks moved off the holes 0.02-1.72 (TF004 the most),
    chained with the 1a nudges; P3.MP / P3.12 / P3.9 / P3.7's inner ends trimmed 0.14-0.82.
  - (b) Keep the original's as a documented exception. JLCPCB's own minimum via (0.05 ring + 0.09 gap) gives only
    0.14 mm on an outer layer anyway.
  - PCBWay needs only TF004 0.85 / TB017 0.05 (smallest fix, no question).
  - Crop `q_hole_TB017_V016_B.png`.
- **Not a user question, for the orchestrator: the NPTH lands H3-H5 on the inner layers.** See section 6. Crops
  `q_npth_H4_In1.png`, `q_npth_H4_In2.png`.
- **Minor, fold into 4a unless it persists after q1a: funnel teardrops KiCad drops at 4 mil** (lands 14 / 15 / 16 / 17
  / 21, V013 F; 213 mil^2). The experiment shows they return once the lands are narrowed and the traces centred.

## 6. Plated-hole inner pads (the S4b tool finding)

- `kicad-cli pcb export gerbers --layers In1.Cu,In2.Cu` of g5zf was read with gerbonara and compared with the readback
  (`zcblobs.py`, the same raster as `zonecheck.py --gerber`; zonecheck itself stops at its photo step, since In1 / In2
  have no `inputs.yaml` photo layer).
- **TH1 / TH2: no EXTRA or MISSING blob.** The In1 pads (d 61.1, drawn in 8b) match; correctly no In2 pad. **Vias:
  none.**
- **NEW: H3-H5 (unplated) show EXTRA on both inner layers.**
  - In1 5,851 / 7,503 / 6,977 mil^2; In2 5,900 / 7,556 / 7,027 mil^2: discs = the lands d 86.5 / 97.9 / 94.4. Net of
    the drills, ~2,990 / 4,310 / 3,370 mil^2 of copper per layer, right up to the unplated hole wall.
  - Cause: the saved board writes the NPTH pads as `(layers "*.Cu" "*.Mask")` without `remove_unused_layers`. The
    land types say F.Cu / B.Cu only, and the readback, taken before the save, shows F / B only.
  - On In1 the plane and the land become one piece (step 6's note "on In1 KiCad's fill keeps out the land's outline"
    is this effect). On In2 they are three isolated no-net rings.
  - It affects the faithful set too. In the fab sets it puts inner copper at the NPTH wall (JLCPCB NPTH 0.2 mm,
    PCBWay 7), and KiCad's DRC does not flag it (the pad's own copper).
- Proposal (orchestrator / tool): draw.py writes NPTH pads that have copper with "remove unused layers / keep end
  layers" (as the PTH pads), or the lands become F / B copper round a bare NPTH.
  - Then In1 keeps the plane at the land's size (r 43.25 / 48.95 / 47.2) with a rule. Otherwise the 6.3 hole rule
    fills it in to ~r 36.6-40.3.
  - Check A-D's and the other sensor boards' NPTH lands the same way.

## 7. Assembly

- **Placed: 12, all on the component side** (B): P3, R1, R2, C1, C2, C4, C5, C6, C7, U1, U2, L3.
- **BOM: 6 lines.** DF40C-24DP-0.4V(51) x1; 51R 0402 x1; 10R x4 array 0804 x1; 2u2 0402 x3 (C1, C4, C6; C4 on its own
  land type); 1n 0402 x3; 4-line filter array 0804 x3 (U1, U2, L3).
- **Not placed:** TH1 / TH2 (the shutter by hand), H3-H5 (holes), U3 (the bare die, glued and wire bonded).
  Board-only MW1 is never placed. No fiducials, no test lands.

## 8. The faithful spec sheet's numbers (for fab.yaml)

- **Vias:** 62 through, hole 0.152 mm (6.0 mil), pad 0.401 mm, tented both sides.
  - 43 outer via layers have the original's trimmed rings: a round pad 0.254-0.394 mm plus a flat-sided copper disc of
    0.401 mm. **The ring at the flats is 0.051 mm minimum** (V011 F.Cu).
  - Inner pads 0.401 mm; V029 / V030 In2 and V047 / V049 In1 0.391; V035 / V037 In2 0.371.
  - No blind / buried / micro vias.
- **Plated holes:** TH1 / TH2 1.072 mm, pad 1.552 mm (F, In1, B).
- **Unplated holes:** H3 1.539 / H4 1.626 / H5 1.727 mm, each with a copper land 2.197 / 2.487 / 2.398 mm on both faces,
  joined to the GND pour (the original's). The fab must keep that copper (drill after plating) and keep it off the
  inner layers (section 6). H4's bore is not round on the original (drawn round).
- **Finest track:** 0.090 mm (56 tracks: B.Cu 33, F.Cu 16, In2 7). Classes 0.110 / 0.140 / 0.190 mm; In1 0.152 /
  0.356 (supposed).
- **Finest gap:** 0.097 mm (U3's lands 3.82; fan traces 3.81 / 3.84; P3.MP / ARESET_N 3.81). Else 0.1 mm.
- **Finest necks:** In1 0.056 mm (the band's web, supposed). Pours drawn >= 0.076 mm min width; crumbs 0.086-0.099 mm
  between anti-pads.
- **Copper to edge:** >= 0.200 mm (B.Cu / In1 corner; F.Cu 0.208); sides 0.21-0.27 mm; lands >= 0.539 mm (H5); holes
  >= 0.87 mm.
- **Hole to hole:** >= 0.309 mm (V011 / V005).
- **Outline:** 16.292 x 18.429 mm, routed, four corners r 1.980 mm (one radius).
- **Die:** 23 wire-bond lands 0.143 x 0.375 mm at 0.24 mm pitch, gaps 0.097 mm, no paste. One F mask window
  5.51 x 0.51 mm round them at 0 expansion; the die is glued on mask.
- **Silk:** component side only, white. Designators 0.53 mm (ink ~0.67 mm) / stroke 0.133 mm (C4 0.48 / 0.120, U1
  stroke 0.107); "PCB5103" / "REV1" 0.54 / 0.133; "QVGA" 0.86 / 0.165. Clipped at mask openings in the files; the
  original also clipped it round tented vias.
- **Mask:** blue both sides. Expansion 0-0.060 mm (0-2.35 mil: board 2.0, 0402 2.28, R1 2.19, P3 1.44, TH 2.35, H3-H5
  / U3 0). Land openings cut back round 6 tented vias (r 0.192 mm: C1.1, P3.9 / P3.11 / P3.13 / P3.24, a P3.MP). P3's
  webs 0.111 mm. No pull-back from the edge (mask to the outline).
- **Finish:** ENIG (the bond lands).
- **Tell the fab:**
  - 0.152 mm vias at the chosen thickness;
  - the trimmed via rings (0.051 mm);
  - wire-bond lands (gold, no paste);
  - NPTH with copper lands;
  - 4 layers, the inner layers supposed (not copied from the original).

## Proposals for the G5 method (this board)

- **Agents:**
  - Two variant drafters for both fabs, as B / C, each with its own part files: tracks / vias / lands, and zones /
    mask. No reviewer agents; `gerbcheck.py` and the three review pages instead.
  - Drafter 1: `<fab>.tracks.yaml` / `.lands`: the 37 nudges, U3's lands and in-land ends, P3.MP, the via pads beside
    widened tracks, hole clearance per Q3, the PCBWay rings per Q2.
  - Drafter 2: `<fab>.zones.yaml` / `.mask.yaml`: the ring-flat rules at 4 in order, the In1 band and the other necks
    (2a), ZB05 / ZF02, P3's PCBWay webs, JLCPCB's 37 openings.
  - If the user picks Q2 (a), the fan work roughly doubles: split drafter 1 at x 450 as step 8 did (west the die fan,
    east the P3 field).
- **Before the drafters:** the NPTH inner-layer fix (section 6, the orchestrator / tool) and the thickness (Q1): it
  sets PCBWay's via class and the stack-up.
- **The user decides:** Q1 thickness, Q2 PCBWay rings at the flats, Q3 JLCPCB outer hole to copper. Everything else
  takes a prior answer.

## Crops (`work/S304_full_27/views/g5m/`)

| Crop | Shows |
|---|---|
| `q_ringflat_V011_F.png` | F.Cu photo \| PCBWay probe: V011's ring flat (ring 2.0), TF004 6.15 from the hole (Q1 / Q2 / Q3) |
| `q_ringflat_V016_B.png` | B.Cu: V016's flat (ring 2.35) toward TB017 (Q2) |
| `q_hole_TB017_V016_B.png` | B.Cu, JLCPCB probe: TB017 6.95 from V016's hole (Q3) |
| `q_npth_H4_In1.png`, `q_npth_H4_In2.png` | inner Gerber vs design at H4: the land disc on In1 / In2 (red = Gerber only) (section 6) |
| `m_u3_lands_fan_F.png` | the die fan, JLCPCB probe: TF011 / TF012 3.50, in-land ends 3.58 (1a / q1a) |
| `m_u3_bond_lands_F.png` | bond lands 11-13 on the photo: land width, the bond feet (q1a, what bonding keeps) |
| `m_p3mp_aresetn_B.png` | P3's bottom-left MP tab, TB025, TB030 (q1a) |
| `m_in1_band_neck.png` | In1 over the raw X-ray, faithful: the 2.2-mil web that alone joins the 6,465 mil^2 band (2a) |
