# Board C step 6c batch 3: B.Cu pours, east part -- drafter zbe (2026-11-28)

Opus; ~514k tokens, 161 tool calls. The drafter's final report (saved by the orchestrator):

7 east B.Cu GND pieces drawn. Build (with the west and centre drafters' files): no PROBLEM lines, no zone without
fill, readback 0, DRC only the known 63 items with 0 unconnected; trackcheck B.Cu 119 groups joined (23 in the box),
no extra joins, no loose copper.

**Files**
- `C/decisions/zones/bcu_east.yaml`: 7 zones, ZBE01-ZBE07.
- `C/decisions/joins/bcu_east.yaml`: 10 entries, JBE001-JBE010.
- `C/decisions/teardrops/bcu_east.yaml`: 1 entry, TDB01 (L8.2's teardrop off).
- No rules file: no rule cuts off copper that carries a join.
- Helpers `rays.py` and `spk.py` (they only batch measure.py) and crops in `work\C\views\zbe\`.

**Zones.** All GND, min_width 2.5, thermal 8.95 / 6.8; priorities 10-14 (two pairs far apart share one: 01 / 06 = 10,
02 / 07 = 11). No two outlines touch; none overlaps the centre drafter's ZBC03 / ZBC04.
- **ZBE01, VE006's piece**: the strip between the R10 / R11 columns traced straight (the land rules would bulge it
  into the gaps between the lands); its top end the top pull-back 25.87 raw -> y 25.92 (survey 26.07 elsewhere); the
  free top edges between VE004, FID6 and H2 traced (the two clearances do not meet, so the fill would run to the edge);
  the tip under H2 cut at x 1276.6 (else a thin channel continues to C1.2 and joins eastg46).
- **ZBE02, VE010's piece**: right pull-back 18.04 raw -> x 1353.75 (survey 18.08); the rounded top tip, the small
  finger under H2 and the bottom end traced; the lower-left diagonal edge facing the VIN track traced (7.5 design gap,
  wider than the 7.1 rule). C1.2 outside the outline (it joins only through track TBF012).
- **ZBE03, the U4 area** (band, U4.7 and the area right of and below it):
  - **Survey corrected**: the right edge is a free edge at x 1349.96 (pull-back 21.9), not "30.0 at x 1341.8": that
    x 1341.8 edge is L8.2's own land edge (L8.2 is BUCK_SW; no GND pour right of it).
  - The band's left end and top traced as free edges.
  - The GND edge facing VIN traced where it is flat (8.55 gap); on the 45-degree part the photo gap is only 6.0-6.3,
    so the 7.1 rule cuts ~1 mil there.
- **ZBE04 / ZBE05, eastg44**: two zones (the region and the strip join only through track TBF007 and R24.1): ZBE04
  the region between VE014 and VE018; ZBE05 R24.1's strip plus the blob (the strip's top end, straight sides and the
  blob's right end traced).
- **ZBE06, eastg53's east part** (the band, the stem and the foot): free edges at both lobes of the foot traced; a
  small hole and a few traced points replace KiCad's rounded relief corners at L4.1.
- **ZBE07, eastg55**: bottom pull-back 18.73 raw -> y 453.23 (survey 18.81); the tip under H3 traced at x 1279.4
  (survey 1276.3); the strip's top and the corner beside J1.9 traced. The dark patch between VE032, VE033, VE035, VE036
  comes out right: the closed piece between them becomes an island and KiCad removes it.

**Joins** (all spokes measured standard): VE006 N / E, VE010 N / E, VE014 S, VE018 N; VE033 E, VE036 S / E; R24.1 E
only, L4.1 E only (pad relief); U4.7 and U4.6 solid. No entry needed: VE012, VE013, VE019, VE020 (solid by default);
VE029 (joined only by track TBF035, no pour round it: outside the outline).

**L8.2's teardrop**: the photo shows no flare (8.8 wide at 0.5-8 mil from the land); the drawn flare sat over the gap
and pushed the pour back: `false`, which cleared both differences there.

**Known differences (the rule kept, the user's choice)**

| Spot | Photo gap | Rule | Missing copper |
|---|---|---|---|
| C1.1 above the VE012 / VE013 band (largest) | 4.1-4.9 | 7.3 | 23 mil^2 |
| L1.2 beside VE006's strip | 6.1 | 7.3 | 44 mil^2 |
| L8.2 below the U4 area | 6.1-6.3 | 7.3 | 21 mil^2 |
| BUCK_SW diagonal | 5.95 | 7.1 | 16 mil^2 |
| VIN diagonal | 6.0-6.3 | 7.1 | 9 mil^2 |
| VE004 clearance | 6.6 | 7.5 | 9 mil^2 |

Smaller: U6.7 / U6.8 at 6.2, TP7.1 ~0.6 tighter than the rule, rounded land corners, relief petal shapes, two sharp
corners where two clearances meet (~7 and 12 mil^2).

**zonecheck** (box 1095 20 1372 472): MISSING 181 / EXTRA 293 mil^2, almost all from the list above; the largest
EXTRA blob (107 mil^2 at (1281, 256)) is U4.7's square land corner over the photo's chamfer (the step-8 footprint
question, not the pour).

**What a reviewer should look at first**: the C1.1 gap (its own rule?); the corrected eastg47 right edge (x 1349.96);
the traced tips at H2 (x 1276.6) and H3 (x 1279.4); L8.2's teardrop off.
