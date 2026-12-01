# Board B step 6b: the In4.Cu plane, drafter zp4 (2026-12-01)

Opus; ~373k tokens, 92 tool calls. The drafter's final report, saved by the orchestrator. Private build `--work zp4`: no
PROBLEM lines for its files, every zone fills; DRC adds no error on In4 (the 111 known routed-copper clearances, plus two
isolated-copper warnings = the two kept tongues). Crops and helpers (`gen.py` writes the zone file) in `work\B\views\zp4\`.

## Files

- `B/decisions/zones/planes_in4.yaml`: ZP401 +2V8 (west, `island: never`), ZP402 VDD (centre / east), ZP403 VIN (south
  strip + SE); all priority 0, `min_width` 2.5.
- `B/decisions/joins/planes_in4.yaml`: JP4001-JP4021 (all standard reliefs). No local rules.

## The bands: outlines on the band edges (orchestrator: accepted)

Test build t1 with both outlines on a band's centreline left the bands 5.15 off-centre (`t1_hook.png`): KiCad cuts back
only the lower-priority zone (by the other zone's fill + 10.3), so the higher one fills to the centreline; which one is
higher can be KiCad's internal tie-break. So each zone's outline runs on its own band edge: centreline +- 5.15 in the
narrow parts (the two outlines exactly the 10.3 rule apart: the result does not depend on priority) and +- 10.0 in the
wide parts; sharp 0 / 45 / 90 corners. The bands match the photo (J: nothing in zonecheck; band 1's step 20 mil^2 of
rounded corners). `gen.py` `NARROW_OFF = 0` reverts to the centreline.

Band readings that differ from the survey: band 2's chamfer near J at x+y 792.9 (survey 787.2; 3 cuts, rows and a column
agree); band 2's jog x-y 180.86 (179.2); band 2's wide part centred x 508.75 (508.95); band 3's long bottom run y 415.9
(W end 415.3, E end 416.1: one line at the mean); band 2's narrow-to-wide step reads ~39 / 33 deg on the photo (W / E
edge), drawn 45 (<= ~1.5 off, nothing in zonecheck). The rest within ~0.2 of the survey; the hook round VCW022 opens SW
into g01's strip (~33 of copper). Per-piece numbers in the zone file's header.

## Sides and corners (decided values kept)

| side | decided | edgelines (thr 168) |
|---|---|---|
| top | 16.35 | 16.05 / 16.46 / 16.56 (weighted 16.39) |
| right | 1362.59 | 1362.50 / 1362.69 |
| bottom | 447.99 | 447.53 / 447.67 / 448.30 / 448.36 (weighted 447.98) |
| left | 23.0 | 23.90 / 23.59 / 23.38 (0.4-0.9 inside, ~45 mil of short pieces between holes; kept, shared with In1 and the TL arc) |

TL arc R 137 and BL arc R 101 kept (BL fragments mean r 101.6); right corners sharp.

## The two netless tongues (the user decides at C4)

Kept by `island: never` on ZP401: +2V8 islands, N ~325 mil^2, S ~243 mil^2. `island: never` alone also kept a third
rule-made island the photo lacks (x 23-52, y 335-357, 187 mil^2): ZP401's outline now runs through H5's / VW021's / H8's
centres inside their merged anti-pads (no copper edge changes). Not no-net zones: the H4 / VW014 anti-pad junction is only
6.4 wide, below the 10.3 zone-to-zone rule. Crops `pocket_tongue_N_*`, `pocket_tongue_S_*`, `pocket_H8_VW021_H5_pocket_*`.

## Joins

All 21 standard (disc 22.5, gap 8.75, diagonal spokes 7.5), no exceptions: gap pieces / spokes cut by neighbours'
anti-pads or the bands match the photo (VE007, VCW030, VCE031, VE019, VW005, VE009; `sheet_joins_photo.png` /
`_build.png`). Doubtful: VCW021's SW spoke narrower on the photo (6.06 at r 15.4, 4.87 at r 17 vs ~7.6 / 9.1 normal:
its S gap piece and the band merge further): standard kept (it joins; 22 mil^2 extra at (547.5, 218)). VCW028: the
standard centred anti-pad (MISSING 32 / EXTRA 35 mil^2).

## Pockets without a cause (copper kept; crops `pocket_*_photo.png` / `_build.png`)

| name | where | area | joins |
|---|---|---|---|
| P1 H2 W lobe (ZP402) | (1269, 104) and (1267, 53), x 1261-1282, y 44-111 | 207 + 93 mil^2 | nothing new |
| P2 band 3 elbow (ZP402 / ZP403) | x 1147-1172, y 382-408; the band widens to 12.5-16.3 | 71 + 67 mil^2 | nothing |
| P3 lobe beside the via chain (ZP402) | (1117, 272) | 56 mil^2 | nothing new |
| P4 VCW022 N strip (ZP401) | (639, 172), 4.75 wide | 23 mil^2 | nothing new |

Smaller places of the same kind (< 30 mil^2 each) in the zone notes.

## Checks

zonecheck In4: MISSING 1614 mil^2 in 145 blobs (2-mil crescents at the anti-pads, each < ~32 mil^2); EXTRA 1186 mil^2
(mainly the pockets above; the rest: band 1's curved corner, the H2 cusp, a torn top edge x 663-683, a stain on the N
tongue). trackcheck In4: 3 groups joined, 0 open, 0 extra joins; 2 `loose` = the tongues.

Look first: the band-edge outlines, band 2's chamfer and step, pockets P1 / P2, VCW021's SW spoke, the tongues and the
H5 / VW021 / H8 outline.
