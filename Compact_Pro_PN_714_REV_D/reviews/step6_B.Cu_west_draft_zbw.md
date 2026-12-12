# Board C step 6c batch 3: B.Cu pours, west part -- drafter zbw (2026-11-28)

Opus; ~513k tokens, 136 tool calls. The drafter's final report (saved by the orchestrator):

The west pours are drafted and every check is clean: trackcheck has no open group, no extra join and nothing loose.
One area could not be drawn under the one-rule policy: the C11 / R9 inner region (~530 mil^2) vanishes (known
difference 1).

**Files**
- `C/decisions/zones/bcu_west.yaml`: 2 zones.
- `C/decisions/joins/bcu_west.yaml`: 14 joins (JBW001-JBW014).
- No rules file: the local-rule condition never held.
- Helpers, crops and zonecheck pictures in `work\C\views\zbw\`; `gen.py` there builds the zones file from
  `outline.yaml`, `notes.yaml` and `header.txt`.

**Zones**
- **ZBW01 (GND, priority 0)** covers the west pour, the bottom strip and the bottom pour eastg29 as one zone. On the
  photo they are one copper piece, joined only through N4. The C3 / C15 / VW025 piece sits inside it and is separated
  by the rules plus a traced band slot.
- **ZBW02 (GND, priority 1)** is VCW001's strip (x 538-676). It runs between TH1's centre and VCW002's centre, so it
  touches neither ZBW01 nor the centre drafter's pour.
- min_width 2.5 on both. N4 under R1.1 fills at 2.98 design; the photo has 2.6-3.2.

**Edges** (measured vs the survey's raw values; drawn line = raw + 0.05 pull-back)

| Edge | Survey | Drafter | Drawn |
|---|---|---|---|
| Top | 26.07 | 25.95 (9 spots) | y 26.00 |
| Left | 17.6 | 17.67 (6 spots) | x 17.72 |
| Bottom bow | 19.91 -> 18.65 | 19.93 -> 18.62 (21 spots) | tilted pieces, 19.95 at x 114 -> 18.66 at x 800 |

- Top-left arc: own fit R 136.23 about (154.45, 161.33), rms 0.33 (survey R 138.1).
- Bottom-left arc: R 88.74 about (109.17, 362.31), rms 0.15 (survey R 86.8); a short straight piece joins it to the
  bottom line; it ends inside H5's 9.0 ring.

**Traced free edges and holes** (each with its measured points in the zone notes)
- Free edges: the south part's NE corner along N5; the bar at x ~392; W of VCW033's S neck; the finger tips at x
  626.4 and 737.4; VCE030 up to CLK0's corner; the K-row teeth (they keep VCE026 out); the east end at x 928; ZBW02's
  two finger tips.
- Holes: the slots beside the GND bands TBA031, TBA033 / TBA035 (including the loop's whole dark interior) and TBA037,
  buffered 11.5 from the band axes (measured 11.3-11.7); the gaps between the paired lands C5 / C17, C16 / C4 and C3 /
  C15; 15 relief corners squared to the photo's corner radius of ~2.4; small pockets below C16.1, at C2.1 S and at the
  R5 lobe.

**Joins**
- Spoke joins at the standard values: VW014 N / S / W; VCE031 N / E / S; VCE034 S / W; VCW001 E / W; C2.1 N / S;
  C16.1 and C4.1 S only; C26.1 S / E; C24.1 E only; C19.2 W only (the photo shows a W spoke, not "top").
- Non-standard gaps: C3.2 and C15.2 N only, gap 7.65 (the photo strip 7.4-7.8 raw from the land; 8.95 made it 3.7
  wide instead of 5.1-5.6); R1.1 S / E, gap 8.6 (N4's top reads 8.4-8.9 and the bar edge 8.97; at 8.95 N4 would be
  2.57, right at min_width); VCW035 a closed ring, gap 10.0 (it joins only through its land link).
- No entry needed: C5.1 and C17.1 match KiCad's own 4-spoke relief (their extra spokes sit inside the bands); VW009
  and VCW033 join solid; VW025 tracks only (the fill never reaches it).

**Known differences (rule kept)**
1. **The C11 / R9 inner region (x 404-477, y 62-100, ~530 mil^2) is missing.** Its only link is the strip between
   C11.2 and R9.2: 4.0 wide on the photo (5.5 and 7.0 from the lands) but 2.4 under the 7.3 rule, below min_width, so
   the whole region becomes an island and is removed. It joins no pad or via, so no local rule applies. Needs a
   decision: accept the missing region, or a C11.2-only exception (that breaks the one-rule policy, since this copper
   carries no join).
2. L5BAR ~1 narrower and shifted, as expected.
3. The band y 196-209 and the band y 52-62 come out 1.5 thinner (photo land gaps 5.6-5.8).
4. The bar at x 392 comes out 1-1.5 narrower (R4 / R1.2 photo gaps 6.8-6.9).
5. Small leftovers of 15-25 mil^2 each: the via rings VW002 and VW005 merge on the photo; land-corner spots at (269,
   332), R2.5 NE and C11.2 BL; the TBA030 strip, 1.4 thick.

**Checks** (last build, all decision files including zbc's and zbe's)
- Readback 0 differences; no PROBLEM line and no "has no fill" note.
- DRC 63, all the known ones (55 clearance, H5 edge, 2 annular + 2 via_diameter, 2 isolated, VCW023 dangling), 0
  unconnected.
- trackcheck B.Cu: 119 groups joined, 0 open, 0 extra joins, 0 loose.
- zonecheck west box (0 0 740 472): MISSING 896 mil^2 (532 of it item 1), EXTRA 782 mil^2 in 81 blobs (the largest,
  83 mil^2, is H5's own land against the chipped photo, not the fill); box 725 330 935 472: MISSING 20, EXTRA 103.

**What a reviewer should look at first**: (1) the C11 / R9 inner region; (2) N4 under R1.1, with its squared corners
and gap 8.6; (3) the loop hole's edges next to VW009's N neck and the L-strip tip; (4) the C3 / C15 piece: the TBA037
slot, the finger tip and gap 7.65; (5) VCW035's ring at its SW tip near (680, 406).
