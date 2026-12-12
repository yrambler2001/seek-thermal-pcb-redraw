# S206_full step 9: pour / plane variant drafter v9sfz (2026-12-03)

Opus variant drafter for the pours and planes of S206_full, both fabs. Files (new, mine):
`S206_full/decisions/variants/jlcpcb.zones.yaml` and `pcbway.zones.yaml`: 22 `add_rules` + 1 `zones` entry each, the
same entries in both (ids `jlc_*` / `pw_*`): the two fabs share every pour item (the same 4-mil zone minimum, the same
pour rules; JLCPCB's larger hole clearances are met by every eased value). Each entry has a note (what, why, the
numbers before / after). The files are written by `work/sensors/g5v/v9sfz/mk.py` from `entries.py` and `zb01.py` (the
ZB01 outline / holes); helpers and their outputs in `work/sensors/g5v/v9sfz/`. The tracks / mask drafter v9sft built
at the same time with its part files; my final builds include them. No global file changed by me.

Units mil, board frame (top-left origin, y down). "Probe" = the survey's variant builds g5sfj / g5sfp (= my first
builds with no part file of mine: identical numbers).

## Builds and checks (final: `--work v9sfzj` / `v9sfzp`, `--no-photos --drc`, v9sft's part files present)

| | JLCPCB v9sfzj | PCBWay v9sfzp |
|---|---|---|
| readback | 0 differences, no PROBLEM line | the same |
| DRC | **0 violations, 0 unconnected**, EXF01-04 excluded (probe 23 / 21) | **0 / 0**, EXF01-04 excluded |
| trackcheck F.Cu | 12 joined, **1 open: V002 cut from the F pour** (open item 1), 1 extra join (F1 / F5: the faithful build's own) | the same |
| trackcheck B.Cu | 23 joined, 0 open, 0 extra (= faithful) | the same |
| pads / vias joined to their pour (joincheck.py, every layer) | as the faithful except V002 on F.Cu | the same |
| zone fills | identical in both builds (zones.py outputs equal) | |

Teardrops 121 (faithful 119): the new one is on B at (574.5, 326.2), from v9sft's TB028 path (V023 - P3.14), not mine.

## Fill against the faithful build (mil^2)

| layer | probe lost | final lost | final gained |
|---|---|---|---|
| F.Cu | 491.5 | 268.5 | 277.0 |
| In1.Cu | 2,280.4 | 226.3 | 399.7 |
| B.Cu | 1,246.4 | 272.2 | 1,084.0 |
| total | 4,018.3 | 767.0 | 1,760.7 |

What is still lost, by kind (zones.py): F: edge slivers 142, tapers 43, crumbs 76, **the V002 spoke joint 6.4 (open
item 1)**; In1: edge slivers 72, tapers 43, crumbs 111; B: edge slivers 102, tapers 36, crumbs 112, the relief lens at
(561, 410) 24 (left, below), J1.1's W spoke 7.7 (left, below). No pull-back along a widened track is left (PULL 0 on
every layer). The gain is the copper grown where a neighbour was eased (list under "Grown copper").

zonecheck against the photos, B.Cu: faithful MISSING 378 / EXTRA 2,293, probe 1,007 / 4,068, final 449 / 5,357 (the
EXTRA is the widened tracks (the probe's) plus the strips / necks now 4.3 wide where the photo's are 1.5-2.5 and the
grown copper round the eased lands / vias). F.Cu: MISSING 6,140 / 6,383 / 6,078 (F's EXTRA is not meaningful: the
masked face).

## What I changed (both fabs)

**Pull-back along the widened tracks** (as B's `jlc_pour_w4`): the pour keeps its faithful edge where `min_track` widens
a track (2.76 -> 4, +0.62 per side): `pour_w4_F` 9.3 -> 8.68 (F tracks < 0.105 mm), `pour_w4_F_TF001` 9.07 (TF001
3.54 -> 4, +0.23), `pour_w4_gnd_F` physical clearance 8.68 (the GND fan traces TF002 / TF004, pour_gndtrack_F's
condition), `pour_w4_B` 8.5 -> 7.88, `plane_w4_In1` 5.0 -> 4.38 (TJ001-TJ004). In1's lost fill fell 2,280 -> 619 with
this rule alone: its pull-backs and strips along TJ001-TJ004 (1,332 mil^2) and the **In1 piece at (240.7, 163.6)**
(304 mil^2, it hung on the pulled-back strip beside TJ001) came back; B's strips beside TB015 / TB018-TB020 / TB027 too.

**The 8 cut-off pieces: 7 restored, 1 left**

| piece | neck(s), pinching neighbour | change | neck after |
|---|---|---|---|
| via field (190.5, 322.5) on F / B (186 each) | V020's relief to V021's pad 11.00 - 9.45 = 1.55; V028's relief to V024's 12.07 - 9.45 = 2.62 | V021 9.45 -> 6.7, V024 -> 7.75 (ZF01 / ZB01) | 4.25 / 4.28 |
| the same on In1 (179) | the same, from the holes (plane_via_hole 14) | V021 14 -> 11.25, V024 -> 12.3 | 4.25 / 4.28 |
| In1 (240.7, 163.6) 304 | the pull-back beside TJ001 | plane_w4_In1 | restored |
| In1 (30.4, 478.0) 170 | V050's relief to V046's hole 20.02 - 3 - 14 = 3.02 | V046's anti-pad 14 -> 12.7 | 4.29 |
| B (24.9, 448.4) 31 | ZB01's margin left of V046's U, 1.65 at y 458.9 (photo 1.52 raw) | U's left side moved in (r 13.6, zones entry) + V046 8.6 -> 6.1 (ZB01); now held by ZB02's V046 circle + pour_zone_B 6 | 4.13 |
| B (625.7, 139.7) 31 (+ F / In1 necks there) | V007 / V008 pads 37.66 apart - 2 x 17.0 = 3.66 | both 9.45 -> 9.1 (outer), anti-pads 14 -> 13.65 (In1) | 4.26 |
| B (561.0, 410.8) 13 (lens 24) | three same-net relief keep-outs (JB17 V042's ring, JB25 P3.MP, JB27 P3.24), 4.01 wide | none possible in a variant (joins) | **left** (crop c14) |

The In1 pieces are supposed copper: all three restored by easing their supposed anti-pads (or, for (240.7, 163.6), the
pull-back rule); none was let go (no join depends on them either).

**Strips and necks (2a)**

- **Cap column's GND strip x ~134** (probe: 7 parts, 324 mil^2 lost; faithful 1.99, photo 1.6-3.9 raw with a straight
  right edge x ~135.2): the left side is held by hole 5's edge x 133.25 and the C*.1 lands' clearance (133.4-133.8), so
  the pockets right of it (ZB01 holes 6, 8, 10, 12, 14, 15, 16) keep 4.3 from that boundary: legs x 135.24 -> 137.55
  (the legs stay 4.2 wide); strip 4.23-4.30 (c01). Widening it left, the photo's side, would need the six C*.1 lands'
  clearance cut ~2.9 all round (more copper elsewhere than the strip gains): not done.
- **x ~97 beside C1.1** (23 mil^2): V019's relief to C1.1 10.45 - 8.1 = 2.35 (photo 1.7-1.9 raw): C1.1 8.1 -> 6.15
  (ZB01) -> 4.28 (c07).
- **y 382.4 under R5.1** (51 mil^2): R5.1's pocket relief to R5.2 10.27 - 8.1 = 2.17: R5.2 8.1 -> 5.95 (ZB01) -> 4.30
  (c06).
- **(665.3, 87.0)** (16): hole 4 to V006's relief 1.67 (photo 1.81 raw): hole 4 kept 4.3 from the relief (its right
  edge 664.4 -> 661.8-663.1 at y 83-91) -> 4.27 (c09).
- **(614.8, 85.7)** (6): hole 1's tip to hole 0, 1.9: hole 1 kept 4.3 from hole 0 (10.8 mil^2 off its tip) -> 4.28;
  **(612.6, 96.2)** 3.96: hole 0's bottom tip kept 4.3 from U2.3's clearance -> 4.24 (c10).
- **(52.6, 440.6)** (8.5, three contacts): ZB01's traced bend to R2.8's corner 12.02 - 9.1 = 2.92: R2.8 9.1 -> 7.7
  (ZB01) -> 4.30 (c08).
- **(38.2, 477.0)** (F / B 3.70, KiCad 3.81): V050's relief to V046's disc (F, 8.6 -> 8.0: 4.44) and to the U's bottom
  (B: its two bottom points raised 0.3: 4.31).
- **(626.0, 134.8)** F / **(624.3, 133.3)** In1: the V007 / V008 neck (above).
- **(194.6, 302.0) / (194.5, 303.0)** and **(193.8, 349.3)** (F / B / In1): the via-field necks (V021 above; V030 9.45 ->
  9.05, anti-pad 14 -> 13.6: 3.88 -> 4.28).

Every restored neck measures 4.13-4.44 in the final fill (necks.py). Every eased value stays >= 4 from other-net copper
(the smallest: the In1 pull-back rule 4.38; the neck easings >= 5.95) and >= 11.25 from an other-net via hole (JLCPCB
7.87, PCBWay 7).

**The 12 connection-width warnings**: V023 - P3.14 (track / pad, 3.43) is v9sft's (fixed by its TB028 path). Of the 11
zone ones: F / B 3.81 widened ((38.2, 477.0), above); the other 9 are covered by documented loop rules
(`necks_F` / `necks_B` / `necks_In1`, connection_width 3.7 on ZF01 / ZB01 / In1 GND): the web between V017's and V019's
reliefs at (58.5, 294.8) (KiCad 3.76 / 3.72 on each of F, B, In1) and on In1 the spoke joints of V002 (3.79) and V005
(3.83 x 2), pinched by each other's (and V004's) reliefs. All are same-net relief keep-outs from the joins files (not a
variant field; the web is 3.70 in the faithful fill too, the In1 spoke joints come out 3.62-3.79 after KiCad's 4-mil
min-width pass) and loops (cut there, no piece parts: loop.py). Without the rules
KiCad reports exactly these 9 (nothing else below 4 in any zone).

## Grown copper (the eased neighbours; "pours grow along eased items", accepted on B)

B: the x-134 strip 334 mil^2 (pockets), C1.1 218 (its left side and top), R5.2 215 (all round: ~150 more than the
photo's, crop c06), the via field 151, R2.8 60 (the strip beside R2.8, photo width 4.8, 1.4 wider at R2.8's row), V046's
margin 50, holes 4 / 1 21 / 11, V007 / V008 16; F: the via field 151 (V021's clearance 2.75 smaller all round: the photo
reads ~9 there, so this is a 2a departure, crop c02), V007 / V008 74, V046 52; In1: the via field 209, V046 117,
V007 / V008 69. Doubtful but kept as 2a (C / B precedent): R5.2 (5.95) and V021 (6.7).

## Left as they are (4a / 5a) and why

- Edge slivers along the pull-back line (F 142, In1 72, B 102 mil^2): the original's 1.5-2.5-mil margins between the
  pours' edge and a via's clearance / relief (V046, V026, V050, the right side x ~703, the bottom corners). The F / In1
  margin left of V046 (24 / 8 mil^2) is one of them: widening it would cut V046's F clearance 8.6 -> 5.95.
- Tapers and crumbs (F 119, In1 154, B 148 mil^2), e.g. the spike between V023 / V029 at (550.4, 336.1) 29 mil^2.
- **The relief lens at (561, 410)** (B, 24 mil^2): only same-net relief keep-outs bound it.
- **J1.1's W spoke** (B (487.8, 426.9), 7.7 mil^2): joins JB28 draws it 3.8 wide (the photo's 3.79); the fill drops it
  at 4 mil; J1.1 stays joined by its S spoke (4.33). Crop c15.

## Open items for the orchestrator

1. **V002 loses its only F.Cu join** (trackcheck F.Cu: F1 open [V002]; the survey's F "neck (648.9, 36.9) 6.4"): its F
   relief JF17 has one spoke (E), and V005's relief ring JF19 overlaps that spoke so the faithful fill joins V002 to
   the pour through a 1.6-mil joint, which the 4-mil zone minimum removes. The photo reads ~7 mil of copper there
   (measure.py on F.Cu along x 649: y 34.1-41.3), so the faithful under-draws it. No variant field reaches the relief
   keep-outs. Options: (a) S206_full `board.yaml` `relief_spokes_cross: true` (board B's 6c option: every join's spokes
   kept free of the neighbours' relief keep-outs; a faithful change, also at V002 / V005 / V004 on In1 and the other
   overlapping reliefs: rebuild and zonecheck the faithful set), or (b) a `joins` field in `tools/variants.py` (a tool
   feature) so the fab sets can keep JF17's E spoke clear of JF19. V002 stays GND through B.Cu / In1 meanwhile (DRC 0
   unconnected). Crop c12.
2. The same `joins` field would also let the fab sets draw J1.1's W spoke at 4.0 and ease JB17 for the lens at (561, 410)
   (optional; both accepted above).

## Global files

No change by me. (The `via_drill` notes for 1.0 mm were updated by v9sft.)

## Crops (`work/S206_full/views/v9sfz/`: the photo with the JLCPCB build over it | fill faithful -> JLCPCB: kept grey, lost red, gained blue; a cross on the spot)

- `c01_strip_x134_BCu.png` the cap column's strip; `c02_viafield_FCu.png`, `c03_viafield_In1.png` the via-field piece;
  `c04_v046_margin_BCu.png` the B piece / margin left of V046; `c05_v007_v008_BCu.png` the finger between V007 / V008;
  `c06_strip_y382_BCu.png` the band under R5.1 and the pour round R5.2; `c07_strip_x97_BCu.png`; `c08_r2_8_BCu.png`;
  `c09_hole4_BCu.png`; `c10_hole1_hole0_BCu.png`; `c11_in1_piece_30_478.png`.
- Left / open: `c12_v002_spoke_FCu.png` (open item 1), `c13_web_58_295_FCu.png` (documented rule),
  `c14_lens_561_410_BCu.png`, `c15_j1_1_spoke_BCu.png`, `c16_v002_v005_In1.png` (documented rule).
