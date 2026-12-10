# Step 9 fab-file review g9i: inner copper layers In1.Cu, In2.Cu, In3.Cu, In4.Cu

Reviewer g9i. Inputs: the gerbcheck results for the faithful set (fab Gerbers read with gerbonara and compared with the
layer photos), the layer photos, `view.py`, `items.py`, `measure.py`. No decision files, other reviews or README step
notes were read.

## What I checked

1. **Whole-board looks.** The four gerbcheck pictures (In1..In4), downscaled to 0.4x, for gross problems: missing or
   extra track / pour / plane / land, a layer shifted, mirrored or swapped. None found: on every layer the fab outline
   follows the photo's copper everywhere except at thin edges.
2. **Blob lists.** I re-ran the same comparison (`zonecheck.py LAYER --gerber <fab folder> --top 1000`) to get the
   complete blob lists, then looked at the 25 largest MISSING and 25 largest EXTRA blobs per layer plus every blob
   thicker than 3 mil. Each blob was shown as a tile pair (registered bare photo with the fab outline | gerbcheck
   overlay); unclear ones were cropped again with `view.py` (overlay on / off, colour) and measured with `measure.py`.
   | Layer | MISSING checked | EXTRA checked | total | blobs in the full list |
   |---|---|---|---|---|
   | In1.Cu | 37 (top 25 + 12 more thicker than 3 mil) | 25 | 62 | 165 M / 129 E |
   | In2.Cu | 25 | 29 (top 25 + 4 thicker than 3 mil) | 54 | 105 M / 228 E |
   | In3.Cu | 25 | 26 (top 25 + 1 thicker than 3 mil) | 51 | 65 M / 193 E |
   | In4.Cu | 25 | 24 (all) | 49 | 34 M / 24 E |
3. **Layer registration (shift / mirror / swap).** Anti-pad / clearance circles fitted around the vias
   (`measure.py circle`), offset from the via centre: In1 68 anti-pads, median (+0.04, -0.04) mil, radii 12.8-13.6
   (file 13.2); In4 74 anti-pads, median (0.00, 0.00); In2 19 circles, median (-0.26, -0.01); In3 9 circles, median
   (+0.31, +0.13). No layer is shifted, mirrored or swapped.
4. **In4 plane splits.** Gap widths on the photo (`measure.py cut In4.Cu ... --dark`): 6.02 at (590, 218), 5.91 at
   (571, 370), 6.16 at (100, 636.9), 5.68 at (450, 461.5), 6.08 at (520, 656.8) (raw; the inner layers read copper
   ~0.5 wider, so ~6.2-6.7) vs 6.36 in the file; gap centres within 0.4 mil of the file's.
5. **Thin copper in the fab files.** The four inner Gerbers rasterised at 0.125 mil and opened with a 2.6 mil disc:
   In2 and In3 have no copper thinner than 2.6 mil; In1 and In4 only small pointed cusps (see "For the fab").

## Findings

Coordinates in mil, board frame (origin top-left, y down). M = MISSING (photo copper not in the file), E = EXTRA (file
copper on photo laminate); "thick" = the blob thickness from the list.

| # | Place (x, y) | Layer | Kind | Class | Numbers / what the photo shows | Suggestion |
|---|---|---|---|---|---|---|
| 1 | right margin (628.4, 162.9) 2502 mil^2 thick 20.5; (632.5, 397.8) 680 / 11.2; (629.8, 543.3); (629.9, 570.6); (631.0, 496.9); (631.6, 482.4); (636.2, 345.8); (628.6, 586.3); (634.5, 288.6); left margin (10.2, 602.8) 7.4; (10.8, 141.3) 7.0; (7.5, 470.4); (11.3, 624.1); (10.3, 676.6); (6.3, 555.5); (10.4, 254.1); bottom margin (414.2, 711.8) 6.0; (352.1, 712.3) 7.5; (173.8, 717.3); (113.4, 714.0); (189.1, 716.7); (199.5, 716.4); (299.4, 715.0); (32.1, 698.4) | In1 | M | artefact (bright laminate at the board edge) | The strip between the plane edge and the board edge is smooth, without the copper's grinding texture; in colour it is green / whitish-blue laminate, the copper is pink (crop at (615, 150)). It reads near the threshold (e.g. 151 at the bottom margin, threshold 166.5) so it breaks up into red blobs. The plane edge itself follows the file. | none |
| 2 | (642.5, 272.0) 497 / 14.8; (642.6, 165.5); (643.6, 363.0) 6.6; (643.4, 333.9) 7.7; (642.9, 126.9) | In2 | M | artefact (edge glare / resin at the board edge) | No copper there: laminate from x 615 to the edge with a whitish band at x 638-645 (`level`: 159 at (632, 300), 189 at (640, 300) vs threshold 174.5). | none |
| 3 | (637.1, 193.6), (637.0, 187.2), (639.9, 396.9) | In3 | M | artefact (edge glare) | bright specks in laminate at the right edge | none |
| 4 | (643.5, 497.5) 4.9; (643.7, 462.8) 4.7; (643.2, 471.9); (643.9, 479.9); (643.6, 453.6); (643.0, 529.5); (643.4, 516.8); (643.1, 522.6); (1.6, 263.0) | In4 | M | artefact (edge glare) | thin bright band at the very board edge, laminate | none |
| 5 | top edge: In1 (94.6, 23.4), (413.9, 19.3), (362.2, 19.4), (468.8, 19.4), (279.6, 19.4), (565.5, 19.5), (510.4, 19.4) thick 2.5-3.0; In2 (235.4, 16.2), (524.4, 15.6) 4.0, (417.2, 15.9) 3.5, (457.8, 15.7) 3.5, (364.5, 16.1), (486.5, 15.8) 3.5; In3 (268.1, 16.3), (157.5, 16.6), (114.2, 16.7); In4 (436.2, 19.4), (142.3, 19.9), (260.2, 19.9), (288.9, 20.0), (276.7, 19.9), (234.5, 19.8) | all four | M | systematic (pour / plane edge pullback) | Along the top board edge the photo's plane / pour edge is 2-3.5 mil closer to the board edge than the file's. `measure.py edges` (vertical): In1 18.46 / 18.58 / 18.54 / 18.18 at x 150 / 300 / 450 / 550 (file 20.4); In4 18.6 / 18.5 / 17.8 / 18.1 (file 20.4); In2 15.8 / 15.1 / 14.5 / 13.8 / 13.5 at x 100 / 200 / 300 / 450 / 550 (file 17.08); In3 15.1 / 15.1 at x 200 / 300 (file 17.08). The same top strip (y 14-17) is in the F.Cu and B.Cu gerbcheck lists, so it is board-wide. | none needed (the file has more edge clearance). See note A. |
| 6 | bottom edge: In1 E (174.8, 701.4) 804 / 4.0, (406.9, 704.3), (355.3, 704.1); In2 E (154.7, 706.4) 546 / 3.3, M (587.8, 704.4); In3 E (56.8, 693.5) 301 / 5.1, (190.1, 706.8) 273 / 4.5, (122.8, 706.5) 104 / 4.0, M (581.6, 703.4), (531.7, 708.8); In4 E (125.2, 696.1) 746 / 3.6, (327.3, 704.1) 195 / 2.5 | all four | E / M | systematic (pour / plane edge pullback, slightly tilted on the photo) | Along the bottom edge the photo's copper ends ~3 mil earlier at the left half, and about level (In1, In4) or 1.5 mil beyond (In2, In3) at the right: In1 701.85 / 701.71 / 703.9 at x 150 / 300 / 450 (file 704.6); In4 702.1 / 703.1 / 705.1 / 705.4 at x 150 / 300 / 450 / 550 (file 704.6); In2 704.7 / 706.4 / 706.5 / 708.6 / 709.5 at x 100 / 200 / 300 / 450 / 550 (file 707.92); In3 705.4 / 706.3 at x 100 / 200. The file's bottom-left edge clearance is ~3 mil smaller than the original's (20.4 instead of ~23; 17.1 instead of ~20), still large. | none needed. See note A. |
| 7 | pour corners: In1 M (599.0, 31.3) 3.2, (23.8, 58.5), (83.5, 35.5); In4 M (613.0, 46.0) 3.0; In2 M (31.6, 39.8), (18.1, 66.1), E (614.0, 43.6) 4.2; In3 M (616.4, 682.8), E (66.1, 19.8); In1 E (623.3, 650.3) | all | M / E | systematic (corner shape) | The original's plane / pour corners have a slightly smaller radius (photo copper 2-3 mil outside the file's arc), on In2's top-right corner a straighter, chamfer-like edge (photo 2-4 mil inside the arc). | none |
| 8 | In4 E (613.8, 671.9) 180 / 4.6 | In4 | E | artefact (grinding wear) | bottom-right corner copper edge is ragged and eaten back up to ~4.6 mil, not an arc or a line | none |
| 9 | left edge: In3 E (18.7, 280.0) 219 / 5.0, (19.2, 373.6) 161 / 5.0, (18.8, 201.4) 4.3, (18.3, 556.3) 3.0, (17.8, 626.8), (18.0, 573.5), (17.9, 594.4), (17.9, 232.4); In1 E (21.9, 208.9) 3.6, (22.8, 164.6) 3.5; In4 E (21.3, 632.5), (21.3, 520.5); In2 E (18.4, 259.8) | In3 (mainly), In1, In4, In2 | E | artefact (edge wear / chip) | Photo copper edge is wavy at x 18-24: `edges` In3 17.9 / 19.8 / 18.8 / 21.9 / 18.0 at y 150 / 250 / 300 / 370 / 600 (file 17.08). A notch at y ~200-210 shows on both In1 and In3 at the same place (a chip in the board edge). Elsewhere the left edges match: In1 20.3 / 21.8 / 20.2, In4 20.3 / 19.9 / 20.6 (file 20.4), In2 16.5-17.1 (file 17.08). | none |
| 10 | right plane edge In1 E (624.1, 566.1) 3.0, (624.0, 616.9), (624.4, 482.6), (624.4, 511.7), (624.3, 455.4), (622.1, 272.9); In4 E (624.4, 205.2), (623.8, 351.9) 3.0, (624.4, 230.5), (624.5, 264.4), (624.4, 612.4) | In1, In4 | E | systematic (<= 1.5-2 mil) | `edges`: In1 625.2 / 625.0 / 623.1 at y 300 / 400 / 550, In4 624.5 / 624.75 at y 400 / 550 (file 624.6) | none |
| 11 | In4 M (619.1, 175.4) 56 / 5.5; (621.8, 119.2) 36 / 5.1; (618.8, 146.8) 22 / 4.0 | In4 | M | systematic (zone fill drops islands and necks below the zone minimum width) | On the original, small VDD-plane triangles sit between the anti-pads of the J3 via column (x ~612) and the plane edge: `cut In4.Cu ... --angle 90` widths at x 620: 4.86 / 5.35 / 6.85 at y 119.3 / 146.6 / 174.4; they join the plane through necks of 1.52 (612, 146.9) and 2.12 (612, 174.5) raw (~1-1.6 mil), the one at y 119 is not joined (no copper at (612, 119.3)). The file's anti-pads leave only 0.4-1.3 mil there, so the fill stops at the cusp (x ~606-608). Dead-end / floating copper; no connection or clearance changes. | none |
| 12 | In4 M (310.3, 543.2) 2.0; (274.2, 649.6) | In4 | M | systematic (sub-minimum web) | +2V8 plane web between the anti-pads of the USB vias VL031 / VL032: photo 1.55 raw at (310.1, 545.3) (~1 mil); the file's anti-pads are 1.0 mil apart, so no web. The plane is joined around them anyway. | none |
| 13 | In1 E (528.6, 588.9) 3.7, (429.3, 492.9) 3.5 | In1 | E | systematic (etch rounding of a cusp) | Two anti-pads that touch / overlap: the photo shows them merged, the file keeps small pointed plane cusps between them. | none |
| 14 | In1 anti-pad rims: M (305.1, 229.9), (458.6, 235.0), (129.4, 208.7), (130.7, 201.3) 4.1; E (476.8, 576.5), (123.4, 146.7), (213.2, 140.9), (598.2, 182.0), (472.8, 282.2), (130.8, 75.0) | In1 | M / E | artefact (dark smear rings at the anti-pad edge) / etch variation <= 1.5 mil | e.g. at VU049 (123.7, 199.4) the photo anti-pad is d ~25 against the file's 26.4 (crop at zoom 10); the fitted anti-pads as a whole match the vias (item 3). | none |
| 15 | smears / pits on planes and pours: In1 E (610.7, 427.4), (106.4, 199.9) (rectangular grey patch), (217.1, 234.3), (159.0, 25.0); In3 E (76.1, 39.3) 4.7, (379.0, 315.0), (397.4, 410.2), (233.5, 45.7), (146.8, 528.4); In2 E (264.6, 235.5), (77.6, 636.5), (592.9, 621.3), (157.2, 394.3) | In1, In2, In3 | E | artefact (smear, scratch) | dark patches with no shape relation to the copper; copper continues under them | none |
| 16 | In3 E (413.4, 569.1) 3.5 | In3 | E | artefact (smear over a track) | 3 mil track J3_16 (T3016): `width` 3.53 / 3.83 raw at x 400 / 405, 0.96 / 2.06 at x 410 / 414 under a dark smear; the track continues on both sides | none |
| 17 | In2 E (343.5, 282.4) 3.5 | In2 | E | artefact (pit) | round dark spot d ~3.5 on the left half of a 3 mil track (`level` 141 vs 230 / 237 on the track 6-8 mil away); the track's right edge continues past it | none |
| 18 | thermal-relief slots (GND vias): In3 M (30.2, 118.3) 3.2, (31.5, 209.1), (31.2, 169.9), (32.0, 97.0), (49.3, 176.0), (30.7, 309.2), E (53.2, 144.0) 3.0, (41.4, 208.9); In2 M (56.7, 171.7), (57.1, 156.7), (58.4, 96.8), E (38.7, 105.2) 3.8, (52.0, 91.3), (32.5, 74.0), (166.7, 257.6), (157.6, 267.0) 3.2, (296.9, 416.9) 3.3 | In2, In3 | M / E | systematic (slot shape / position <= ~2 mil) | the photo's slots have the same width but sit ~1.5-2 mil to one side, or have rounder corners (red on one edge, blue on the other); all spokes and slots exist as on the original | none |
| 19 | H1 relief ring: In2 M (118.6, 556.8), (101.8, 560.0), (30.8, 502.2), (27.7, 470.8), E (160.3, 508.2) 3.3, (131.6, 570.3) 3.7, (31.0, 682.7) | In2 | M / E | systematic (ring offset <= 1.3 mil) | inner ring edge along rays from H1 (`edges`): 69.10 / 68.75 / 70.20 / 70.95 / 70.86 / 69.40 at 45 / 90 / 135 / 180 / 225 / 315 deg (pad radius 69.47): the photo's ring is centred ~(-0.9, -0.3) from H1 | none |
| 20 | H1 hole wall: In2 E (112.0, 545.5), (84.6, 528.0) 4.2, (49.6, 487.2); In1/In4 E (141.2, 442.8), (145.1, 448.2) | In1, In2, In4 | E | artefact (hole edge chipped in grinding) | grey crumbled band just outside the excluded hole disc | none |
| 21 | via barrels: In4 M (597.1, 591.6), (459.8, 65.8); In3 M (595.4, 592.1), E (592.6, 602.3); In1 / In4 several small | In1, In3, In4 | M | artefact (barrel ring at the edge of the excluded d 10 disc) | | none |
| 22 | teardrops: In3 M (471.8, 63.8), (598.2, 376.8), (582.7, 74.0), (499.8, 576.5), (386.9, 233.1), (496.2, 427.1), (534.7, 600.5) (thick 1.8-2.5) | In3 (also the small slivers at lands on In2) | M | systematic (no teardrops in the files) | the original has small teardrop fillets at many track-to-land junctions; the board has no teardrops (`legacy_teardrops no`, no teardrop zones), so the fab files have plain T-junctions | optional: add KiCad teardrops before the fab output if the original's fillets are wanted; not needed for function |
| 23 | pour tips / cusps: In3 E (405.1, 378.2) 3.0, (247.6, 53.5), (233.5, 45.7); In2 E (258.0, 604.4) 3.5, (249.0, 54.4) 3.2, (592.9, 621.3) 3.1; In4 E (620.5, 314.1), (620.5, 324.6), (142.3, 642.0) | In2, In3, In4 | E | systematic (etch rounding at acute corners / cusps) | the file's sharp pour tip or cusp is rounded / filled dark on the photo, 2-3 mil | none |
| 24 | In2 pour clearances: M (471.1, 420.2) 2.0; E (44.0, 565.0) 3.6; E (226.7, 540.1) 3.5; M (245.4, 516.6) 2.1; E (34.3, 532.3) 2.6 (VL028 land ~1 mil off) | In2 | M / E | systematic (zone clearance / clearance shape) | (471, 420): photo gap pour-to-track (P1_16) ~5.5 mil (`cut`: track 410.0-414.1, pour from 419.1, raw) vs 7.6 in the file (track edge 413.6, pour edge 421.2) - the file has more clearance. (44, 565): GND-pour clearance around VDD via VL035 is r 18.0 to the left / 15.1 downward on the photo (circle fit r 16.2, centre 1.2 mil left) vs ~14.8 in the file; barrel-to-pour in the file still ~10 mil. | none |
| 25 | In2 E (621.3, 530.5) 2.5 | In2 | E | **doubtful** | track J3_1 (T2008, 3 mil in the file) at x ~620.4, near the right edge: `cut In2.Cu 615 y --angle 0` widths 2.41 / 2.67 / 2.31 / 1.98 / 3.40 raw at y 500 / 520 / 530 / 540 / 560, against 3.62 / 2.97 / 3.32 / 3.98 / 3.85 for the 3 mil track T2007 next to it (x 609.5). The original may have been ~2-2.5 mil here, or the edge strip is worn (as on the other layers' edges). A 3 mil track is the fab minimum and leaves >= 7 mil to the next copper. | none (keep 3 mil) |
| 26 | In3 E (602.3, 554.5) 3.3 | In3 | E | systematic (relief slot corner) | below the land at (595, 536) the photo's relief slot runs ~3 mil lower (pour edge 599-600 at y 545-554 vs ~603.7); from y 558 down both are at 603.2-604.0, so the pour-to-J3-track clearance (track 611.0-614.0) is the same | none |
| 27 | remaining small blobs (thick <= 2.5) on tracks and land edges, e.g. In3 M (490.6, 514.4), (531.8, 538.2), E (139.2, 159.6), (592.6, 602.3); In2 M (516.7, 472.9), E (621.3, 530.5 see 25), (34.0, 326.5); In4 E (543.1, 465.2), (538.0, 465.5), (528.2, 660.7), (247.0, 640.8), (112.7, 633.0), (395.1, 72.9), (547.5, 499.9), (137.2, 92.7) | all | M / E | registration / etch edge (<= 1 mil) or scratch | | none |

**Real findings: none. Doubtful: 1** (In2 (621.3, 530.5), item 25).

**Note A (board-wide pour edge offset).** Items 5 and 6 together: relative to the drawn outline, the original's
inner copper edges sit ~2-3 mil higher (towards y = 0) than the redraw's uniform pullback (20.4 on In1 / In4, 17.08
on In2 / In3), with the bottom edges tilted by ~3-5 mil over 400 mil. The anti-pads and vias match to ~0.1 mil, so it is
not a layer shift; the same top strip shows on F.Cu and B.Cu. Either the original's pours were not centred in the
routed outline or the photos are slightly distorted at the board edges. The board edge itself is chipped and masked
on these photos (the photo stops 5-8 mil inside the outline in places), so the outline cannot be checked from the inner
layers. For the fab it makes no difference: every inner-layer copper edge stays >= 17 mil from the board edge.

## For the fab

- Inner-layer copper thinner than 2.6 mil in the Gerbers: In2 and In3 none. In1 and In4 only pointed cusps where two
  anti-pads (or an anti-pad and a plane split) touch or nearly touch (each <= 2.5 mil wide and <= 3 mil^2), e.g. In1 (541.4, 400.2), (536.9, 398.1),
  (309.9, 541.5), (310.1, 549.1), (623.7, 195.9), (610.2, 146.7), (542.5, 422.6), (535.4, 425.8), (21.2, 332.3),
  (21.2, 351.2), (403.4, 498.5), (623.8, 96.9); In4 (283.8, 538.4), (288.9, 533.3), (403.3, 507.0), (623.7, 196.1),
  (536.1, 397.9), (623.7, 347.5), (542.2, 400.5) and two In4 slivers: (166.8, 626.1), 2.45 x 6.9 mil, a VDD strip between
  the anti-pad of VL046 and the VDD / +2V8 split (the original has it too: 2.2-3.1 raw on the photo), and (329.8, 627.5),
  a ~2 mil plane neck between two anti-pads (also on the original). The fab may trim such slivers; nothing is connected
  through them. This is within the fab notes' "plane / pour necks down to 0.05 mm (2 mil)".
- The files have no teardrops (item 22); the original has them on In3 (and elsewhere). Only cosmetic / robustness.

## Verdict per layer

- **In1.Cu (GND plane):** the fab file matches the original. Differences are the bright board-edge laminate
  (artefact), the plane's top / bottom pullback 2-3 mil off (systematic, note A), merged anti-pad cusps and anti-pad rim
  smears. No real or doubtful findings.
- **In2.Cu (signals + GND pours):** the fab file matches the original except systematic pour-edge pullback (note A),
  relief-slot and H1-ring offsets <= 2 mil, and a few pour clearances that are larger in the file than on the original.
  One doubtful place: track J3_1 at (621, 530) may have been narrower (~2-2.5 mil) on the original; keep 3 mil.
- **In3.Cu (signals + GND pours):** the fab file matches the original except the missing teardrop fillets
  (systematic), the left-edge wear strip and the pour-edge pullback (note A). No real or doubtful findings.
- **In4.Cu (VDD / +2V8 / VIN_LDO planes):** the fab file matches the original, splits included (gap 6.36 in the file,
  ~6.2-6.7 on the photo). The original's tiny plane triangles and ~1 mil webs between closely spaced anti-pads (J3
  column, USB vias) are not in the file (below the zone minimum width; dead-end copper). No real or doubtful findings.
