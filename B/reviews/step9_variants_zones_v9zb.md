# Board B step 9: pour / plane variant drafter v9zb (2026-12-01)

Opus; ~436k tokens, 133 tool calls. The drafter's final report (saved by the orchestrator). Files
`B/decisions/variants/jlcpcb.zones.yaml` (39 rules + 2 `zones` entries) and `pcbway.zones.yaml` (38 rules + the same 2
`zones` entries), each with a note; the same except JLCPCB's 7a plated-hole rules and PCBWay's two plane easings at H4 /
H5. Every eased value stays >= 5.0 from other-net copper and >= each fab's drilled-hole-to-inner-copper minimum.

## Builds (`v9zbj` / `v9zbp`, with the other drafters' part files)

Readback 0, no PROBLEM, **DRC 0 violations, 0 unconnected**; excluded markers JLCPCB 6 / PCBWay 5 (JLCPCB's extra: In4's
third island, not rejoinable there). trackcheck on every layer of both = the faithful build: F.Cu 42, In1 1, In2 11, In3
13, In4 3, B.Cu 106 joined, 0 extra joins; In4 2 loose islands (the excluded ones), 3 on JLCPCB.

| fill vs faithful (mil^2) | JLCPCB | PCBWay |
|---|---|---|
| F.Cu | +2,136 | +2,136 |
| In1 | -3,562 | +259 |
| In4 | -3,821 | -459 |
| B.Cu | -289 | -289 |
| total | -5,536 | +1,647 |

(the probe: -8,298 on both). JLCPCB's loss is mostly the 7a cut-outs (~6,780 mil^2 in 16 pieces); the gains are pours
moving closer along the eased nets.

## Restored at 4 mil (2a / 3a)

- F.Cu: all 9 cut-off pieces and both fingers ((1246.5, 389.8), (62, 160)); the vanished necks N2, the g17 SE strip,
  VW014 (88.8, 194), TFC016's sliver (645, 132); three rules keep the faithful pour edge along the tracks `min_track`
  widens.
- B.Cu: the band under L3 at y 263.4 (its neck was against TBE007 USB0_ID, not L3.4), the strip at x 951, (690, 407),
  the x 1174 strip (outline 0.6 out, R24.2 eased); the 0402-row band in ZBE04 now 4.32 wide (VDD lands / vias eased).
- In1: VW011's south piece (slot K1's east edge 311.6 -> 309.5, the slot 18.8 wide; crop `c05`).
- PCBWay only: In1's left end (H4 eased to 8.7) and In4's third island (H5 eased to 9.3): EXB03 covers just the
  original two islands again.

## Connection width (14 -> 0)

- In1's four loops at VE012 / VE013: a documented rule, min 3.45.
- ZFE01 3.83 at (923.8, 402.7): a dead-end lobe, widened. ZFE03 3.81: located at the strips beside VE020's relief (x
  1256-1260), widened.
- ZFW01 3.33 at (119.4, 223.1) beside U3's die mark: a loop, widened (VW015 eased to 6.8) instead of a rule (a rule
  would keep a neck below both fabs' minimum track): a departure from the brief, in the fabs' favour.
- **ZBE04's 7 findings** (0.87-3.32): not the 0402-row band (widened to 4.32, the 7 values unchanged: the probe's
  attribution was wrong) but the joints of VE029's separate spoke piece with its teardrops ((1018.4, 322.4), (1015.4,
  322.3), (1018.5, 357.1)) and L4.1's piece ((1144.8, 339.5)): shapes from the joins file's relief pieces; each piece is
  also joined by its via / land and track. Covered by a rule turning the width check off for ZBE04 only (min 0, as the
  faithful set's min_connection 0): KiCad's narrow-spot test depends on its limit (at 0.85 it found a 0.41 corner
  instead), and a connection-width rule can be scoped only by zone, not by position. **The orchestrator: accepted as
  documented** (not only-joints; the alternative, changing VE029's relief in the joins file, would change the faithful
  set). Crop `c04`.

## Not restored (accepted)

- B.Cu ZBW01 at (285, 176), 81 mil^2, both fabs: the neck lies between H13's drilled-hole clearance (8.0 at most leaves
  3.53) and VW009's relief ring (set by the joins file). Crop `c03`.
- JLCPCB only: In1's left end (295 mil^2) and In4's island (164 mil^2, stays isolated under EXB03): the 0.3 mm
  plated-hole rule closes both necks. Crops `c01`, `c02`.
- "Beside C14.1" (37.5 mil^2) lies entirely under the GND track TBA034: no copper lost.
- The two q4 horns (57 + 34 mil^2): dropped, as the user chose (q4a).
- Tapers and crumbs: F.Cu 54 pieces / 541 mil^2, B.Cu 24 / 352 (incl. the items above), PCBWay In1 13 / 167, In4 33 / 346.

## Doubtful (accepted by the orchestrator as C's 2a / D's "pours grow along eased nets")

- N2: VE017's clearance in ZFE01 8.4 -> 5.0 (the pour 3.4 closer round that via). Crop `c06`.
- Pours closer along eased nets, e.g. CAM_FRAME / CAM_MCLK 5.55 in ZFC05, BUCK_MODE 5.2 and CAM_MCLK 5.3 in ZFW04.

Crops `work/B/views/v9zb/` (photo | faithful | variant, a cross on the spot): `c01_in1_leftend_jlc`, `c02_in4_island_jlc`,
`c03_zbw01_281_both`, `c04_zbe04_ve029_spoke`, `c05_in1_slotK1`, `c06_N2_ve017`, `c07_zbe03_strip`,
`c08_in1_leftend_pcbway`.
