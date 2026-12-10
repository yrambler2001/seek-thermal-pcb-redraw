# Board B step 6c: F.Cu west pours, drafter zfw (2026-12-01)

Opus; ~383k tokens, 114 tool calls. The drafter's final report, saved by the orchestrator. Private build `zfw`: no
PROBLEM line, no unfilled zone; trackcheck F.Cu 42 groups joined, 0 open / extra / loose; DRC the known 111 clearance
items, nothing else involves its zones. Crops `work\B\views\zfw\`.

**Files:** `B/decisions/zones/fcu_west.yaml` ZFW01-ZFW04, `B/decisions/joins/fcu_west.yaml` JFW001-JFW019; no local rule.

**Sides / corners** (decided vs raw): top 23.3: g01 23.27, g02 23.33 (one short spot 23.87), g03 no clean spot (reliefs,
C25.1's land, the VDD band); left 30.3: 30.40 (between H7 / H8 the copper never reaches the side: VW017's relief does);
bottom 440.29: 440.01 / 439.48 / 439.50; TL arc R 132.0 about (162.3, 155.3) as decided; BL no arc as decided (the piece
SW of H9 is cut off by H5's / H9's touching clearances and removed as an island). **Against the decision**: between H9
and H10 the photo's copper ends ~5 above the bottom line (y ~435.5): a BL arc R ~101 (In1's) would fit (pocket table).

**Zones** (all GND, `connect: solid`)
- **ZFW01 g01** (priority 0, `min_width` 1.0): E side the CH1 free edge x 374.5 (one line fits the channel 374.58 and the
  lower piece's edge 374.16, top side to bottom side); the channel ends at the CAM_CTRL track, then the outline follows
  U3's land centres (the fingers' 8.4 rule gives the straight die edge 288.4); the lower piece bounded by TFW019, VW025,
  VW024, CAM_MCLK. **U3's four L marks as holes, one symmetric shape**: arms 19.69 long, 8.66 thick (0.5 x 0.22 mm), on a
  rectangle x 120.75 / 285.5, y 202.1 / 393.05 (each measured corner within 0.4). `min_width` 2.0 -> 1.0 keeps the rule
  neck H6-H4 (1.18, photo ~1.9).
- **ZFW02 g02** (1, 2.0): W side the CH1 free edge x 406.8 down to VW012, then a 45-deg line to the CAM_CTRL track (the
  channel continues on the track's W side); the rest on centrelines (CAM_FRAME, VCE020, VCE017, MOSI, U5.5, VCE009, U5.6,
  the SCK loop, VCW008, VCW004, VCW001).
- **ZFW03 g03** (2, 2.0): the VCW001-VCW004 line shared with g02; VDDA track, VCW007, VCW006, SCK y 66.8, VCW005; TFC025
  inside, joined.
- **ZFW04 N4** (3, 1.0): the rules leave the sliver 1.16 over R1.2 (photo ~2.1), 2.26 over R1.1's pocket (2.25), the
  finger 2.9 (3.9); W tip x 446.7 a free edge (letting the zone reach VW033 would fill ~1000 mil^2 of laminate).

**Joins:** standard via reliefs on 14 vias (spokes 5.45-6.56 raw: 5.91); L vias VW001 / VW003 / VW032 gap 10.4 too
(VW032 reads ~9.9). Pockets without spokes (gap 10.4) on U3.1 / U3.13 / U3.15 (their tracks join; the die edge beside
them 286.1-287.4 = a 10.4 pocket). Solid: VW007, VW009, VW028-VW031. Exceptions: VW011 no W spoke; VW003 NE / SE / SW;
**R1.1 N + E spokes** (E not in the survey: cut 6.15-6.9 raw), **top gap 7.3 not 10.4** (with 10.4 the sliver / finger /
blob lose their join to R1.1 and are removed); VCW002 E / C25.1 W read 7.8 raw where the two reliefs meet: standard kept.
**C25.1 is not solid** (two pockets below it with a spoke between): a standard pocket with W / S / E spokes.

**Pockets without a cause** (crops `work\B\views\zfw\`)

| place | box | area | filling | crops |
|---|---|---|---|---|
| wedge W of VW018 | x 398-408, y 272-284 | ~45-52 mil^2 | filled; nothing new (g02 copper by a ~3.7 neck) | pk_wedge_photo / _build |
| bottom between H9 / H10 | x 88-102, y 434-440 | 64 mil^2 | photo ends y ~435.5; a BL arc R ~101 would fit | pk_h9h10_photo / _build |
| blotch in g02 | (515, 207), ~10 x 9 | 61 mil^2 | ragged defect / stain; copper kept | pk_515_photo / _build |

**Known places (rule vs photo):** TH1's clearance (~150 mil^2 photo copper missing round it, W4); g03 under the VDD band
(~1 lower, W3); N4 thinner (W6); U3.18's corner ~11 mil^2 EXTRA (W8); C25.1's pockets ~1 further at their top corners and
bottom (~36 mil^2); the g02 / g03 top corner near VCW001 ~16 mil^2 EXTRA.

**zonecheck:** west box (0-400) MISSING 180 / EXTRA 171 mil^2 (most MISSING: the bright bore walls inside the H6 / H9-H11
clearance circles); g02 / g03 box (400-810 x 0-320) MISSING 300 / EXTRA 2600 (~2300 = zfc's U5 interior, the TH1 blobs most
of the MISSING); N4 box 0 / 0.

**Look first:** C25.1's relief (`c251.png`), the bottom edge H9-H10 (arc or not), the wedge W of VW018, R1.1's top gap 7.3
and E spoke (`n4_build.png`), the VW012 -> 45-deg line at the foot of the channel.
