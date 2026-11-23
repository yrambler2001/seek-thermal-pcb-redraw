# Step 9 review of the fab files: outer copper F.Cu and B.Cu (reviewer g9o)

Scope: the outer copper layers F.Cu (`A-F_Cu.gtl`) and B.Cu (`A-B_Cu.gbl`) of the faithful ENIG set, as read with
gerbonara by `gerbcheck.py` / `zonecheck.py --gerber`, compared with the layer photos 4TopNoMask (F.Cu) and
3BottomNoMask (B.Cu). Fab file vs KiCad board: 0 GERBER blobs on both layers (only edge pixels differ), so the
`view.py` overlay shows what the fab will build.

How the photos were classified (header lines of the gerbcheck results):
- F.Cu: Otsu threshold 158.5, reading offset +0.50 (photo copper grown by 0.25 per side); 158 MISSING blobs
  (1882 mil^2), 177 EXTRA blobs (2590 mil^2).
- B.Cu: Otsu threshold 160.5, reading offset -0.40 (photo copper shrunk by 0.25 per side); 45 MISSING blobs
  (556 mil^2), 277 EXTRA blobs (2775 mil^2).
- Differences thinner than 1 mil ignored, drill discs (d 10) not compared.

## What I checked

- **Whole-board looks**, both layers: the gerbcheck picture at 1/3 scale and in two halves at 2 px per mil.
  No missing or extra track, pour, land or via ring, no shift, mirror or layer swap. The only large coloured
  areas are thin bands along the board edges and one spot at the left edge of F.Cu (x 17..47, y 354..419,
  an artefact, see F1).
- **Blobs**: I re-ran `zonecheck.py A LAYER --gerber <ENIG folder> --top 1000` to get the full lists (same
  results as gerbcheck), then looked at the 25 largest MISSING and the 25 largest EXTRA blobs of each layer, plus
  every blob thicker than 3 mil. That makes 52 blobs on F.Cu (8 of them thicker than 3 mil) and 52 on B.Cu (12
  thicker than 3 mil). For each blob: a crop of the gerbcheck picture (contact sheets), and for the unclear ones
  `view.py` crops (overlay auto / none / fill, also F.Mask where the copper photo was doubtful), `items.py`
  and `measure.py`.
- **Extra surveys**:
  - the pour edge along the top, bottom and left board edges (`measure.py edges`, 5 to 12 points per edge);
  - all 99 BGA lands of U2 measured in 8 directions (`measure.py cut F.Cu ... --angle 0..157.5`);
  - the U5 lands, the J1 oval lands' pour gaps, the J3 fingers.
- `work/A/drc.json` of the drawn board: no clearance violations, no unconnected items (only 2 dangling vias),
  so wherever the fab file has more copper than the photo, that copper still keeps the board's clearance rules.

Numbers below are `measure.py` readings; "raw" means as read on the photo, before the layer's reading offset
(F.Cu copper reads 0.5 narrower, B.Cu copper 0.4 wider).

## Findings

Classes: **artefact** (the photo, not the board), **systematic** (the same kind of difference all over),
**real** (the fab would build this place differently from the original in a way that matters), **doubtful**
(cannot be decided from the photos).

### F.Cu

| # | Place (x, y) | Kind | Class | Numbers / evidence | Suggestion |
|---|---|---|---|---|---|
| F1 | E2 (20.6, 374.8) a 265, t 7.0; E3 (31.4, 407.5) a 185, t 7.5: the GND patch ZX02 at the left edge, its neck and the ring of via VL009 | EXTRA | artefact: copper ground through near the left board edge | The F.Cu photo shows only x 24..38.5 of the patch, no neck, and only the barrel ring (d ~8.5) of VL009. The F.Mask photo (`view.py A F.Mask 30 390 80`) shows, under the mask, the whole patch from x ~19, the neck and a full via ring (d ~16.5), as in the file. | none |
| F2 | Pour edge along the top: M1 (396.0, 16.1) a 781, t 3.0; M5 (178.8, 16.7). Corners: M2 (622.3, 52.8) t 2.8, E6 (67.3, 20.0) t 2.5, E10 (598.5, 27.7) t 2.1, E19 (575.6, 19.0) t 2.0. Along the bottom: E1 (243.4, 707.1) a 370, t 3.6; E5 (351.8, 707.5); E7 (391.9, 707.6) | MISSING top, EXTRA bottom | doubtful (cause), no effect | Top pour edge on the photo y 16.1 / 15.6 / 14.8 / 14.5 / 14.9 raw at x 200 / 300 / 400 / 500 / 550 (`measure.py A edges F.Cu X -8 X 30`), file 17.08. Bottom 705.1 / 706.2 / 706.6 raw at x 200 / 300 / 400, file 707.92. The photo's pour is about 2 mil higher than the file's at both edges; its height is the same (689..692 vs 690.8). The photo's board edges lean the same way (top y 2.3 -> 0.2, bottom 721.1 -> 722.7 going right), so this is either the photo's registration outside the via field (it is fitted on the vias only) or the original pour sitting ~2 mil higher. The corner arcs differ by up to +-2.5 mil in the same pattern. Pour-to-edge stays at least ~14.5 mil either way, well inside a fab's routing tolerance. | none |
| F3 | Left pour edge: E4 (18.4, 569.2) a 91, t 2.5 (the pour finger between H1 and the via at (37.5, 595)) | EXTRA | doubtful (cause), no effect | The photo's left pour edge is 19.5 / 19.5 / 19.8 raw at y 560 / 575 / 590, but 17.1..17.4 at y 100..330, where it matches the file's 17.08 (`measure.py A edges F.Cu 8 Y 30 Y`). The F.Mask photo also puts the copper edge near x 19. This is the same edge that is ground through at F1, so it may be wear, or the original finger really sits ~2.3 mil further from the edge. | none (optional: left edge of this finger at x ~19.4) |
| F4 | E17 (31.7, 461.1) a 21, t 2.0: the outer edge of the H1 copper ring | EXTRA | artefact: chip / wear | The ring edge is ragged at y 452..468 on both the F.Cu and F.Mask photos. At y 480 it matches the file. | none |
| F5 | M4 (120.3, 651.3) a 27, t 2.8; M11 (130.0, 651.5) a 11, t 3.1: between two vias | MISSING | artefact: residue | Pale teal smooth patches, not copper-coloured. Median brightness 150 / 168 (`measure.py A level F.Cu 0 0 --r 1 --at 122,650 --at 130.5,652`) vs via copper 217 and laminate 85. | none |
| F6 | M6 (192.0, 359.1) a 22, t 2.9: the upper-right edge of the U2.A1 land (GND) | MISSING | artefact: smear | An irregular lobe up to ~2 mil outside the round land. The rest of the land is round; the circle fit and cuts give d ~16.5, as in the file (16.52). A real lobe would come within ~3 mil of the ring of VDDA via VU079, which a design would not do. | none |
| F7 | Fillets / teardrops at land-track-via junctions: M3 (341.5, 76.2) a 28, t 3.3 (U2.F10 -> VU011); M7 (165.3, 689.9) t 2.9 (C1.2 -> VL068, VIN); M8 (479.5, 179.4) t 2.2 (U2.K7 -> VU040); M20 (344.2, 138.4); M22 (336.2, 146.9); M15, M19, M21, M23, M24, M25 (t 1.8..2.7) | MISSING | systematic: the original has small fillets / teardrops at junctions, the fab files have none (the board has no teardrop zones) | Largest: C1.2 -> VL068, the land corner joined to the via ring by a ~45-degree fillet (also on B.Cu, B3). At U2.K7 -> VU040 the 3.0-mil track spans only ~4.8 mil between the land and the via ring; on the original this link is ~6 mil wide (`measure.py A cut F.Cu 480 176 --angle 90`: 5.5 raw). The 3.0-mil track itself matches the photo (2.4 raw at x 450). | none needed. Optional: KiCad teardrops on track-to-land / via junctions would bring these closer to the original. |
| F8 | Inside-corner fillets: M10 (63.8, 580.0), M14 (365.0, 588.6), M17 (118.2, 239.7), M18 (605.2, 243.8), t 2.5..2.8 | MISSING | systematic: etch fills inside corners (r ~2..3) | — | none |
| F9 | Crescents on BGA lands: M9 (221.1, 328.8) t 1.6; M12 (189.8, 329.0) t 1.5; M13 (340.2, 361.1) t 1.1; M16 (338.4, 204.5) t 1.8 | MISSING | systematic / noise | All 99 U2 lands, cut in 8 directions: the median of the 4 smallest widths is 14.0 raw (14.5 with the +0.5 offset; p10 13.5, p90 14.7) vs 13.71 in the file. That is <= 0.4 mil per side, i.e. noise. The crescents are small offsets and fillets on single lands. | none |
| F10 | J1 oval lands, pour gap at the top end: E11 (543.1, 467.9) t 1.5; E9 (543.2, 517.8) t 1.8; E8 (543.0, 569.1) t 2.0; E15 (593.1, 567.8) t 1.5 | EXTRA | systematic | Photo gap above J1.5 / J1.7 / J1.9: ~7.7 / 7.7 / 8.1; below them: ~6.9 / 6.7 / 7.7 (`measure.py A cut F.Cu 543 Y --angle 90 --dark`, raw minus 0.5). The file has one clearance all round (~6.1..6.5 at the top ends by the blob thickness), so it is about the original's smallest gap at these lands. The lands themselves match. | none |
| F11 | Pour corners at gap bends: E13 (236.8, 605.0), E14 (180.9, 538.8), E16 (566.3, 354.3), E18 (89.1, 72.4), E20 (454.2, 539.6), E21 (106.9, 233.8), E22 (485.0, 480.5), E24 (226.2, 415.6), E25 (89.4, 109.5); t 1.8..3.0 | EXTRA | systematic: zone-fill shape | The file's pour has rounded clearance corners where the original's gap corners are square. The copper is still at the rule clearance from the other net (DRC clean). | none |
| F12 | Pour tips: E23 (349.4, 505.5) t 3.3; E27 (402.6, 561.4) t 3.5; E41 (565.1, 654.0) t 3.1 | EXTRA | systematic: sharp copper tips / cusps that etching rounds | Same shape as on the original before etching; the new board's etch will round them the same way. | none |
| F13 | E12 (176.1, 91.7) t 1.8: the pour edge arc around the U2 land at (186.3, 83.3) | EXTRA | noise | Gap about 7.2 in the file vs ~7.8 on the photo (0.6 mil once the offset is applied). | none |

### B.Cu

| # | Place (x, y) | Kind | Class | Numbers / evidence | Suggestion |
|---|---|---|---|---|---|
| B1 | Pour edges at the board edge. Top: M1 (291.1, 16.5) a 143, t 2.7; M2 (536.5, 16.2) a 80, t 3.2; M5, M6, M19 (t 1.5). Corners: M4 (620.2, 48.1), E4 (587.9, 23.8), E5 (67.2, 19.9), E1 (25.9, 670.6) t 2.5. Right: E2 (627.3, 628.4) t 1.6, E3 (627.7, 558.8) t 1.5. Left: E6 (18.9, 555.3) t 4.3 (the rounded top corner of a finger), E14 (17.8, 583.5) and E19 (17.8, 614.3), t 1.5 | MISSING top, EXTRA elsewhere | doubtful (cause), no effect: the same pattern as F2 / F3 | Top edge ~2..3 mil higher on the photo, as on F.Cu. Left edge 16.8..17.5 raw at y 100..300 (matches 17.08), 17.7..18.4 raw at y 560..650 (`measure.py A edges B.Cu 8 Y 30 Y`). Right edge ~1.5 mil inside the file's 627.92. | none |
| B2 | M12 (141.0, 199.6) a 8.4, t 3.0: the GND web between the clearance ring of VDD via VU049 and the gap along TMS_SWDIO track TBM018 | MISSING | systematic: zone fill drops the sliver | The original has a continuous web 3.1..4.0 raw (~2.7..3.6) wide at y 196..203 (`measure.py A edges B.Cu 125 Y 155 Y`). In the file the pour is cut there over y ~197.6..201. The pour runs round the left side of the via, so no island is made and nothing is disconnected. | none |
| B3 | M3 (164.9, 690.5) a 31, t 4.0: L27.2 -> VL068 (VIN) | MISSING | systematic: teardrop not in the file (as F7) | The original's land corner runs to the via ring as a ~45-degree fillet, the same as on F.Cu at C1.2. | optional teardrops (as F7) |
| B4 | Track-via fillets: M20 (323.7, 232.7), M21 (206.4, 122.7); t 1.8..2.0 | MISSING | systematic (as F7) | — | none |
| B5 | Inside-corner fillets: M7 (226.7, 598.7), M8 (219.6, 572.4), M9 (244.9, 519.3), M10 (205.9, 495.7), M11 (56.5, 308.0), M14 (245.3, 495.9), M15 (354.8, 678.3), M16 (57.5, 297.2), M18 (245.3, 480.8), M22 (56.9, 336.5), M23 (118.2, 337.7), M24 (128.7, 338.1), M25 (599.7, 519.9); t 1.8..2.9 | MISSING | systematic: etch fillets | — | none |
| B6 | Thin edge offsets: M13 (118.3, 613.1) t 1.4; M17 (219.1, 565.4) t 1.5; E18 (139.9, 425.5) t 1.4; E21 (520.1, 83.5) t 1.5 | both | noise / registration | E21: track TBM018/9 (3.0 at y 82.0) reads centre 81.4..81.6, width 2.6..3.2 raw (`measure.py A cut B.Cu X 82 --angle 90`): 0.5 mil offset. | none |
| B7 | E7 (168.8, 658.0) a 34, t 3.3: the pour edge facing land L27.1 (VIN_LDO) | EXTRA | systematic | Photo pour edge 168.4..169.3 raw at y 652..662 (`measure.py A edges B.Cu 163 Y 180 Y`) vs ~167.9 in the file, plus a rounded pour corner at (169, 664). Gap ~6.8 in the file vs ~7.1..7.5 on the photo. | none |
| B8 | E13 (507.0, 158.7) a 24, t 2.0: the lower edge of land U5.6 | EXTRA | systematic, small | The U5 lands read 16.2..16.4 tall on the photo (`measure.py A rect B.Cu 501 150.33 --hint 33,17`, same at 200.33, raw minus 0.4) vs 17.5 in the file; widths 32.4..33.3 vs 33.5. That is ~0.6 mil per side, at the noise limit; no effect on a 50-mil-pitch land. | none (if exactness is wanted: height ~16.3) |
| B9 | E11 (406.3, 683.5) a 26, t 2.5: the top end of the finger land J3.1 | EXTRA | systematic: etch rounding + noise | Photo x 400.3..407.7, top 681.7 (`measure.py A rect B.Cu 404.6 697 --hint 8.5,33`) vs the file's x 400.48..408.68, top 680.26. The top corners are rounded on the photo; the width differs by < 1 mil. | none |
| B10 | Pour corners and clearance arcs: E8 (502.6, 696.1), E9 (374.4, 334.4), E10 (167.8, 620.9), E12 (91.9, 312.9), E15 (550.1, 29.5), E16 (477.6, 655.5), E17 (607.0, 652.8), E22 (472.4, 695.4), E23 (376.3, 405.1), E24 (209.7, 59.4); t 2.0..3.5 | EXTRA | systematic: zone-fill shape (as F11) | DRC clean. | none |
| B11 | Pour humps / cusps where two clearance outlines meet: E20 (375.4, 363.9), E25 (248.8, 27.6), E38 (481.5, 513.4), E39 (257.7, 518.7); t 3.5 | EXTRA | systematic: zone-fill shape | The original's gap edge is straight there; the file's small hump still keeps the rule clearance (DRC clean). | none |

### Counts

- **Real: 0** on either layer.
- **Doubtful: 2 groups, both with no effect on the board.**
  - F2 / B1: the pour edges along the top and bottom board edges read ~2 mil higher on the photos than in the
    files: F.Cu top x 190..558 at y ~14.5..16.1, bottom x 170..412 at y ~705..707; B.Cu top x 183..556. This is
    photo registration outside the via field, or a real ~2 mil shift of the original pour against the outline.
  - F3: the left pour edge on F.Cu at y 549..592 (x ~19.4 on the photo vs 17.08). Wear on the photo, or real.

## For the fab / the orchestrator

- The fab files have **no teardrops**. The original has small fillets at many track / land / via junctions. The
  biggest are C1.2 / L27.2 -> VL068 (VIN, 3..4 mil, both layers) and U2.F10 -> VU011. The narrowest place
  caused by this is the 4.8-mil-long, 3.0-mil link U2.K7 -> VU040 at (480, 176), which is ~6 mil wide on the
  original. Electrically none of this matters. KiCad teardrops would be the faithful option if wanted.
- B.Cu (141, 200): the zone fill removed a ~3-mil GND web that exists on the original. It is harmless (no
  island) and actually easier to make.
- Nothing else beyond the fab notes, which already list the 3-mil tracks and the 2-mil pour necks. The
  3.0-mil tracks match the photo (2.4 raw + 0.5 offset at (450, 177.8) on F.Cu).

## Verdict

- **F.Cu**: the fab file matches the original. None of the remaining differences matters. They are:
  - photo artefacts: copper ground through at the left edge around (17..47, 354..419), shown complete under the
    mask on F.Mask; residue between two vias at (120..130, 651); a smear on U2.A1; a chip on the H1 ring;
  - systematic differences: etch fillets and teardrops on the original, and rounded corners, arcs and cusps of
    KiCad's zone fill;
  - 1..3-mil pour-to-outline offsets along the board edges.
- **B.Cu**: the fab file matches the original. None of the remaining differences matters. They are:
  - systematic differences of the same kinds as on F.Cu (fillets and teardrops, zone-fill corners and cusps,
    a ~3-mil GND web at (141, 200) dropped by the zone fill);
  - 1..3-mil pour-to-outline offsets along the board edges;
  - U5 lands ~1 mil taller in the file than on the photo (at the noise limit).
