# Board B step 6c: F.Cu centre pieces, drafter zfc (2026-12-01)

Opus; ~374k tokens, 99 tool calls. The drafter's final report, saved by the orchestrator. Build `zfc`: no PROBLEM line,
no zone without fill, readback clean; no DRC item involves its zones (the 111 known clearances; two isolated-copper
warnings from In4's ZP401); trackcheck F.Cu 42 joined, 0 open / extra / loose; zonecheck x 470-1060, y 20-445 MISSING 1490
/ EXTRA ~2700 mil^2 (its blobs below; the rest zfw's / zfe's). Crops `work\B\views\zfc\`.

**Files:** `B/decisions/zones/fcu_centre.yaml` ZFC01-ZFC08, `B/decisions/joins/fcu_centre.yaml` JFC001-JFC011; no local rule.

| zone | piece | net | priority | min_width |
|---|---|---|---|---|
| ZFC01 | g11 (C22.1's region, the finger channel, the end strip) | GND | 10 | 2.0 |
| ZFC03 | g06's N8 strip | GND | 11 | 2.0 |
| ZFC04 | VCW024's island (strip, N5 channel, block) | GND | 12 | 1.2 |
| ZFC05 | VCW027's island (pour, N6 sliver, extension) | GND | 13 | 1.3 |
| ZFC06 | VCW029's band | GND | 14 | 2.0 |
| ZFC07 | VCE015's island | GND | 15 | 2.0 |
| ZFC08 | VE029's wedge | GND | 16 | 2.0 |
| ZFC02 | g10 | +2V8 | 17 | 2.0 |

All outlines through other-net track centrelines, via centres or land centres (no traced edges). Only ZFC03 touches a
side (the top: decided 23.3, the strip tip reads 24.4-24.7 raw at two spots: ~6 mil^2 EXTRA). g11 / VCW024 (both GND,
apart on the photo): their shared boundary (633.07, 237.1) -> (629.5, 273.18) lies inside VCW024's relief and the two
tracks' clearances. N5 / N6 drawn, still joined.

**Joins:** standard pockets / reliefs (gap 10.4, spoke 5.91; spokes measured 5.55-6.02) on R26.1, L7.1, C13.1 (E), VCW024
(E), VCW027 (N, W), VCW029 (E), VCE015 (S), VE029 (W), C22.1 (W). **VCW009 a closed ring** (gap 10.4; photo r 17.9),
joined only by TFC014 (4.3 wide, not a spoke). **C22.2 spoke S, its pocket's S side 5.6 not 10.4** (photo 5.67; with 10.4
the fill stopped 0.7 short of TFC013 -> dangling track, ~30 mil^2 missing). Solid: VCW022, U5.8. C22.1's pocket + VCW009's
ring + the SCK clearance reproduce g11's tip, hook and both bays.

**Pockets without a cause** (filled; none joins copper the photo keeps apart; crops `work\B\views\zfc\`)

| name | where | mil^2 | crops |
|---|---|---|---|
| **g10 extension** | x 627-690, y 168-228: W of U5.8, between U5.8 / U5.7, below VCW018 / 19, + (716, 177) through a 9.3 gap | **~2090** | pk_g10_photo / _build |
| PK-G10 void | SE of VCW022 (640-646, 199-209) | 43 | the same |
| W of VCW022's ring | x 627.5-634, y 185-189 (from C22.2's 5.6 side) | ~20 | the same |
| g11 channel | the SCK side of TFC026 and below its end (605-622, 232-250): the rule gives 9.97 wide vs the photo's 6.69 | 76 | pk_fin_photo / _build |

The g10 extension is the only way to bound g10 without free edges (the photo's g10 edges at x ~662, y ~229.5 and W of U5.8
have no other-net cause); keeping the photo's shape needs those edges traced: the user's decision at C4.

**Known places (rule kept):** N8 strip 2.84-2.87 by the rules vs 3.37-3.6 (still joins); **the N8 stubs at y 83.4 / 118.0
missing** (85 + 34 mil^2; dead ends ~2.6-3.0 wide out to x 848.2 / 832.0; the 8.4 land clearances meet between those lands,
0.25 left: the rules cannot make them; by step 5's rule a dead-end trace of constant width is a track); N5 1.46-1.8 vs
2.33; N6 1.7 vs 1.8-1.86; VCW024's strip S edge: photo gap to SCK's y 273.18 trace 9.4-9.8 at x 660-680 vs the rule 6.89
(98 mil^2 EXTRA, `kp_vcw024S_*.png`).

**The "floating piece" x 866-900, y 178-212 is not floating**: it joins g17 through a neck at (899-905, 166-171) between
TFC011's clearance and J2.1's box corner (photo 3.47 wide, the rules give 3.4; `float_ne.png`, `float_n.png`,
`float_join_photo.png`): g17 copper, zfe's (1073 mil^2 MISSING until drawn).

**U5 field:** no zone needed (g11's outline reaches its NW corner, but the strip N of VCW009 touches no GND item: removed
as an island, `u5field_nw_build.png`; g10 reaches only its S edge; the interior is inside none of the outlines).

**Look first:** the g10 extension; C22.2's 5.6 pocket side; the N8 stubs (tracks?); ZFC05's outline point (795.35,
303.05) (keeps VCE025 out either way; bare only if zfe's VCE025 join has no N / W spoke).
