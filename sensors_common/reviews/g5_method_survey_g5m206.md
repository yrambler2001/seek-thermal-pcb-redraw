# G5 method survey g5m206: S206_full and S206_half (step 9: fab outputs), 2026-12-03

Agent g5m206 (Opus), report plus the four probe variant files; no other board file changed, nothing committed, no git
command that changes anything. Brief: `S_g5m_common.md` (scratchpad). Units mil in the board frame (top-left origin, y
down) unless written mm. Helpers in `work/sensors/g5m/g5m206/` (`facts.py`, `drcsum.py`, `geom.py`, `measure_all.py`,
`zones.py`, `necks.py`, `minima.py`, `plotdiff.py`, `pair.py`, `zc_gerber.py`; their outputs `m_*.txt`, `z_*.txt`,
`necks_*.txt`, `min_*.txt`, `build_*.log`, `plots/`). Crops `work/<board>/views/g5m/` (list at the end).

Files written: `S206_full/decisions/variants/jlcpcb.yaml`, `pcbway.yaml`; `S206_half/decisions/variants/jlcpcb.yaml`,
`pcbway.yaml` (global entries only, the prior answers applied; this report's numbers in the notes).

## The builds (all `--no-photos --drc`)

| Build | Board | Readback | DRC (violations / unconnected / excluded) |
|---|---|---|---|
| g5sff faithful | S206_full | 0 | 0 / 0 / 4 (EXF01-04) |
| g5sfj `--variant jlcpcb` | S206_full | 0 (52 tracks widened, 4 zones' min width 4, 1 silk shape widened) | 23 / 0 / 4: 9 clearance, 2 hole_clearance, 12 connection_width (warnings) |
| g5sfp `--variant pcbway` | S206_full | 0 (the same) | 21 / 0 / 4: 9 clearance, 12 connection_width |
| g5shf faithful | S206_half | 0 | 0 / 0 / 1 (EX01) |
| g5shj `--variant jlcpcb` | S206_half | 0 (55 tracks widened, 3 zones' min width 4, no silk shape) | 16 / 0 / 1: 12 clearance, 3 hole_clearance, 1 annular_width |
| g5shp `--variant pcbway` | S206_half | 0 (the same) | 13 / 0 / 1: 12 clearance, 1 annular_width |

No PROBLEM lines. **0 unconnected in every build**: no join is lost at 4 / 4. The zone fills are identical in the
JLCPCB and PCBWay builds (both fabs: the same zone minimum, the same pour rules); the two fabs differ only in hole
clearance (JLCPCB 0.2 mm via / 0.3 mm PTH vs PCBWay 7), the PTH ring class (JLCPCB 0.15 mm, PCBWay 8 medium), the
edge distance (unused here) and JLCPCB's 0.09 mm land-opening rule (13a).

The probe files add one rule each that B's model did not have: `jlc_pth_ring` (annular_width 0.15 mm on pads) /
`pw_pth_ring` (8 mil, B's q5a), so the DRC itself checks the plated-hole rings (S206_half's H1 is the only item); they
load after `rules/step8.yaml`, so `ring_H1` (2.5) no longer applies in the fab sets (as B's q1a: the exception stays in
the faithful set only).

---

## S206_full ("PCB2433 REV3")

### 1. Materials (crop `work/S206_full/views/g5m/m1_materials.png`)
- **Mask green on both faces** (F.Mask = 3_Top_No_Shutter: light green over copper, teal over laminate; B.Mask green).
- **Silk white**, component side only (the board text, the bar beside P3, U2's dot; the 14 designators added by the
  user's G4 3a are not on the original). The sensor side has no silk.
- **Finish: ENIG** (as B / C): the bare lands are pale gold / cream on the sensor side (the F window over the pour, the
  18 bond lands with their wire stitches, TH1 / TH2's rings, H1-H3's annuli); the component-side lands read silver-white
  = solder left from the removed parts (as D). Copper weights cannot be read from the photos.
- **Title block: "PCB2433 REV3"** (printed "PCB2433" / "REV" + "3"). Fab marks (B.Fab, not printed): UL, JK1, a
  triangle, 94V-0, date code "0820".
- **Thickness**: no photo shows an edge (microscope stacks, unmasked stacks, the scan and the phone photos are all top
  views). The drills: the S vias' finished hole 6.0 = 0.152 mm, thickness : hole **5.2 / 6.6 / 7.9 / 10.5** at 0.8 /
  1.0 / 1.2 / 1.6 mm; the L vias 0.201 mm: 4.0 / 5.0 / 6.0 / 8.0. A 0.15 mm via in a 1.6 mm board (10.5 : 1) is unusual
  for a cheap volume module; at <= 1.2 mm it is ordinary: weak evidence for a board thinner than 1.6. The X-rays are
  oblique (the shutter frame's posts sit ~30 mil off their holes) but the beam angle is unknown, so their face parallax
  gives no thickness. P3 (DF40C-24DP plug) mates A's DF40C(2.0)-24DS receptacle: the stack height comes from the
  connector pair, not from the board. Board A (this board's main board) was set to 1.2 mm by the user; B / C 1.6
  (C measured); D 0.8 (Hirose's plug drawing).
  - JLCPCB: 0.8 / 1.0 / 1.2 / 1.6 all listed for 4 layers; its 0.15 mm via hole is allowed at every thickness (below its
    preferred 0.2 mm: a cost note); no aspect-ratio rule stated; nothing else changes.
  - **PCBWay: at 1.6 mm the S vias are above 10 : 1 = its HIGH class** by the 2026-12-03 reading (C's 0.157 mm holes at
    1.6 mm, 10.2 : 1, were read as "medium" on 2026-11-30 under "below 0.2 mm with ratio >= 10 = medium"); at <= 1.2 mm
    every via is in the normal class. At 1.6 mm: drill the S vias 0.16 mm in the PCBWay set (10.0 : 1 = medium; ring
    (15.1 - 6.3) / 2 = 4.4 >= 4 medium) or accept the high class (question q2).

### 2. Probe files
`S206_full/decisions/variants/jlcpcb.yaml` / `pcbway.yaml`: B's global entries with the prior answers applied, the
4-layer limits of the table, this board's numbers in each note: `min_track` 4 (the thin class 2.76 = 0.07 mm: 51
tracks, F 12 / B 23 / In1 4 / In2 12, and F.Cu TF001 3.54 = 0.09 mm), `via_drill` 0.15 mm (nothing changes: S 0.152,
L 0.201), `zone_min_width` 4 (ZF01 0.5, ZB01 / ZB02 1.0, ZJ01 2.0), `silk_min_line` 0.15 mm (the bar GSB03 5.55 -> 5.91;
texts kept), rules (clearance / track / connection 4; hole clearance JLCPCB 0.2 mm / PCBWay 7; hole to hole 0.2 mm /
11; min hole 0.15 mm; JLCPCB via pad 0.25 mm / annular 0.05 mm; PCBWay annular 4 (C's 9a); edge 0.2 / 0.25 mm), add_rules
`jlc_clearance` / `pw_clearance` (4, non-zone pairs) and `jlc_pth_ring` / `pw_pth_ring`.
- **Step-8 exceptions**: none on S206_full (no `rules/step8.yaml`; the 8a values are board.yaml rules, replaced by the
  fab limits).
- **Exclusions EXF01-04** (the dangling vias V023 / V044 / V054 / V056): kept; unchanged at 4 / 4 (still excluded in both
  fab builds). V023 (EXF01) has a new fab-set item: its ring meets P3.14's inner end in a 3.43-wide junction (below).

### 3. Builds: see the table above.

### 4. Kinds found and measured
- **Tracks below 4**: 52 widened (above). Gaps after widening (F.Cu fan, `m_S206_full.txt` sec. 1): TF008 CAM_DATA0 |
  TF009 CAM_FRAME **3.85** at (250.4, 333.6) (faithful 5.09), TF009 | TF010 ARESET_N **3.92** at (258.3, 340.3), TF010 |
  TF011 U3_4 **3.97** at (257.2, 349.5) = DRC's 9 clearance items (3 pairs); next TF007 | TF008 4.03. Nothing below 4 on
  B.Cu / In1 / In2 (the faithful minimums: F 5.05, In1 5.02, In2 5.27, B 5.90).
- **Via holes to inner copper** (JLCPCB 0.2 mm = 7.87): the supposed In2 CAM_VCC2 run **TK007** 7.66 from V020's hole
  (174.5, 305.8) and **7.59** from V028's (174.6, 341.4) (faithful 8.21-8.28; PCBWay's 7 met). Outer: via holes to tracks
  >= 9.60 (V013 - TF003).
- **Die bond lands (U3)**: 18 lands **3.84 x 12.84 (0.0975 x 0.326 mm) at 9.025 (0.2292 mm)**, gap **5.19**; nearest
  other-net copper in the fab build 5.10 (the widened fan tracks). The width is below 4 (0.16 short); the fan tracks are
  now 4 wide where they run into the lands (crop `q1_bond_lands.png`). Widened to 4: gap 5.03 (question q1).
- **P3's 0.4 mm lands**: 28 x 7.25 x 37.55, pitch 15.748, gap 8.50; mask webs between the openings 5.60 ([1.45, 3.25]);
  nearest other-net copper 5.90 (P3.16 - V031). Fine for both fabs.
- **Vias**: S 49 hole 6.0 / pad 15.1 (ring 4.55), L 11 hole 7.9 / pad 18.6 (ring 5.35); inner pads the outer size where
  joined. JLCPCB (0.15 / 0.25 mm, pad >= hole + 0.1 mm): met. PCBWay: S ring 4.55 below normal 5, within medium 4 (C's
  9a); L 5.35 normal; S hole ratio: section 1. Hole to hole: closest drills **13.91** (V005 / V002): JLCPCB 7.87 / PCBWay
  11 met; PTH to via 42.31 (TH1 / V050), PTH to PTH 109.8: JLCPCB's 0.45 mm (17.72) / PCBWay's 16 / 14 met.
- **Plated holes** (edge of hole to other-net copper, `m_S206_full.txt` sec. 3; the same in both fab builds within the
  0.62 track growth): TH1 / TH2 (40.7 / pad 60.5, In1 pads since 8b): F 19.22 / B 18.72 (the GND pours), **In1 17.22**
  (the plane's anti-pad), In2 28.65 (TH2 - TK012) / 48.2. H1 (91.1 / 147.0): In2 20.43 (TK001), In1 31.49. H2 (oval
  68.4 x 61.8): In1 16.86 (TJ001). H3 (60.3 / 84.1): In1 41.15. All >= JLCPCB's 0.3 mm (11.81) PTH-to-inner and 0.28 mm
  (11.02) PTH-to-track, and PCBWay's 7. H1-H3 have no inner copper of their own: the In1 plane stays 12.52 from their
  holes (plane_H_hole 12.5, >= 11.81). **PTH rings**: TH 9.9 (PCBWay normal 10: medium 8, B's q5a), H3 11.9, H2 11.8-12.8,
  H1 27.95; JLCPCB's 0.15 mm met everywhere.
- **Copper to edge**: 21.44 (F / B / In1 pours' corner arcs; In2 28.0): no fab edge rule touches it.
- **Pours / planes at the 4-mil zone minimum** (`z_S206_full_j.txt`, the same in the PCBWay build): lost **4,018 mil^2**
  (F 491.5, In1 2,280.4, B 1,246.4; In2 has no zone), gained ~1. By kind (positions = a point in the part):
  - **pieces cut off** (>= 4 wide, removed as islands when their necks went): F/In1/B the same **via-field piece at
    (190.3, 323.4) 160 mil^2 on each of the three layers** (between four other-net vias' clearance discs, joined by necks
    1.4-3.2 at (192.6-193.8, 302-349); crop `z_piece_190_323_BCu.png`); In1 (supposed) **(240.7, 163.6) 304** (between the
    channel of TJ00x and V0xx's anti-pad, crop `z_piece_241_164_In1.png`) and **(29.6, 477.9) 170** (between an anti-pad,
    a relief and the plane edge, crop `z_piece_30_478_In1.png`); B.Cu (24.9, 448.4) 31, (625.7, 139.7) 31, (561.0, 410.8)
    13. Total F 160, In1 634, B 235.
  - **necks / strips lost** (< 4 wide, joined at both ends): B.Cu the **cap column's GND strip x 134.2, y 293-498** (drawn
    at the photo width 1.4-2.0 by the S3c answers; 7 parts, 324 mil^2; crop `z_strip_x134_BCu.png`), the strip y 382.4 x
    288-316 (2.15-3.55, 51), x 97 y 293-310 (2.3-3.9, 23), (665.3, 87.0) 16, (487.8, 426.9) 8, (614.8, 85.7) 6; F
    (626.0, 134.8) 8, (648.9, 36.9) 6, (194.5, 303.0) 5; In1 (624.3, 133.3) 8, (194.6, 303.4) 5. ZF01 1 -> 2 pieces, ZB01
    3 -> 2, ZJ01 1 -> 1 (each piece still holds a join).
  - **necks < 4 still filled** (KiCad's tolerance; the 11 zone connection_width warnings 3.72-3.83, `necks_S206_full_j.txt`):
    on F / B / In1 at (38.2, 477.0) 3.70, (58.5, 294.8) 3.70, (193.8, 349.3) 3.88, (194.6, 302.0) ~2.8 (a pinch); In1 the
    webs between V002's and V005's reliefs (635.2, 57.4) 3.62 / (650.1, 37.4) 3.75 (KiCad: V002 3.79, V005 3.83 x 2); B
    (488.7, 427.8) 3.71, (612.6, 96.2) 3.96.
  - **pull-backs along the widened tracks** (the pours keep their clearance from the 0.62-wider tracks): In1 ~1,330 mil^2
    along TJ001-TJ004 (crop `z_pull_In1.png`), B ~200, F 6.
  - **tapers / tips, edge slivers, crumbs**: F 74 / 150 / 82, In1 112 / 88 / 100, B 120 / 142 / 117 mil^2 (the left
    pull-back x ~23 beside the reliefs, the corner arcs at y 620, the right side x ~703: 2-2.6 wide slivers).
- **Connection width (track / pad)**: **V023 - P3.14 (MISO) 3.43** at (572.4, 326.2): V023's ring only touches P3.14's
  inner end, and it is P3.14's only join (J1.6 -> TB028 -> V023 -> P3.14; crop `j_V023_P3.14_BCu.png`).
- **Teardrops**: KiCad drops one via teardrop in the fab sets: **V025 F.Cu (243.5, 329.6)**, CAM_DATA0's, 5.05 from
  CAM_FRAME in the faithful set; it no longer fits 4 from the widened TF009 (118 teardrop pieces vs 119).
- **Mask**: no web below 4 on either face (F: none below 7; B smallest **4.18** between R2's openings (32.1 / 71.3,
  376.9 / 416.1) and at (365.3, 261.8)); no stub; the F window GMT01 runs to the outline (no edge strip).
- **JLCPCB land openings < 0.09 mm (3.54) from other-net copper**: **1, R2.5 2.48 to TB008** (CAM_VCC16; 3.10 before the
  track grew). Next P3.16 3.67 (V031), P3.20 3.93.
- **Silk < 0.15 mm**: the bar GSB03 5.55 (widened to 5.91 by `silk_min_line`); U2's dot d 9.0 stays; texts kept (board
  text 33.2 / 8.0, the added designators 13.0 / 3.1: below JLCPCB's 1.0 mm / PCBWay's 0.8 mm text, as B).
- **Excluded items**: EXF01-04 excluded in all three builds; nothing new to exclude.

### 5. Every kind -> a prior answer (what it changes here)
- **1a nudge gaps to 4**: the 3 F.Cu fan pairs (+0.15 / +0.08 / +0.03); JLCPCB only: TK007 (In2, supposed) 0.28 off V020
  / V028's holes.
- **2a widen necks to 4 by easing the pinching neighbour**: the pieces (F 160, B 235, In1 634 mil^2), the B strips (cap
  column x 134, y 382, x 97, 4 small) and the 11 necks < 4 still filled (or C's / B's documented rule where a neck is a
  loop). The In1 plane is supposed copper: easing its supposed anti-pads costs nothing faithful (orchestrator's note: the
  drafter may also simply let a supposed In1 piece go; no join depends on any of them).
- **D's "a neck that is a pad's only joint widened to 4"**: V023 - P3.14 (e.g. a 4-mil track from V023's centre to P3.14,
  hidden in the ring and the land).
- **3a / 4a / 5a**: tips, edge slivers, crumbs and the pull-backs along widened tracks accepted (~1,000 mil^2 + the
  pull-backs); the V025 teardrop dropped in the fab sets (as B's q4a: a small original feature that no longer fits).
- **6a / 7a / 10a**: nothing (no copper near the edge; PTH-to-inner already >= 0.3 mm; no inner pad too small).
- **8a / 9a**: PCBWay medium via ring for the 49 S vias (4.55); the S holes at 1.6 mm see q2.
- **12a**: no mask stub / web below 4. **13a**: R2.5's opening shrunk in the JLCPCB set (>= 3.54 from TB008).
- **q1a**: no step-8 exception here. **q2a**: no inner pad near an NPTH. **q3a**: the bar 5.55 -> 5.91 (done by
  `silk_min_line`). **q5a**: TH1 / TH2's rings 9.9 (PCBWay medium). **14c**: four finishes.
- **New kinds**: the bond lands' width (q1) and the PCBWay via class at 1.6 mm (q2, with the thickness).

### 6. Plated-hole inner pads (the S4b tool finding)
Inner Gerbers of g5sff (`kicad-cli pcb export gerbers --layers In1.Cu,In2.Cu`) compared with the design by
`tools/zonecheck.py --gerber` (through `zc_gerber.py`, which takes the fab origin as KiCad's page origin: the sensor
boards have no `decisions/fab.yaml` yet, and `tools/gerber.py` reads the origin from it): In1 24.8 mil^2 / In2 3.3 mil^2
raw (edge pixels), **0.0 after the 0.75 opening: no EXTRA / MISSING blob anywhere, none at TH1 / TH2 / H1-H3**. (The
photo half of zonecheck stops on the inner layers: `inputs.yaml` has no In1 / In2 photo of its own, only the
`kicad_layer_photo` mapping to XRayRaw.)

### 7. Assembly
20 parts. **Placed 13**: P3, U2, R2, R3, R5, C1-C7, C9 (BOM 7 lines: P3 DF40C-24DP-0.4V(51); U2 LP5907SNX-2.8/NOPB; 2u2
x 5 (C1, C3, C4, C6, C9); 1n x 3 (C2, C5, C7); R2 10r 4-array; R3 100r 4-array; R5 22k). **Not placed 7**: H1-H3,
TH1 / TH2 (the shutter fitted by hand), U3 (the bare die, glued and wire bonded), J1 (unfitted FPC lands, `dnp`); the
board-only MW1 never. Bottom parts (all but the holes / die).

### 8. The faithful spec sheet's numbers (for fab.yaml `notes: faithful`)
- Vias: 60 through, tented both sides (7 lie bare in the sensor-side window: V001, V032, V039, V047, V053, V059, V060):
  **49 hole 0.152 mm / pad 0.384 mm**, **11 hole 0.201 / pad 0.472**; inner pads the outer size where a track / zone joins.
- Plated holes: H1 2.314 mm / pad 3.734; H2 oval 1.737 x 1.570 / pad 2.388 x 2.169 (turned -64.83 deg); H3 1.532 / 2.136;
  TH1 / TH2 1.034 / 1.537 (+ In1 pads). No unplated hole.
- Finest tracks **0.070 mm** (the thin class, 51 tracks) and 0.090 mm (TF001); classes 0.22 / 0.25 mm.
- Finest gaps: **0.128 mm (5.05)** on the sensor side's fan (CAM_FRAME TF009 vs CAM_DATA0's teardrop at (250.3, 333.6));
  bond lands 0.132 mm; In1 0.127 (5.02, plane channels); In2 0.134; component side 0.150.
- Finest pour necks: F.Cu 0.56 mil (the left pull-back beside a relief, (22.5, 497.4)), B.Cu 0.58 ((613.8, 85.2)); the cap
  column's GND strip 1.4-2.0 mil (x 134.2): the original's (pieces left unjoined where one etches through; no signal
  depends on them).
- Copper to edge **0.545 mm (21.44)** (the pours' corner arcs; In2 0.71 mm).
- Outline **18.504 x 16.427 mm**, four corners **r 2.033 mm** (80.03 mil); routed all round.
- Bond lands: **18, 0.0975 x 0.326 mm at 0.2292 mm pitch, gap 0.132 mm**, wire bonded, no paste.
- Silk (component side, white): board text 0.84 mm / stroke 0.20 mm; the 14 added designators 0.33 / 0.079 mm (B's
  class); the bar 0.141 mm line; U2's dot d 0.229 mm. No silk on the sensor side.
- Mask: land expansions **-0.053 .. +0.083 mm** (default 0.066; P3 [0.037, 0.083] along / across, J1 [0.076, 0.041],
  U2 -0.041 / centre pad -0.053, TH 0.074, H1-H3 / U3 0); the sensor-side window (bare gold pour + the bond-land cavity)
  runs through the 0.55 mm copper pull-back to the board edge at the top, right and bottom; elsewhere the mask runs to
  the edge.
- Tell the fab: the bond lands are wire-bond lands (no paste; the finish must suit bonding); J1's 14 lands are bare
  (unfitted); the inner layers are designed, not copied (the original's inner copper is not photographed); the
  original fab's marks are not in the files.

---

## S206_half ("PCB1830 REV2")

### 1. Materials (crop `work/S206_half/views/g5m/m1_materials.png`)
- **Mask green on both faces**; **silk white**, component side only (22 printed designators, "PCB1830", "REV 2", "206",
  U3's dot and a small dot under R7's label).
- **Finish: ENIG** (pale gold bands over the F ring pour, the bond lands, TH1 / TH2's rings, TP1); the olive F die window
  is bare laminate with no copper and no mask; the B lands silver-white (solder from the removed parts). Copper weights
  cannot be read.
- **Title block: "PCB1830 REV2"** (also "206" = the sensor type). Fab marks (B.Fab): 94V-0, "1220", JK1, a triangle, UL
  (traced on B.Mask@Parts).
- **The mask stops 1.5-5 mil (0.04-0.13 mm) short of the outline on every side, both faces** (g4m206: medians F 1.4 /
  3.1 / 5.1 / 3.3, B 2.1 / 2.4 / 2.1 / 4.9 L / R / T / B): not drawn (step 7); a fab note as B's board-end strip (B's 5a):
  "the original's mask stops 0.04-0.13 mm short of the edge on every side; the files carry the mask to the edge; the
  fab's own pull-back is acceptable".
- **Thickness**: no edge view. Its 49 vias have one 0.201 mm hole: thickness : hole 4.0 / 5.0 / 6.0 / 8.0 at 0.8 / 1.0 /
  1.2 / 1.6 mm = PCBWay's normal class at every thickness (8.0 at 1.6 is its limit, "a 0.2 mm hole up to 1.6 mm"),
  JLCPCB's preferred 0.2 mm. The X-ray x_8055's faces sit ~8.6 mil apart (B face (-4.25, +0.8) from the mid-plane):
  no beam angle, no thickness. Nothing on this board limits the choice.

### 2. Probe files
`S206_half/decisions/variants/jlcpcb.yaml` / `pcbway.yaml`: as S206_full's with this board's numbers: `min_track` 4 (the
thin class **3.0 = 0.0762 mm**, not 2.76: 53 tracks, F 10 / B 28 / In1 4 / In2 11, and F.Cu TF001 / TF002 3.94 = 0.1 mm),
`via_drill` 0.15 mm (nothing changes), `zone_min_width` 4 (ZB01 2.5, ZB04 2.0, ZJ01 3.0; ZF01 / ZF02 already 4),
`silk_min_line` 0.15 mm (nothing to widen; texts kept), the same rules / add_rules.
- **Step-8 exception `ring_H1`** (rules/step8.yaml, 2.5): kept in the files but overridden by the later `jlc_pth_ring` /
  `pw_pth_ring`, so H1 is checked at the fab's ring (the user's S1a 2a: "the fab sets widen the ring"; B's q1a way).
- **Exclusion EX01** (U5.15 without a copper join): kept; unchanged at 4 / 4 (excluded in both fab builds).

### 3. Builds: see the table above.

### 4. Kinds found and measured
- **Tracks below 4**: 55 widened. Gaps after widening (F.Cu fan, faithful 4.93-4.95): TF008 CAM_FRAME | TF009 ARESET_N
  **3.93** at (240.6, 356.3), TF005 CAM_PCLK | TF006 CAM_DATA1 **3.935** at (248.7, 308.3), TF006 | TF007 CAM_DATA0 **3.95**
  at (262.7, 305.5) = DRC's 12 clearance items (3 pairs). Nothing below 4 elsewhere (faithful B 5.44, In1 / In2 6.0).
- **Via holes to inner copper** (JLCPCB 7.87): the supposed In2 **TK010 CAM_PCLK 7.45** and **TK009 CAM_DATA0 7.55** from
  V032's hole (270.6, 404.1), **TK001 FLAG+ 7.51** from V006's (300.5, 124.1) (faithful 7.95-8.05 after step 8b; PCBWay's 7
  met). Outer: via holes to tracks >= 9.69.
- **Die bond lands (U5)**: 18 lands **3.46 x 12.47 (0.088 x 0.317 mm) at 9.173 (0.233 mm)**, gap **5.71**; lands 13 / 15
  (GND) 30.35 / 29.55 long toward the die (step 8b), 5.44 from other-net copper in the fab build. The width is **below
  JLCPCB's own 0.09 mm minimum** and 0.54 below 4; widened to 4: gap 5.17 (q1, crop `q1_bond_lands.png`). EX01 unchanged.
- **P3's 0.4 mm lands**: as S206_full (7.25, gap 8.50, webs 5.60 at [1.45, 2.8]); nearest other-net copper 5.87 (the GND
  pour at the land ends).
- **Vias**: 49, hole 7.9 / pad 17.9, ring 5.0: JLCPCB met, PCBWay normal (5) met. **V026 without teardrop** (step 8):
  unchanged in the fab sets, no DRC item (its widened tracks meet the ring without a flare: fine for a fab).
- **Plated / unplated holes**: TH1 / TH2 (41.9 / pad 61.0, In2 pads since 8b): F 15.22 (GND pour), In1 15.87 (anti-pad),
  **In2 16.09** (TH2 - TK006 CAM_VCC16), B 15.87: >= 11.81 / 11.02 / 7. **H1** (58.9 / pad 64.1, GND): the F / B pours and
  the In1 plane cover a 10-mil ring round the hole solid (r 29.45-39.45 100 % copper on F, In1, B); other-net copper
  >= 23.23 (In2 TK003) / 44.87 (In1) / 97.1 (outer). **H2** NPTH 65.7: copper 12.60 from its edge on F / In1 / B (the
  d ~91 keep-out), In2 64.8. Hole to hole: vias 17.83 (V027 / V024), PTH to via 47.8 (TH2 / V014), PTH to PTH 106.7,
  NPTH 93.5: both fabs met. **PTH rings**: TH 9.55 (PCBWay medium, q5a), **H1 2.60** (DRC: JLCPCB 0.15 mm / PCBWay 8).
- **Copper to edge**: 14.27 (F pour's corner arc), In1 14.40, B 14.54: both fabs met.
- **Pours / planes at the 4-mil zone minimum** (`z_S206_half_j.txt`, the same in the PCBWay build): lost **4,288 mil^2**
  (F 0: ZF01 / ZF02 were already 4; In1 1,233.9; B 3,053.8). By kind:
  - **pieces cut off**: B.Cu **(435.1, 559.5) 463 mil^2** (the pour piece between the tracks at x 410-460, y 545-575,
    its necks 3.0-3.8 at (455-485, 548) and (429.8, 572-578); crop `z_piece_435_560_BCu.png`), (429.2, 581.3) 30,
    (250.9, 526.2) 21.
  - **necks / bands lost** (B.Cu): the **band between two parallel tracks y 526.9, x 230-322** (3.44 wide drawn; crop
    `z_band_y527_BCu.png`), the **bottom band y 627.8, x 384-436** (3.08 between a track and the pour's straight edge,
    516 mil^2; crop `z_band_y628_BCu.png`), the strip **y 252.4, x 347-377** (2.8-3.97, 196), x 625.2 y 78-97 (2.6-3.5,
    68), y 438, x 453-472 (3.26, 25), and **ZB04's R7.2 - U4.3 GND link** (2.0-2.6 drawn at the photo width: ZB04 1 -> 2
    pieces). ZB01 2 -> 5 pieces (each still joined: 0 unconnected).
  - **pinches < 4 still filled** (`necks_S206_half_j.txt`; KiCad reports no connection_width here): B.Cu at U2's GND links
    (611.8-624.9, 37.4-64.7) 2.0-3.75, (588.9-596.9, 420.2) 2.8-3.6, (606.9, 95.5) 3.97.
  - **pull-backs along the widened tracks** (0.5 per side) with their corner tips: In1 ~1,150 (along TJ001-TJ004, crop
    `z_pull_In1.png`), B ~1,240 (incl. the parts the tool calls fingers: (268.2, 360.0), (201.9, 480.1), (582-645, 161-235)
    ...); tapers / crumbs: In1 46 / 36, B 202 / 148; edge B 661 (incl. the bottom band).
- **Teardrops**: two via teardrops dropped in the fab sets: **V017 F.Cu (240.1, 305.4)** (CAM_PCLK) and **V022 F.Cu
  (235.3, 332.6)** (CAM_DATA0), against the widened fan tracks (144 pieces vs 146).
- **Mask**: no web below 4 (F none below 7; B smallest 5.60 between P3's openings); the potting circle's land openings
  (X1, C11, R1) fine (no web, no other-net copper near); the die window's islands are > 7 wide.
- **JLCPCB land openings < 0.09 mm (3.54) from other-net copper: 48** (the GND pours' rules minus this board's openings):
  B 20 P3 signal lands **3.07** (P3.1, 3-7, 9-11, 13-23: the land ends, pour 5.85 - expansion 2.8), 25
  lands at **3.47** (C1.1, C2.1, C3.2, C4.1, C5.1, C6.1, C7.1, C8.1, C9.1, C10.1, C13.1, R5.2, R6.1, R6.2, R7.1, U3.1-U3.3,
  U3.5-U3.8, U4.1, U4.4, U4.5: pour 5.85 - 2.4), **TP1 2.72** (3.15); F **TH1 / TH2 3.27** (pour 5.65 - 2.4).
- **Silk**: nothing below 0.15 mm but texts (kept: designators 15.5 / 3.85, "PCB1830" / "REV 2" 32.8 / 5.4, "206" 48.4 /
  10.3); the dots d 12.17 / 6.42 stay.
- **Excluded items**: EX01 excluded in all three builds.

### 5. Every kind -> a prior answer
- **1a**: the 3 F.Cu fan pairs (+0.07 / +0.065 / +0.05); JLCPCB only: TK010 / TK009 (0.42 / 0.32 off V032) and TK001
  (0.36 off V006) on In2 (supposed).
- **2a**: the B pieces (514 mil^2), the bands / strips (y 527, y 628, y 252, x 625, y 438), ZB04's R7.2 - U4.3 link (the
  user's photo-width link: widened to 4 by easing the pour clearance beside it) and the pinches < 4 at U2 / (589-597, 420).
- **3a / 4a / 5a**: tips, edge slivers, crumbs, the pull-backs; the V017 / V022 teardrops dropped (as B's q4a).
- **S1a 2a (H1's ring)**: pad d >= 70.7 (JLCPCB 0.15 mm), 74.9 (PCBWay medium 8, q5a) or 78.9 (PCBWay normal 10). The
  pours already cover r 39.45 on F, In1 and B, so **a pad d 78.9 in both fab sets changes no copper** and meets both fabs'
  normal classes (proposal for the drafter; `ring_H1` left out of the fab sets).
- **8a / 9a**: nothing (holes 0.201, rings 5.0). **10a**: nothing. **12a**: nothing. **13a**: the 48 openings shrunk in the
  JLCPCB set (per type it is 0.07 for the 0402 / U3 / U4 class (2.4 -> 2.33), 0.47 at P3's land ends (2.8 -> 2.33), 0.82
  at TP1 (3.15 -> 2.33), 0.27 at TH1 / TH2's F openings (2.4 -> 2.13)). **q5a**: TH rings 9.55. **14c**: four finishes.
- **B's 5a (notes)**: the mask's edge pull-back note (section 1); the potting over X1 / C11 is the original's (not ordered).
- **New kinds**: the bond lands' width (q1).

### 6. Plated-hole inner pads
g5shf's inner Gerbers vs the design: In1 1.1 / In2 21.1 mil^2 raw, **0.0 after the 0.75 opening: no EXTRA / MISSING blob,
none at TH1 / TH2 / H1** (H1's In1 join is the plane's own fill to the hole; TH1 / TH2's In2 pads are drawn). The NPTH H2
(pad = drill 65.7, no copper layer) shows no inner copper either; the orchestrator's later `kicad_build.py` change for
unplated holes with outer lands (g5m27's finding) does not touch it (no copper layer) nor S206_full (no unplated hole),
so these builds stand.

### 7. Assembly
29 parts. **Placed 22**: P3, U2, U3, U4, X1, C1-C10, C11, C13, R2, R3, R5, R6, R7 (BOM 11 lines: P3; U2 LP5907SNX-2.8/NOPB;
U3 MX25L3233F (blank top; the sister S304_half's marking); **U4 SC-70-5 "AG" (unidentified)**; **X1 2.5 x 2.0 4-pad
oscillator (frequency unknown)**; 2u2 x 6 (C1, C3, C4, C6, C8, C10); 1n x 4 (C2, C5, C7, C9); 100n x 2 (C11 provisional,
C13); 22k x 3 (R5-R7); R2 10r 4-array; R3 100r 4-array). **Not placed 7**: H1, H2, TH1 / TH2 (the shutter by hand), U5
(the bare die), TP1 (a test land), R1 (`dnp`); MW1 never. X1 / C11 sit under the original's potting dome (an assembly
step after soldering, not a PCB item).

### 8. The faithful spec sheet's numbers
- Vias: 49 through, **hole 0.201 mm / pad 0.455 mm**, tented both sides (5 lie bare in the sensor side's gold bands: V001,
  V002, V004, V010, V038); inner pads the outer size where joined.
- Plated holes: **H1 1.496 mm / land 1.628 mm (ring 0.066 mm: the burnt land as measured, joined solid to the GND pours on
  F / In1 / B, so the copper round the hole is >= 0.25 mm wide)**; TH1 / TH2 1.064 / 1.549 (+ In2 pads). Unplated: H2 1.669
  mm, copper kept 2.31 mm across clear on every layer.
- Finest tracks **0.076 mm** (53 tracks) and 0.100 mm (TF001 / TF002); classes 0.178 / 0.229 mm.
- Finest gaps: **0.125 mm (4.93)** on the sensor side's fan (TF008 / TF009 at (240.6, 356.3)); bond lands 0.145 mm;
  component side 0.138 (5.44, V012 - TB022); inner 0.152.
- Finest pour necks: B.Cu 1.88 mil at (624.5, 59.7) (U2's GND link), ZB04's link 2.38, the strip y 252.4 2.8, the bands
  3.08 / 3.44; F 4.0 (its minimum width).
- Copper to edge **0.362 mm (14.27)** (the F pour's corner arc).
- Outline **18.550 x 16.413 mm**, four corners **r 1.994 mm** (78.5 mil); routed all round.
- Bond lands: **18, 0.088 x 0.317 mm at 0.233 mm pitch, gap 0.145 mm**; lands 13 / 15 0.771 / 0.750 mm long; wire bonded,
  no paste. TP1 (d 0.439 mm) no paste.
- Silk (component side, white): designators 0.39 mm / stroke 0.098 mm, "PCB1830" / "REV 2" 0.83 / 0.137, "206" 1.23 /
  0.26; dots d 0.309 / 0.163. No silk on the sensor side.
- Mask: land expansions **0 .. 0.080 mm** (default 0.061; P3 [0.037, 0.071]; TP1 0.080; the windows R2 / R3 / U2 on the
  component side and the die / bond area on the sensor side 0); the sensor side's die window is bare laminate (no
  copper, no mask) with 5 mask islands round vias; the pull-back note (section 1).
- Tell the fab: the bond lands are wire-bond lands; H1's land as the original (faithful set); X1 / C11 are later potted
  (no effect on the PCB); the inner layers are designed, not copied.

---

## Proposals for the G5 method (the 206 pair)

- **Agents (lean, as B / C, no reviewers)**: per board one variant drafter for **both fabs** (the two fabs share every
  copper item; only JLCPCB adds the In2 hole-clearance nudges and the 13a openings), split if a board is too big for one
  (~5 fixes per agent, the user's rule): S206_full **v9206f-t** (tracks / vias / pads / mask: 3 fan nudges, TK007
  (JLCPCB), V023 - P3.14, R2.5's opening (JLCPCB), the bond lands if q1a) and **v9206f-z** (pours: 8 pieces (one spot on three layers), ~10 strips /
  necks, the 11 necks < 4 on F / B / In1); S206_half **v9206h-t** (3 fan nudges, TK001 / TK009 / TK010 (JLCPCB), H1's pad
  d 78.9, the 48 openings by type (JLCPCB), the bond lands if q1a) and **v9206h-z** (3 pieces, the bands / strips,
  ZB04's link, the pinches at U2). Then `fab.py`, `gerbcheck.py`, the user on the six review pages (faithful + two fabs
  per board).
- **Before gerbcheck**: each sensor board needs its `decisions/fab.yaml` (origin) first: `tools/gerber.py` reads the fab
  origin from it (my inner-pad check ran through a wrapper that assumed KiCad's page origin).
- **Keep the PTH ring rules** (`jlc_pth_ring` / `pw_pth_ring`) in the final variant files: the DRC then checks every
  plated ring (B's q5a was found by hand).
- **What the user decides**: the **thickness** (q2; the five boards likely share one answer), the **bond lands' width**
  (q1); the BOM entries for S206_half's U4 / X1 (q3, an assembly point, also on S304_half). Everything else maps to the
  prior answers (sections 5).
- Orchestrator's calls (no question): H1's pad d 78.9 in both fab sets; R2.5 / S206_half's 48 openings per 13a; the
  dropped teardrops as q4a; the In1 (supposed) pieces restored by easing their supposed anti-pads (or let go: no join
  depends on them).

### New kinds: questions for the user (recommendation first)

- **q1 The die's bond lands are narrower than 4 mil** (S206_full 3.84 = 0.0975 mm, S206_half 3.46 = 0.088 mm, below
  JLCPCB's own 0.09 mm; the fan tracks that run into them become 4 wide; gaps 5.19 / 5.71):
  (a) widen every bond land to 4 mil in the fab sets, centred (gaps 5.03 / 5.17; the stitch area unchanged) [rec.] /
  (b) keep them as drawn (B kept its 0.100 mm fingers) / (c) widen only S206_half's (the one below JLCPCB's 0.09 mm).
  Crops `work/S206_full/views/g5m/q1_bond_lands.png`, `work/S206_half/views/g5m/q1_bond_lands.png` (photo | JLCPCB
  drawing, a cross on land 10).
- **q2 Board thickness** (both boards; no photo shows an edge; S206_full's 0.152 mm via holes are 10.5 : 1 at 1.6 mm, above
  PCBWay's 10 : 1 = its high class by today's reading; S206_half's 0.201 mm holes fit every thickness):
  (a) the user measures one board with calipers, the sets follow it [rec.] / (b) 1.2 mm, as main board A (every via in
  PCBWay's normal class; JLCPCB unchanged) / (c) 1.6 mm, as B / C, with S206_full's S vias drilled 0.16 mm in the PCBWay
  set (10.0 : 1 = medium; ring 4.4) / (d) 0.8 or 1.0 mm. Crop `work/S206_full/views/g5m/q2_small_vias.png`.
- **q3 S206_half's unidentified parts in the BOM** (U4 SC-70-5 marked "AG", X1 2.5 x 2.0 oscillator of unknown
  frequency): (a) list them with their package and marking as "to be supplied" and place them (the position file keeps
  them) [rec.] / (b) leave them out of the position file and the BOM (fitted by hand from the original). Crop
  `work/S206_half/views/g5m/q3_U4_X1.png` (B.Mask@Parts: U4's "AG" | the potting dome over X1, crosses on both).

## Crops

`work/S206_full/views/g5m/`:
- `q1_bond_lands.png`: U3's lands, F.Cu photo | the JLCPCB build over it (cross on U3.10).
- `q2_small_vias.png`: V002 / V005 (0.152 mm holes), B.Cu photo | drawing.
- `m1_materials.png`: F.Mask (window, bond lands, H1-H3) | B.Mask (P3 / U2 lands, the silk bar).
- `z_piece_190_323_BCu.png`: the via-field piece lost at the 4-mil minimum (B.Cu; the same on F / In1): kept grey, lost
  red, gained blue.
- `z_piece_241_164_In1.png`, `z_piece_30_478_In1.png`: the In1 (supposed) pieces.
- `z_strip_x134_BCu.png`: the cap column's GND strip x 134 (lost) and its neighbours.
- `z_pull_In1.png`: the In1 pull-backs along a widened track.
- `j_V023_P3.14_BCu.png`: V023's ring touching P3.14's end (connection width 3.43).

`work/S206_half/views/g5m/`:
- `q1_bond_lands.png`: U5's lands, F.Cu photo | the JLCPCB build (cross on U5.10).
- `m1_materials.png`: F.Mask (gold bands, die window, lands) | B.Mask (R3's window, P3, silk).
- `q3_U4_X1.png`: B.Mask@Parts, U4 (marked "AG") | the potting dome over X1.
- `z_piece_435_560_BCu.png`: the B.Cu piece lost west of P3's bottom end.
- `z_band_y527_BCu.png`, `z_band_y628_BCu.png`: the bands between parallel tracks / along the bottom edge.
- `z_pull_In1.png`: the In1 pull-backs along TJ001.
