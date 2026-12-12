# Board S304_full step 9: pour / plane variant drafter v9pzf (G5, 2026-12-03)

Opus drafter for the pours and planes of both fab sets. Part files `S304_full/decisions/variants/jlcpcb.zones.yaml` and
`pcbway.zones.yaml`: 11 rules + 3 `zones` entries each, every entry with its note (what, why, numbers before / after).
The two files are the same but for the rule prefix (`jlc_` / `pw_`) and the fab named in the notes: the survey found
the two fabs' copper findings identical on this board, and every eased value meets both fabs. The geometry entries are
written by a script (`work/sensors/g5v/v9pzf/gen.py`) from the faithful zone files, so the shapes and the numbers in
the notes agree. The global files `jlcpcb.yaml` / `pcbway.yaml` are not changed. Units mil; positions board mil
(origin the outline's top-left, y down).

## Builds (private, with the other drafters' part files present)

| build | readback | DRC (violations / unconnected) | trackcheck F.Cu / B.Cu |
|---|---|---|---|
| `v9pzff` faithful reference | 0 differences | 0 / 0 (EXF01 excluded) | 18 / 46 joined, 0 extra joins |
| `v9pzfj0` JLCPCB, no part files (= the probe) | 0 | 26 / 0 (8 connection width mine) | - |
| `v9pzfj` JLCPCB, final | 0, no PROBLEM line | **0 / 0** (EXF01 excluded) | 18 / 46 joined, 0 open, 0 extra joins, 0 loose |
| `v9pzfp` PCBWay, final | 0, no PROBLEM line | **0 / 0** (EXF01 excluded) | 18 / 46 joined, 0 open, 0 extra joins, 0 loose |

In1 / In2 have no netlist reading (supposed layers): their joins are checked by KiCad (0 unconnected). The 8 connection
width warnings of the probe are gone: KiCad's were the bottom-edge strip's two tips on three layers (3.57 / 3.84) and
C6.2 (3.26 / 3.76); the survey's located necks (683.2, 152.6) 3.85 (F / In1) and (705.3, 60.4) 3.73 (B) are widened
too. A PCBWay build between my drafts showed 24 solder-mask bridges from the mask drafter's new openings; they are gone
in the final build.

## Fill and copper, faithful vs variant (both fabs the same)

| | probe (no part files) | final |
|---|---|---|
| zone fills B.Cu | -2,149 | **+1,398** (ZB01 lost 292 / gained 1,713; ZL01-ZL03 -23; ZB02 / ZB03 -0.6) |
| zone fills F.Cu | -393 | **+1,152** (ZF01 lost 118 / gained 1,270) |
| zone fills In1 | -2,201 | **+1,080** (ZJ01 lost 198 / gained 1,278) |
| GND copper lost (fill + lands + tracks + vias + teardrops) | 4,644 | **546** (F 104, In1 198, B 244) |
| GND copper gained | 118 | 4,376 |

Where the gain is: the moved outline sides (right side F 834 / In1 856 / B 477, bottom 182 per layer, the moved corner
arcs ~170 per layer) and the pours coming closer round the eased items (B.Cu: the TH2 keyhole ~310, R5.2 / C3.2 195,
the cap pads ~310; F / In1: the rings round V030 / V038 / V009 ~70 each). zonecheck B.Cu against the photo: probe
MISSING 1,423 / EXTRA 10,320 mil^2, final (all three drafters' files) MISSING 239 / EXTRA 12,166 (most of the EXTRA is
min_track's widened tracks; the outline shift adds ~700 on the right side and ~400 along the bottom).

## What I changed (both fabs)

**Pull along the widened tracks (2a, as B's `jlc_pour_w4`).** `*_pour_w4_outer` 7.38 (pour_track_outer 8.0 - 0.62) and
`*_pour_w4_In1` 6.88 (plane_track_In1 7.5 - 0.62) for tracks narrower than 4.13 (only the widened 2.76 -> 4 ones; F's
three 3.94 run-ons are GND, the pours' own net). The pours keep their faithful edge: pull lost 2,184 -> 51 mil^2
(slivers); B.Cu's band between TB001 / TB002 (426.6, 187.4) is back but for its pointed tip (21 mil^2, a taper).

**The cap column, B.Cu ZB01 (2a, 3a).** The GND strip x 128.2-131.3 between the CAM_VCC pads 1 and the GND pads 2's
relief pockets was 3.08, the bands between C2.1 / C5.1 and C4.1 / C7.1 2.66 / 1.7 (pad rules / the traced holes), the
bands' west finger in hole 14 1.45-1.95. Rule `*_neck_capcol`: C1.1 / C2.1 / C5.1 / C4.1 / C7.1 / C6.1 7.4 -> 6.4 for
ZB01; ZB01's holes 11-13 cut back to x 127.15 and clear of the two bands, hole 14 clear of the finger (zones entry ZB01,
the other holes as decided). Measured on the fill: strip 4.05-4.08, bands 4.62 / 4.67, finger 4.40. Restored: the
probe's pieces (150.7, 280.5) 190, (111.4, 422.6) 188, (117.2, 351.0) 162, (127.9, 386.8) 104, (128.5, 458.0) 98,
(128.4, 315.8) 98, the neck (129.8, 292.0) 38 and the strip's end (129.8, 481.6) 40 mil^2. Crop `c01`.

**The passage above C1.2's pocket, B.Cu (2a).** The cap column's top piece joins the strip through a passage 2.9-3.1
between the TH2 - TP2 keyhole (ZB02 8.5, TH2.1's ring 7.4) and JB14's NW relief piece. Rule `*_neck_TH2`: ZB02 and TH2.1
-> 7.25 for ZB01; the passage 4.1 on the fill. The pour comes 1.25 closer round the whole keyhole (the photo's passage
is ~7, TH2's measured gaps 7.63-8.20). KiCad's fill keeps ~0.1 more than the rule at this arc: 7.35 left 3.95. Crop `c02`.

**R5.2 / C3.2, B.Cu (2a).** The band y 94.6-97.5 under the U2 corner's pockets was 2.87 / 2.71, the finger between the
two lands 1.78. Rules `*_neck_R52` 7.4 -> 6.2 and `*_neck_C32` 7.4 -> 6.05 for ZB01: band 4.07 / 4.06, finger 4.33.
Restored (666.6, 114.3) 275, (638.4, 94.8) 46, (692.9, 94.7) 26 mil^2. Crop `c03`.

**The right-edge pieces, B / F / In1 (3a), and the bottom-edge strip (2a).** The edge strip beside V011's relief (its
pieces reach x 706.72 on all three layers) was 2.34 wide at y ~179, so the strip and the dead-end piece below it
(705.6, 186.9) went on each layer (106 / 101 / 103 mil^2), plus the edge tapers by V011's NE piece (14 each). The strip
under V064's relief along the bottom was 3.75 (KiCad's 3.57 / 3.84). Both pinches are between a relief (the joins file,
not a variant field) and the pour's own straight side, so the side moves: zones entries ZB01 / ZF01 / ZJ01, the right
side x 709.06 -> 710.81 (edge distance 23.6 -> 21.85; both corner arcs moved with it, radii kept) and the bottom side
y 620.27 -> 620.60 (26.15 -> 25.82; within the photo's 25.65-26.9). Still one straight side each, parallel to the
outline. Measured: the right strip 4.13 on all three layers, the bottom strip 4.09-4.16. Crops `c04` (B / F / In1),
`c05`.
- **Doubtful, for the orchestrator:** the right side moves 1.75, about 1 beyond the photo's edge (the photo: 22.8 at
  y 120-170 .. 24.05 at y 450-560), and adds ~830 mil^2 of edge copper per layer (B 477: its holes reach the side) to
  bring back ~120 mil^2 per layer. The alternative is to leave the right side and accept the three pieces lost (as B's
  ZBW01 / C's ZFW01 pinched by their own outline): `DX = 0` in `gen.py` and rerun (the bottom shift and the holes stay;
  hole 6's NE corner then needs 703.5 -> 703.15 at y 61 again, as in my first draft, for its 3.76 strip). I took the move because a missing strip shows at
  1x and a 1.75 shift of the side does not.

**B.Cu V007's E pocket (hole 6).** The corridor of V007's E spoke was 3.67 between the pocket's top (57.0) and the
relief's NE piece (the probe's taper (696.7, 55.3) 21 mil^2): the pocket's top 57.0 -> 57.75, corridor 4.31. The strip
between this pocket and the top-right corner arc (3.76, KiCad-type 3.73 at (705.3, 60.4)) is 5.77 now with the arc
moved. Crop `c08`.

**F.Cu / In1 V030 / V038 (2a; In1 supposed).** The GND piece (550.6, 318.1) between the anti-pads of V027 / V030 / V032
/ V038 joins the pour only between V030 and V038 (3.29): `*_neck_V030_V038_F` 8.6 -> 8.2 and `*_neck_V030_V038_In1`
(hole clearance) 12.9 -> 12.5 for ZF01 / ZJ01 (by position): 4.09. Restored 93 mil^2 on each layer. The In1 piece is
restored, not let go: no join depends on it, but it is the plane under the same piece on F.Cu. Crop `c06` (F / In1).

**F.Cu / In1 V009 (2a).** The neck (683.2, 152.6) 3.90 between V009's anti-pad (VIN) and V011's relief: 8.6 -> 8.4 (F),
12.9 -> 12.7 (In1 hole clearance) for V009: 4.10. Crop `c07`.

**C6.2's connection width, B.Cu (documented exception, as C / B).** C6.2's S spoke (5.3) is pinched at its root to 3.23
by V059's relief circle (JB11); both neighbours are joins, so the variant fields cannot widen it. At 4 mil the root (5.7
mil^2) drops out and the spoke stays as a stub from the pour row below. C6.2 joins ZB01 by its W spoke (the strip, now
4.05), its N link to C7.2 and its E merge with V059 (15 wide): a loop. Rule `*_cw_C62` (connection_width 3.2, scoped to
the pad C6.2 only; KiCad's two findings gone). Crop `c09`.

Every eased value: pour to item >= 6.05 (>= 4), via hole to copper >= 12.5 (JLCPCB 7.87, PCBWay 7), TH2's hole edge to
the pour 16.2 (JLCPCB's plated 11.02), copper to the board edge >= 21.85 (PCBWay 9.84).

## Left as they are (4a / 5a accepted; both fabs)

GND copper lost 546 mil^2 in all. Pieces >= 4 mil^2:
- B.Cu: the TB001 / TB002 band's pointed tip by L1.4 / TP3.1 (427.0, 186.3) 21; the left-side tapers (27.2, 500.7) /
  (27.2, 489.4) 14 each, (27.3, 271.5) / (27.4, 300.2) 5 each; (216.4, 412.8) 13, (356.8, 154.6) 12, (221.3, 203.2) 7,
  (171.8, 493.9) 5, (184.6, 411.4) 4 (tips between the pour's edges and other-net items, faithful 2.5-3.4 wide); TB044's
  tip at V054's relief (672.4, 435.8) 9; the R5.2 / C3.2 finger's foot tip (657.2, 142.8) 8 and the band's west tip
  (632.0, 96.1) 5; C6.2's S spoke root (148.7, 486.5) 6 (above) and C1.2's N spoke root (149.6, 286.9) 4 (pinched by
  V026's relief JB05 the same way; KiCad does not flag it); (155.8, 496.9) 6, (588.9, 139.0) / (343.7, 193.0) 5 each,
  (571.3, 21.6) 4; the fill slivers over P3.MP's tab (706.8, 414.2) / (671.4, 417.5) 5 each (the probe's two "loose"
  bits, 20 + 15: the rest lies on the tab's own copper).
- F.Cu: the pocket between V038 / V042 / V045's anti-pads (549.8, 353.5) 15 (opening 2.96); the left-side tapers
  (27.5, 502.5) / (27.5, 487.8) 9 each.
- In1 (supposed): **let go** (no join depends on them): (206.9, 388.6) 27 between the anti-pads of V044 / V046 / V050
  (none joined on In1), (549.8, 353.5) 16 (as F.Cu), (217.6, 410.5) 13; the left-side tapers 14 each; six tips 4-5.
- ZL01-ZL03 (the via-cap links): tips 7-8 mil^2 each, still joined (1.4-2.1 mil^2 of their nets' copper; the rest
  lies under their own tracks).
- Under 4 mil^2 each: B 82, F 71, In1 87 mil^2 (slivers along edges and reliefs).
- Zoom-level: the F.Cu via spokes' tips where they meet the ring (e.g. V055's W spoke (158.8, 440.0): the fill rounds off
  0.4 short of the ring, the spoke still joined; KiCad passes).

## For the orchestrator

- No global-file change. No DRC item left for the other drafters in the final builds.
- Faithful-set point (not changed here): the drawn V059 relief (JB11) cuts C6.2's S spoke to 3.23 where the photo shows
  the spoke ~6 wide (crop `c09`, photo panel); V026's relief (JB05) does the same to C1.2's N spoke.
- The global files' `via_drill` notes (PCBWay: "medium class at 1.6 mm") predate the 1.0 mm answer; at 1.0 mm every via
  is PCBWay's normal class, and the entry changes no hole in either set ("0 via holes set"). Not mine to edit.
- Tool note: `view.py --work NAME --variant FAB` reads the shared variant folder (`work/<B>/variants/FAB`), not the
  private build, and drew no overlay here; with a private variant build pass `--work` only.
- KiCad's zone fill keeps ~0.1 mil more than the clearance rule at arcs (the TH2 passage): necks computed from rule
  values alone come out ~0.1 narrow on the fill.

## Crops and helpers

Crops `work/S304_full/views/v9pzf/` (photo | faithful `v9pzff` | JLCPCB `v9pzfj`, a cross on the spot; In1 over the
raw X-ray): `c01_capcol_BCu`, `c02_th2_passage_BCu`, `c03_r5c3_BCu`, `c04_redge_BCu` / `_FCu` / `_In1`,
`c05_bottom_strip_FCu`, `c06_v030_v038_FCu` / `_In1`, `c07_v009_neck_FCu`, `c08_hole6_BCu`, `c09_c62_spoke_BCu`.
Helpers `work/sensors/g5v/v9pzf/`: `gen.py` (writes both part files), `nk.py` (necks of each lost piece and their
neighbours), `cut.py` (copper intervals along lines), `cu.py` (net copper faithful vs variant), `crop3.py`; outputs
`cu_v9pzfj.txt` / `cu_v9pzfp.txt`, `fills_v9pzfj.txt` / `fills_v9pzfp.txt`, `trackcheck_final.txt`, build logs.
