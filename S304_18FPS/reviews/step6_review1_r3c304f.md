# S304_full step 6 (S3c) review 1 -- reviewer r3c304f, 2026-12-02

Independent review of the frozen build `--work s3c` (pours, reliefs, keep-outs, teardrops, the supposed In1 plane)
against the photos, by the common S3c brief. Units mil, board coordinates (top view). Crops in
`work/S304_full/views/r3c304f/`. Helper scripts only batch `measure.py` cuts / edges at chosen points or read the
drawn fill polygons of the build (no copper extraction from the photos).

Reading rules used: B.Cu (sanded) offset 0; F.Cu bare cream / gold areas (the bond-land window, the die strip, the
cream fields) offset 0; F.Cu masked areas judged on `--fill` crops (the white mask rim lies outside the copper; at the
top edge, where masked and cream pour meet on one line, the rim's outer edge = the cream edge within 0.2) and with
the survey's `--thr 95` envelope (-2.33) for traces.

## Summary

| class | F.Cu | B.Cu | both outer | In1 | total |
|---|---|---|---|---|---|
| wrong | 1 (W3) | 6 (W1, W2, W5, W6, W7 minor, W8 minor) | 1 (W4, H2's rule) | 0 | 8 |
| doubtful | 1 (D2) | 1 (D1) | - | 2 (D3, D4) | 4 |

The most important: **W2** (the cap-column GND strip bulges into the gap between every cap row), **W3** (the die strip
is only ~2.7 wide beside the GND bars and below U3.1 on the photo: the window keep-out must step out there), **W1**
(U2's lands 1 / 4 clear 8.9 on the photo, drawn 7.4), **W5 / W6** (flares too narrow or missing: the via-to-cap links
and R2's +2V8 column).

## Wrong

### W1 -- B.Cu, U2.1 / U2.4 (+2V8 / VIN) to the GND pour on their left: 8.9 on the photo, drawn 7.4
- Photo (`measure.py cut B.Cu` light plateaus at x 562-594): pour edge 571.92 / 571.75 (y 70 / 76, U2.1), 571.72 /
  571.78 (y 108 / 116, U2.4); land edges 580.64 / 580.50 / 580.73 / 580.82 (drawn 580.575: the lands sit right).
  Gaps **8.72 / 8.75 / 9.01 / 9.04, mean 8.88**; dark-plateau cuts at x 575 agree (8.76 / 8.55 / 9.05 / 8.84).
- Drawing: the GND fill edge at x 572.8-573.2 (y 64-122): gap 7.4 (`pour_pad_B`). zonecheck B.Cu: EXTRA (573.2, 78.4)
  36.6 mil^2 and (573.1, 109.3) 35.6 mil^2, thick 1.8. Crops `B_U2left.png`, `B_U2_fill.png`.
- Other SMD lands fit 7.4: L3's columns 7.66 / 6.73 (mean 7.2, 8 cuts at y 354.8-413.8), C9.1 7.98 / 7.51. So this is
  U2's own value (the X2SON lands), not the SMD rule.
- **Change**: add a B.Cu rule after `pour_pad_B`: `(rule "pour_pad_U2_B" (layer "B.Cu") (condition "A.Type == 'Zone' &&
  B.Type == 'Pad' && B.memberOfFootprint('U2')") (constraint clearance (min 0.2256mm)))` (8.88 mil). U2.2 / U2.5 are
  GND (same net, unaffected); check U2.3's side after the refill.

### W2 -- B.Cu, the cap-column GND strip x ~130 (y ~283-493): drawn bulges into the gap between the cap rows
- Photo: the strip's left edge is a straight line at **x 127.9** (cuts every 5 mil, y 285-495: 127.3-128.3, n 40;
  three small bumps 126.2 at y 315, 125.7-125.9 at y 350-352, 124.6 at y 387); right edge 131.0-131.4. Width 2.65-3.89
  (median ~3.2, as the survey's N304-2).
- Drawing: at the cap rows the edge is set by the C*.1 land rule (128.1-128.4, fine), but between the rows the fill runs
  out to the VCC strips' track rule or the land-corner arcs: left edge **123.6 (y 315, 387), 125.1 / 124.6 (y 420 /
  425), 126.9 / 125.7 (y 455 / 460), 126.0 (y 490), 125.5 (y 348)** -> the strip reads 4.6-7.5 wide there instead of
  ~3.2. zonecheck B.Cu: EXTRA (126.1, 315.6), (125.9, 348.6), (126.2, 387.1), (126.0, 420.2), (126.2, 458.1),
  (125.6, 491.1), (126.2, 283.0): 9-15 mil^2 each, thick 1.8-2.5. Crops `B_capneck_C1C2.png`, `B_strip2_pair.png`,
  `X_col_B.png`.
- **Change**: make the strip's left side a free edge at x 127.9: a B.Cu rule area (copper pour not allowed; tracks,
  vias, pads allowed) x 121.0-127.9, y 286-488 (between the C1.1 and C6.1 rows; it only removes GND fill: the C*.1
  lands end at 120.83, their teardrops at x <= 119.4, and the fill already stops at 128.1-128.4 at the land rows).
  Alternatively the same step in ZB01's outline.

### W3 -- F.Cu, the die strip (GND, x ~292.6-298) is narrow beside the GND bars and below U3.1: the window keep-out
must step out there
- Photo (bare cream, offset 0): the strip's left edge is at **292.4-292.7** on the wide parts (y 191.4-212.2 and
  255.4-391; cut x 285-301: width 5.85-6.28 at y 198 / 207 / 262 / 270 / 284 / 313 / 340 / 360 / 388), but at
  **294.5-294.9** for **y 212.2-255.4** (between and beside the U3.20 / U3.18 bars: widths 2.06 / 2.35 at y 217 / 236;
  dark from the window to 294.5-294.6 at y 220 / 230) and for **y 391-415.4** (U3.1: widths 2.14 / 3.11 at y 398 /
  407; U3.1's right pocket dark from 279.5 to **294.7**, y 405.4-**415.4**). Edge sample along x 293.3: light
  191.4-212.2, dark 212.2-221.0, bar 221.0-227.0, dark 227.0-240.1, bar 240.1-245.8, dark 245.8-255.4, light 255.4-391.0;
  dark 393.9-400.6, bar 400.6-406.2, pocket 406.2-414.9.
- Drawing: the window keep-out ZF03 (no net, F.Cu) has its right edge at x 291.8 all the way (y 150-414.3), so the GND
  fill (ZF01 + the supposed die pad ZF02) is a full 5.8-wide strip from 291.8 everywhere, and U3.1's pocket ends at x
  291.8 / y 414.3. zonecheck F.Cu `--offset 0 --box 255 150 300 425`: EXTRA (293.6, 216.9), (293.6, 233.7),
  (293.6, 250.9), (293.6, 397.3), (291.5, 411.9), 18-36 mil^2 each, thick 2.7-3.0. Crops `F_bond_top.png`,
  `F_bond_bot.png`, `F_U3_1.png`, `zc_F_window.png`.
- The thin bright lines from each land's end to the strip (zonecheck MISSING x 284-292 at every land row, thick
  1.8-2.0) are the gold bond wires, not copper: no change.
- **Change** (ZF03's outline, F.Cu): right edge at x **294.6** for y **212.2-255.4** and for y **391.0-415.4**; bottom
  edge of that lower part at y **415.4** (x 279.4-294.6); the rest as drawn. The GND bars TF018 / TF019 / TF020 stay
  tracks across the window (they end at x 295.6, inside the remaining strip). The strip there is x 294.6-297.6 + ZF02:
  above F.Cu's min width 2.5.

### W4 -- H2 (no-net plated hole, land d 80.3) pour clearance: 7.5 on both faces, drawn 8.55 (F) / 8.25 (B)
- Photo F.Cu (bare cream side, offset 0; rays every 15 deg, `measure.py edges`): land edge r 40.1-40.5, pour edge r
  47.2-47.8 -> **gap 7.4-7.5 (n 15)**, the drafter's 7.45. B.Cu: pour edge r 47.2-48.0 (median ~47.7) from the drawn
  land r 40.15 -> **~7.55** (the sanded land edge itself scatters 39.2-40.9).
- Drawing: fill radius 48.68-48.75 on F (gap 8.55, `pour_pad_F` 8.5), 48.38-48.43 on B (gap 8.25, `pour_round_B`
  8.2). Crop `F_H2.png`.
- F's 8.5 comes from the die strip (U3's land ends to the strip, bare, correct there); TH1 / TH2 on F read 7.4-7.5 raw at
  the masked rim's far edge, which fits 8.5 within the masked-reading uncertainty, so only H2 differs. The user's 5a
  allows a second value where the object types disagree.
- **Change**: one H2 rule on both outer layers: `(rule "pour_H2_outer" (layer outer) (condition "A.Type == 'Zone' &&
  B.memberOfFootprint('H2')") (constraint clearance (min 0.1905mm)))` (7.5), placed last; drop `H2` from
  `pour_round_B`'s condition (TP lands keep 8.2: TP2 8.2, TP3 / TP4 / TP14 7.8-8.2, TP1 8.1-8.3).

### W5 -- B.Cu, the three via-to-cap links V034 -> C2.1, V048 -> C4.1, V058 -> C6.1: the waist reads ~11, drawn 9.3
- Photo (cuts across the 2.4-mil link from the land edge x 101.7-101.9 to the left, offset 0): at d 0.5 / 1 / 2 / 3 / 4
  mil: C2.1 13.26 / 12.84 / 11.43 / **10.91** / 11.26; C4.1 13.46 / 11.99 / 11.39 / **11.00** / 11.15; C6.1 13.63 /
  12.75 / 10.91 / **11.34** / 11.61; from V034's ring edge (x 99.45) to the right 11.24 / 11.48 / 12.65 / 12.84.
- Drawing: tracks w 8.66 (TB057 / TB060 / TB063) with the via class teardrop (max width 0.2667 mm = 10.5) and the cap
  pads' class: 12.31 / 11.17 / 9.91 / **9.31-9.38** / 9.89-10.03 at the same cuts (1.2-2.0 narrower at d 1-4). The cap
  pads' other junctions (C1.1 / C5.1 / C7.1 downwards: e.g. C1.1 12.31 / 11.17 / 9.91 / 9.25 drawn vs 11.94 / 11.10 /
  9.95 / 9.45 photo) fit. Crop `B_neck_V048C4.png`.
- **Change**: the whole 2.4-mil link is flare: give these three links the photo waist, either as three small B.Cu zones
  (nets CAM_VCC21 / CAM_VCC19 / CAM_VCC2) from the via ring to the land, sides at via y +- 5.6 (waist 11.2) between x 96
  and 102, or a via teardrop class on V034 / V048 / V058 with max width 0.33 mm (13 mil). The vias' other junctions
  (V034 down, V033, V056: drawn 7.84 / 7.61 / 7.24 vs photo 8.1 / 7.9 / 7.2) need no change.

### W6 -- B.Cu, R2's +2V8 column (TB065, x 36.45, R2.4 -> R2.1): the photo flares into every land, the drawing has none
- Photo (cuts across the 6.69 run, offset 0), from R2.3's bottom edge (y 389.4) down: 13.44 / 10.11 / 8.54 / 7.52 / 7.40
  / 6.68 at d 0.5 / 1 / 2 / 3 / 4 / 5.5; from R2.2's bottom (409.08): 12.38 / 10.14 / 8.37 / 7.41 / 6.95 / 6.86, then
  widening again into R2.1 (8.03 / 9.52 at 3.3 / 1.8 mil from it); from R2.4's bottom (369.89): 9.17 / 7.83 / 6.75 /
  6.46. The waists (6.4-6.9) fit the 6.69 track. Crop `B_R2.png` (an hourglass between each pair of lands).
- Drawing: one straight 6.69 track through the lands: KiCad adds no teardrop where a track runs through a pad.
- **Change**: split TB065 into R2.4 -> R2.3 -> R2.2 -> R2.1 (each piece ending on the land centres) and give R2.1-R2.4
  a teardrop class matching the profile: max length 0.1016 mm (4), max width 0.3556 mm (14), best length / width ratio
  1, curved (the rect class 0.1905 mm max width cannot widen a 6.69 track). Or, if the class is not wanted, small
  +2V8 zones at the four junctions at the photo profile above.

### W7 -- B.Cu, the U2.2 neck (N304-1, x 618.4-621.9, y ~84): drawn 2.8 thick, photo 1.0-1.7 (minor)
- Photo (cuts along y at x 619 / 620 / 621): copper 83.59-84.60 (**1.01**), 83.55-85.25 (1.70), 83.00-86.50 (3.51).
- Drawing: ZB01's notch above the neck has its bottom edge at y **82.0** (points (621.90, 82.00), (618.40, 82.00)); the
  pocket below has its top at 84.8: neck 82.0-84.8 = 2.8 (x 619), 3.2 (x 620). The intended min width 1.0 does not take
  effect because the outline makes it 2.8.
- **Change**: move the notch's bottom edge from y 82.0 to **y 83.5** between x 618.4 and 621.9 (neck 1.3, the survey's
  design ~1.3; min_width 1.0 keeps it). Re-check trackcheck (the neck joins nothing new: U2.2 is joined to U2.5 anyway).

### W8 -- B.Cu, the GND finger between C4.1 and C7.1 (y ~422.7, x ~90-103): drawn 2.7-8 wide, photo 1.3-4.4 (minor)
- Photo (cuts along y at x 94 / 97 / 100 / 103): copper 421.5-425.9 / 422.1-423.6 / 421.9-423.2 / 422.0-423.4.
- Drawing: 421.21-429.27 / 420.52-425.99 / 421.19-424.34 / 421.39-424.06 (the two lands' 7.4 clearances; at x 94 the
  CAM_VCC2 diagonal's). zonecheck B.Cu EXTRA (96.8, 425.8) 22.9 mil^2, thick 2.7.
- **Change**: a B.Cu rule area (copper pour not allowed) x 90-103, y 423.6-430 below the finger (it touches no other
  zone: C7.1's teardrops start at x 103.3, V058's at y 461.5). The finger's top edge (drawn 421.2-421.4 vs photo
  421.9-422.1) may stay.

## Doubtful

- **D1 (B.Cu) P3.8's left end (MCLK), (571.5-577, 272-280.5)**: the photo shows a land-height blob ~5 mil left of the
  drawn land end (577.09) where the MCLK diagonal joins (zonecheck MISSING (573.8, 275.8) 19.8 mil^2, thick 3.2; cuts at
  1-3 mil from the land end 6.15 / 5.83 / 7.63 vs drawn 4.97 / none); P3's other left-column lands (P3.20) end at 577 and
  their flares fit. A broad joint or a longer land: if wanted, an MCLK zone x 572-577.1, y 273.1-280.4 with a round left
  end. Crop `B_P38.png`.
- **D2 (F.Cu) why the die strip narrows (W3)**: the narrow stretches sit exactly beside the GND bars and U3.1; the
  missing part reads like the window's bare laminate (levels 83-90), not like epoxy over copper, so W3 copies it; if
  the orchestrator knows the die-attach fillet covers the strip there, W3 falls away.
- **D3 (In1) the cap column x ~150-185, y 285-490**: the X-ray is black there (F and B cleared) while In1 has copper
  (V026 / V035 / V043 / V049 / V055 / V059 joined solid). Whether a single plane layer would show as grey at this
  exposure cannot be told (no region with In1 alone to calibrate): left as drawn. Crops `X_col_F.png`, `X_col_B.png`,
  `X_left.png`.
- **D4 (In1) H2 / H1 / H3**: H2's In1 anti-pad r 45.3 vs the X-ray's dark ring to r 48.3 (the outer layers' clearance
  r 48.4-48.7 hides In1 there); H1 / H3 show a grey ring at r ~55-65 / ~41-46 on the X-ray while F and B are solid
  around them (crops `X_H1.png`, `H1_B.png`): most likely the X-ray's sharpening halo around plated holes, not an In1
  clearance. Left as drawn.

## Checked and found right

- **Pull-backs** (`measure.py edgeline`, 3-5 segments per side, 12-40 points each): top B 19.47-19.71, F 19.54-19.61
  (drawn 19.55); left F 25.94 / 25.94 / 26.10, B 25.99 (y 85-200) / 26.70 / 26.71 (lower two thirds; a 0.1-deg photo
  tilt, mean 26.4 vs drawn 26.0, inside the one-pull-back-per-side rule); right B 709.65 / 708.03 (P3 field, poor fit)
  / 708.80, F 709.23 / 709.06 / 709.45 (drawn 709.06); bottom B 619.32 / 619.78 / 620.64, F 619.63 / 619.80 / 620.45
  (tilt 0.2 deg, mean 620.0-620.05 vs drawn 620.27). Straight sides parallel to the outline.
- **Corner arcs** (rays from the drawn centres, 7 per corner): TL r 56.7 (B -0.19..+0.19, F -0.36..+0.44), TR 54.9
  (-0.34..+0.09; one ray hits V004's relief), BR 55.9 (B -0.53..+0.43, F +0.05..+0.44), BL 60.4 (-0.78..+0.91).
- **B.Cu rules**: pour-track 8.0 (photo 7.81-8.16 under CAM_DATA7, x 300-430, n 4); pour-via S 8.6 (V033 8.18, V056
  8.26, V062 8.45, V051 8.61, V067 8.45: mean 8.39; V057 9.42 and V010 / V013 as the survey); pour-SMD land 7.4 (L3 7.2
  mean, C9.1 7.5-8.0; U2 is W1); pour-round land 8.2 (TP2 8.2, TP3 / TP4 / TP14 7.8-8.2, TP1 8.1-8.3, TP17 8.9); TH2 /
  TH1 in the FLAG zones: GND clearance r 38.83 drawn vs 38.19 / 38.95 photo; ZB02 / ZB03 necks (TP2 -> TH2: photo 6.81-
  7.09 wide, drawn ~6.9; gaps to GND 7.6-8.0 vs zone-zone 8.5, within 1).
- **B.Cu reliefs**: relief outer radius S drawn 18.84 vs photo 18.86-19.23 (V007, V025, V054), L 19.74 vs 19.51-20.22
  (V011, V021, V061, V064); spokes photo 4.14-5.58 (n 16, mean ~4.6, flaring) vs drawn ~4.4; spoke directions and
  counts match on all 24 GND relief vias in the montages `B_reliefs1-3.png` (incl. V021's 3 spokes, the 1-spoke /
  side-neck vias of the cap column and V054's 2-piece keep-out).
- **B.Cu areas**: the dead-end finger between R5.2 and C3.2 (photo 1.30-1.61 wide at x 666.6-666.8, y 105-120; drawn
  1.78): kept, fits. The U2 strip C9.1 - V005 - U2.1 (photo 11.6-16.5 into C9.1, 9.1-9.3 at the via) and its flares
  fit within ~1 (`B_neck_C9V005.png`). The FLAG+ / FLAG- keyholes ZB02 / ZB03 follow the photo.
- **F.Cu** (masked, judged on the crops): the fan's channels (`F_fan1-4.png`), the via clearances and the reliefs
  (`F_reliefs1.png` vs `_bare`: spoke counts / directions on V004, V014, V015, V018, V024, V052, V053, V054, V061 as the
  photo; relief outer edge with the +1.4 rim correction 18.5-19.1 S / 18.6-20.0 L vs drawn 18.84 / 19.74), the TH1 / TH2
  clearances (r 38.88 drawn; the inner ring at r 34-35.7 is the mask opening), the cream fields (zonecheck `--offset 0`
  in the cream boxes: no MISSING / EXTRA over a few mil^2 except the corner remnants of the routed edge), the BR corner
  arc on the cream (`F_BRcorner.png`). Pour-to-track at the U3_4 channel: drawn edge on the rim's far edge (the
  top-edge calibration), gap 8.13 vs drawn 8.02.
- **F.Cu bond window**: the keep-out's left / bottom-left outline follows the mask / cream boundary (`F_win_BL_outline.png`);
  the U3.1 stem (photo 4.79 / 4.39 / 4.56, drawn 4.33) and the GND bars (photo 3.91 / 3.84 / 4.16, drawn 3.94) fit; the
  die strip's top starts at y 191.4 on the photo, where H2's clearance arc cuts the drawn fill (191.6). The supposed
  die pad ZF02 joins the strip, the GND fingers 1 / 18 / 20 and the pour.
- **Teardrops** (cuts at 0.5 / 1 / 2 / 3 / 4-5 mil from the land / ring edge): B.Cu vias V022 / V029 / V041 / V019 / V036
  / V044 within 0.3 (V044 +0.6-0.9 at 0.5-1); F.Cu vias V012 / V020 / V041 / V051 within ~0.5 (V012 +0.6-0.9 near the
  ring); round TP lands TP4 / TP9 / TP10 / TP11 / TP12 within ~0.4 (TP3's right side reads 0.6-1 narrower than drawn);
  P3 rect lands P3.1 / 5 / 9 / 13 / 17 / 20 / 21 / 16 within ~0.4; the cap pads' class on C1.1 / C5.1 / C7.1 fits.
  **Bond lands have no teardrop, as the photo** (U3.6 / U3.13 / U3.10 / U3.16: 3.8 / 3.5 / 3.1 / 3.0 at 0.5-3 mil on a
  2.96 trace: the land corner, no flare).
- **In1** (over the X-ray, `X_whole_In1.png`): plane edge = the outer pull-backs; anti-pads S d 32.7 vs the X-ray's dark
  discs r 16.1-17.0 at V056 / V033 / V067 / V009; TH1 / TH2 anti-pads r 38.36 vs X-ray 38.2 / 38.8; the GND relief vias
  show the relief lobes on the X-ray where In1 has them; the island channels (FPA_EN V008 -> V030 `X_fpaen.png`, FLAG+ /
  FLAG-) follow the X-ray's white traces with dark borders; the field vias (V001-V003, V060, V063, V065, V066), H1 and
  H3 look joined. In2 has no pour (only teardrops).
- **Joins**: `trackcheck.py` F.Cu 18 groups joined, B.Cu 46 joined, 0 open / extra / loose; `innercheck.py` 13 numbers
  joined, numbers 3 (V057) and 9 (V067) one member each, 0 EXTRA JOIN; the "same-net" pieces (H1, H3, the 7 field vias)
  look joined on the X-ray.
- **DRC**: 1 via_dangling (V057, U3_4: the known single numbered via), 0 unconnected, no clearance item.
- **Brief's flagged points**: H2 on F -> W4 (7.5 on both faces); two B rules for round / SMD lands -> right (8.2 / 7.4
  fit TP / L3 lands; U2 is W1); the dead-end GND finger R5.2 / C3.2 -> right; no teardrops on R2's column -> W6.
