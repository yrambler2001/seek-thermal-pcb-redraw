# Board B, step 6c batch 1: F.Cu pours, box x 900-1384, y 0-473 -- review 1 (reviewer rfe)

Independent review of the frozen build `rfx` against the F.Cu photo (photos and drawing only: `view.py`, `items.py`,
`measure.py`, `trackcheck.py`, `zonecheck.py`). All numbers are design values (F.Cu offset applied: width = raw - 0.2,
gap = raw + 0.2) unless marked raw. Crops: `work/B/views/rfe/`.

**Summary: 3 wrong, 1 doubtful, the rest ok.** Connectivity is right everywhere (trackcheck: 12 groups joined, 0 open,
0 EXTRA JOIN, 0 loose). The pours follow the photo closely; zonecheck over the box: 9 MISSING (212 mil^2) and 24 EXTRA
(209 mil^2) blobs, all explained below. No new pocket without a cause.

## Wrong

### W1. The neck at x ~1246.6 between VE034 and H3 (g17's only link between its right half and its S / W half)
- Photo (crop `neck1246.png`, `neck1246_bare.png`): copper neck **4.5 wide at y 390** (`cut F.Cu 1246.6 390 --angle 0`:
  4.70 raw), **4.58 at y 386, 3.86 at y 394**; edges from `cut --dark --len 12` at y 390: x **1244.45** and **1248.68**
  (neck 4.2-4.5).
- Photo gaps: **VE034 E side 6.66** (dark 6.46 raw, ring edge 1237.9 raw), **7.15 from the drawn ring** (1237.3);
  **H3 W side 7.34** (dark 7.14 raw at y 389.5), **7.27 from the drawn ring** (1255.95). H3's other sides are near the
  rule: N 8.51, NE 8.52, SW 8.51, WNW 8.09, NW 7.58 (`cut --dark` radial at those angles).
- Drawing: the rules (8.4 to the via ring and to H3's ring) leave **1.77** (fill edges ~1245.7 / ~1247.5). It still
  joins (trackcheck), but it is the only link of half of g17 (VE035, VE036, VCE035, VCW031, VCE032, U5.4, VCE025 ...)
  and 2.7 narrower than the photo; zonecheck MISSING (1248.5, 389.3) 12.3 + (1245.1, 389.4) 8.9 mil^2 on both sides.
- **Suggested change (A, recommended, "small joins as tracks"):** a GND track **w 4.3 at x 1246.55 from (1246.55, 381)
  to (1246.55, 399)** (no teardrops). It lies inside the photo's copper over its whole length (the photo edges, with
  the photo's 7.0-7.3 gaps, are at x ~1240.8 / ~1249.4 at y 380 and 400) and keeps 7.1 from VE034's ring and 7.25 from
  H3's ring. **(B)** zone-specific local rules for ZFE01: to VE034 **7.0**, to H3.1 **7.3** (neck ~4.35); but the H3
  value moves H3's whole anti-pad 1.1 inward (its N / NE / SW sides read 8.5 on the photo), so (A) is cleaner.

### W2. VE031's NW quadrant and the J6 keep-out's SW corner (zonecheck MISSING (1136.6, 355.3), 94.9 mil^2)
- Photo (crops `j6sw.png`, `ve031nw_bare.png`): copper reaches VE031's ring in its **NW quadrant** (from ~215 deg to
  ~245 deg, measured from +x, y down); only a small dark blob of the relief remains there (x 1129.5-1134, y 356-361,
  ~15 mil^2). The **J6 field's SW corner is rounded**: its left edge leaves x 1136.4 at y ~344-347 (`cut --dark` at
  y 340 / 344 / 347: 1136.44 / 1136.40 / 1136.60 raw) and runs through (1137.6, 350), (1140.4, 353) to (1145.5, 355.8)
  (vertical light cuts at x 1138 / 1141 / 1145.5: copper from y 350.6 / 353.4 / 355.8): an arc of **r ~11.5 about
  (1147.75, 344.3)**. The NW corner of the field is square (edge 1136.5 already at y 115; r <= 2-3). VE031's ring top
  touches the field bottom (photo 355.8). Spokes W / S / E: 6.53 / 6.72 / 6.14.
- Drawing: square keep-out corner at (1136.25, 355.78) and VE031's N relief piece running from the W spoke over N to
  the E spoke, so the whole NW quadrant is bare.
- **Suggested change:** (1) round the J6 keep-out's SW corner, **r 11.5, tangent at (1136.25, 344.3) and (1147.75,
  355.78)**; (2) drop the NW part of VE031's N relief piece: let the piece start at ~245 deg (where it meets the rounded
  field edge) instead of at the W spoke; the blob at (1131.7, 358.5) may be left out (15 mil^2) or kept as a short
  piece 195-215 deg. Spokes W / S / E stay. (Answer to the brief's point: yes, the NW corner is copper on the photo.)

### W3. The VBUS link VE008 - J6.1 (TFE011): a pour piece, not a track
- Photo (crop `vbus.png`): top edge straight at **y 130.2-130.4** (x 1124-1147); bottom edge **146.5 (x 1124), 143.45
  (1128), 140.9 (1132), 139.3 (1136), 138.4 (1140-1144)** (vertical `cut` light at those x); width 8.1-8.4 inside the J6
  field, flaring to 13.3 at x 1128 into VE008's ring. The GND pour keeps **8.3-8.5 above** it (`cut --dark` at x 1124 /
  1130: 8.31 / 8.12 raw; pour edge y 121.9) and **9.5-10.3 below** (x 1128-1135) -- the land / zone value 8.4, not the
  track rule 6.89. VE008's own anti-pad does not reach there (its top at x 1124 is y 127.3).
- Drawing: track 7.48 at y 133.91 + a via teardrop; the pour keeps 6.89 from the track: **EXTRA (1126.3, 123.4) 35.2
  mil^2** (pour edge at 123.3 vs the photo's 121.9), **EXTRA (1134.2, 147.7) 23.2 mil^2**, **MISSING (1130.1, 140.5)
  47.1 mil^2** (the photo's flare under the link).
- **Suggested change:** a small **VBUS zone** over the part of the link outside the J6 keep-out, outlined to the photo:
  (1121.0, 131.5), (1124.0, 130.3), (1136.25, 130.3), (1136.25, 139.2), (1132.0, 140.9), (1128.0, 143.4), (1124.0, 146.5),
  (1117.1, 141.9) (VE008's centre); pour_zone_F 8.4 then puts the GND edge at ~121.9 above (photo 121.9) and ~149-151
  below (photo 148.8-150.8; at x 1128 VE008's anti-pad 153.8 = photo 153.7). Keep TFE011 for the part inside the
  keep-out (no pour there). For the track owner: the photo's link inside the field is 8.1-8.4 wide vs 7.48 drawn.

## Doubtful

### D1. The top side y 23.3 reads ~0.4 lower in this box (tilted)
- `edgeline F.Cu ... --angle 90 --thr 155` (design): x 935 **24.01**, 970 **23.88**, 1020 **23.79**, 1070 **23.83**, 1115
  **23.71**, 1150 **23.68**, 1180 **23.54**, 1267 **23.39** (rms 0.02-0.09); mean 23.73, a ~0.12 deg tilt (rising
  toward the east). Off the drawn 23.3 by 0.4-0.7 over x 935-1150 (the drawn copper runs that much above the photo's;
  below zonecheck's 1-mil tolerance).
- The side is one straight line by the user's rule, decided over the whole top run; if rfw / rfc read the top side near
  23.3, this is the photo's edge tilt and the line stays; if they also read ~23.6-23.8, the decided value is ~0.4 high.
  For the orchestrator with the other two reviews.

## Ok (checked and found right)

- **trackcheck** (`--box 900 0 1384 473`): 12 groups joined, 0 open, 0 EXTRA JOIN, 0 loose; the isolated islands
  (VE020, VE029, VCE015) stay alone.
- **Sides**: right x 1355.39: photo 1355.24-1355.44 at y 180 / 222 / 298 / 340 (rms <= 0.1). Bottom y 440.29: photo
  440.56 / 440.51 / 440.59 / 440.73 at x 925 / 980 / 1125 / 1177 (+0.2-0.45, within 0.5). Corners at H2 / H3: no copper in
  the board corners on the photo; the drawing has none either (the corner pieces outside H2's / H3's clearances are
  islands and are removed) (`cornerTR.png`, `cornerBR.png`).
- **J6 keep-out**: top 111.04-111.08, bottom 355.79-355.90, right 1236.74-1236.81, left ~1136.3-1136.5 (photo) vs the
  drawn 111.06 / 355.78 / 1236.87 / 1136.25; only the SW corner differs (W2).
- **J2's box**: top gaps to J2.1 / J2.4 / J2.5 7.16 / 7.01 / 6.71 (rule 7.18), E side ~7.3; the MP tabs: J2.MP E 8.77,
  N 8.28 (rule 8.4) (`j2.png`).
- **Rule-made edges, samples**: to tracks 6.78 (bottom strip, x 1150), 6.82 (g38's bottom, x 1150), 6.42 (right pour W
  of the DM track, y 260) vs 6.89; via anti-pads r 16.0-16.2 (VE002, VE003, VE004, VE006, VE007, VE026) vs 16.15;
  FID3 8.05-8.6 (anti-pad r 22.0 vs 22.12); H3 8.5 on its free sides.
- **Via joins**, spoke sets as the photo, spoke widths (design, mid-gap cuts) 5.5-6.7 round the 5.91 standard, relief
  outer radius 17.9-18.2 (VE005, VE011, VE013, VE021) vs 18.15: VE001 E / W (6.16 / 5.88); VE005 W / S (E blocked by
  VE006's anti-pad, as the photo); VE010 N / S / W; VE011 W / E / S; VE012 S (6.14); VE013 N / E / S; VE014 N / W / S;
  VE018 N / W; VE020 E (6.34); VE021 N / S / W; VE022 N / S; VE029 W; VE031 W / S / E (plus W2); VE035 N / W / S; VE036 E
  / W (5.82 / 5.82); VCE001 W / E / S; VCE015 S (5.79); VCE016 S (5.97). Isolated vias in closed anti-pads as the photo:
  VE002 / 003 / 004 / 006 / 007 / 009, VE016 / 019 (J6 field), VE024-027 / VE032 (in g38).
- **Necks**: below VE004 photo 5.81 vs drawn 5.61; H2-VE009 12.98 vs ~12.3; x ~1053 under VE005's relief 9.5 vs ~8.8;
  (1078-1088, 131-141) 14.42 (cut at -45 deg) vs 14.8; the diagonal strip (1241-1298, 316-372) 4.6-4.7 vs ~4.2 (H3's
  NW gap reads 7.6-7.9 there), 7.45 at the tongue (1276, 335); **N2** (1114.4, 239.8): photo 1.13 at its narrowest
  (`cut --angle 40`: 1.58 / 1.33 / 2.03 / 2.69 raw along it), drawn ~1.0-1.2, fill present (`n2fill.png`). All join.
- **Pieces**: g38 (x 1060-1205, y 280-398) with its arm to VCE016 (`g38.png`, `g38arm.png`), VE020's island (E spoke
  only), VE029's wedge (`ve029.png`), VCE015's piece (`vce015.png`), VE011's pour (`ve011_fill.png`), the right pour
  round H2 / H3 (`rightTop.png`, `rightMid.png`), the bottom strip and VE035's / VE036's pours (`bottomW.png`,
  `bottomE.png`): edges on the photo's.
- **zonecheck blobs not covered by W1-W3** (all small, no pour change):
  - EXTRA (1247.4, 64.8) 14.4 and (1246.7, 78.8) 10.7 mil^2: two thin wedge tips (<= 3 wide, ~7 long) between FID3's and
    H2's clearances; the rules leave the two circles 0.39 apart where the photo's dark gaps merge over y 61-81. Rule-made,
    faint at 1x (`fid3h2.png`): leave.
  - EXTRA (1003.4, 172.6) 9.3, (1005.4, 214.5) 9.1: J2's box corners; (1036.5, 217.4) 8.1: the pour corner NE of J2.MP;
    (1113.0, 283.0) 9.1, (1134.8, 282.8) 9.1: g38's top corners by the J2.4 trace / the VE023 - J6.4 link (photo gap
    7.25 vs 6.89); (917.5, 24.6) 6.2: VCE001's relief meeting the top side; (1354.8, 100.3) 6.1: H2's clearance meeting
    the right side: corner roundings, faint.
  - EXTRA at x 1147.5-1150.8 (y 175 / 191 / 225 / 240 / 274 / 290 / 323 / 339), (1223.5, 338.8), (1223.8, 191.2), (927.7 /
    956.7 / 967.0, ~212.6): land ends / corners of J6 and J2 (step 3 lands, not pours).
  - MISSING (1225.3, 400.4) 16.3 and (1208.1, 380.5) 11.4: the DM track's broad curved junction into VE034 from below and
    the DP track's junction at VE033; (1091.7, 224.4) 10.0: the DP track into VE017; (1136.8, 278.2) 6.6, (1117.9, 275.7)
    4.1: VE023's track junctions -- tracks / teardrops (not this review; for their owners).
- **New pockets without a cause**: none in this box.
