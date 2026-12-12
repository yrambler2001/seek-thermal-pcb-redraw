# Step 6c review 1 -- B.Cu pours (reviewer rzb)

Independent review of the B.Cu pours (zones ZB01-ZB16, relief keep-outs JB01-JB47) against the bottom copper
photo (3BottomNoMask). Seen: the photos and the shared build only (view, items, measure, zonecheck, trackcheck).
Decision files, joins files, the drafters' reports, the step 6a surveys and the netlist readings were not opened.
B.Cu tracks (step 5) are not reviewed here; land sizes (step 3) only where they move a pour edge.

Reading offset used throughout (B.Cu): copper reads 0.4 wider, so a copper width corrected = raw - 0.4, a gap /
pocket corrected = raw + 0.4, a single copper edge sits 0.2 further out than read. "raw" = measure.py reading,
"corr" = corrected. Noise ~0.3-0.5 mil. "drawn" values come from the KiCad fill as read back (same cut lines).

## Summary

| class | count | items |
|---|---|---|
| wrong | 9 | W1 L27.1 top-right pour edge (59 mil^2); W2 C2.1/C2.2 fill finger 6.4 mil too long; W3 VL048 / VL049 relief pockets cut the copper border along U4.7; W4 C19.2 thin S spoke missing; W5 six free-edge spots where the fill runs 1.6-4.8 mil closer to other-net items than the photo; W6 missing 3.1-mil neck at (141, 199.6); W7 ZB12 (R9.1-VU004 neck) left edge 1.5-1.8 off; W8 bottom-right corner jog / arc 0.6-1.2 out; W9 U4.6 W spoke 1.4 off-centre |
| doubtful | 2 | D1 top-left corner arc not concentric on the photo (jagged edge), up to 2.1 mil; D2 pocket "waists" between two lands joined by a wide trace bulge 2.7-3.8 mil (rounded-corner mechanism, larger than the accepted 1.5-2) |
| ok | everything else | connectivity of all 151 vias and 17 GND pads + H1, every spoke set, 6 closed rings, the 6 top-row neck zones (except W7) and the U1.4-U1.3 bridge, edges / pull-backs, 28 clearance gaps, 19 reliefs, all other zonecheck blobs explained |

Only W1-W3 are clearly visible at 1x; W4-W9 are small (no connectivity effect) and can be batched or accepted.

## Findings

### W1 -- wrong: L27.1 (VIN_LDO) top-right, pour edge too close, (157-169, 629-640)

- Photo: above the top-right part of L27.1 the bare gap is ~9-10 mil high, not the rule 6.9: the GND pour (ZB01)
  stops at y ~630-632 between VL046's ring and x ~168, then runs down the right side of the land. The left side of
  the top gap (x 141-146) is also ~10 high (no fill there in the drawing either, VL049's relief).
- Measured (`cut B.Cu X 636 --angle 90 --len 10`): pour lower edge x 159: 631.9 raw (631.7 corr), x 166: 629.9
  raw (629.7 corr); land top 640.4 raw at x 144 / 159 -> gap 8.9 (x 159) to ~10.3 corr. Right side
  (`cut B.Cu 165 Y --angle 0`): gap 6.35 / 6.9 / 7.6 raw at y 645 / 652 / 658 (6.75-8.0 corr) -> right side ok.
  The other VIN_LDO land C14.2 has normal gaps on all sides (6.7-7.1 corr), so this is local to L27.1's top.
- Drawn: fill lower edge at y 633.0 (x 159), 635.1 (x 166, rounded corner), i.e. 1.3-5.3 mil lower than the
  photo. zonecheck EXTRA (165.7, 634.0), 59.2 mil^2, thick 5.0 (largest blob on the layer).
- Suggested change: a free edge in ZB01 above L27.1's top-right: from VL046's ring at about (160, 631.7) to
  (168.4, 629.7), then straight down at x ~168.4 to the land's top-right corner level (y ~640); VL046 keeps its
  solid join (photo: copper right up to its barrel all round except where R1.2's relief and L27.1's gap are).

### W2 -- wrong: C2.1 / C2.2 GND fill finger too long (ZB04), (465-496, 655-661)

- Photo: the thin GND finger between C2.1's bottom clearance and C2.2's relief ends with a rounded tip at
  x ~489.
- Measured: `cut B.Cu 486 657.5 --angle 0 --len 12`: copper ends at 489.4 raw (489.2 corr); width
  (`cut ... --angle 90`) 4.50 / 4.25 raw at x 480 / 488 (4.1 / 3.85 corr), centre y 658.6.
- Drawn: the finger runs on to x 495.6 (it is stopped only by VL067's closed-ring keep-out); width 4.35, centre
  657.8. zonecheck EXTRA (492.0, 657.6) 28.4 mil^2 thick 4.5 (and part of EXTRA (477.0, 654.9) 26.1 at C2.1's
  lower-left corner, rounded-corner kind).
- Suggested change: end the finger at x ~489 (outline notch / vertex so ZB04 does not reach past x 489 between
  y ~655 and ~661). No connectivity effect (the finger joins nothing).

### W3 -- wrong: VL048 (E side) and VL049 (W side) relief pockets cut the copper border of U4.7 (GND)

- Photo: U4.7 (54 x 30) has an unbroken copper border on all four sides. On its left side, VL048's two eastern
  relief pockets stop at a straight edge x ~52.7, leaving a ~3.2-mil copper strip along the land; on its right
  side VL049's western pockets stop at x ~113.4 (strip ~3.5). The other quadrants of both vias are normal reliefs.
- Measured: `cut B.Cu 50 Y --angle 0 --dark` at y 625 / 628.4 / 646.9 / 650: VL048 E pockets 45.2-52.9,
  45.7-52.2, 45.1-52.4, 45.2-52.3 raw (outer edge 52.4-53.1 corr); `spokes` diagonal gaps NE / SE 7.11 / 6.55 raw
  (normal 9.0-9.4 raw). VL049 W: `cut B.Cu 118 Y --angle 0 --dark` y 630.9 / 642.7: pocket 113.6-121.95 /
  113.6-122.1 raw (outer edge 113.4 corr). Ring of points 2 mil outside U4.7 (`level`, 1.5-mil steps): photo
  copper all round; drawing has 5-sample gaps on W and E.
- Drawn: JB10 E pieces reach the land (x 55.9-56.5), JB11 W pieces reach x 111.2. zonecheck MISSING
  (54.5, 628.4) 20.4, (54.3, 646.9) 19.6, (112.7, 630.9) 9.4, (112.6, 642.7) 6.3 mil^2.
- Suggested change: clip VL048's E relief pieces at x 52.7 and VL049's W pieces at x 113.4 (spokes unchanged).
  No connectivity change (U4.7 joins solid anyway).

### W4 -- wrong (small): C19.2 (GND) thin south spoke missing, x 282-285.6, y 399-408

- Photo: a narrow vertical copper strip joins the bottom of C19.2 to the pour below, off-centre (centre x ~283.8,
  land centre 280.77), constant width, ends in land and pour (not a scratch: no continuation into laminate).
- Measured: `cut B.Cu 283 Y --angle 0 --thr 150` y 401 / 404 / 407: centre 283.78 / 283.63 / 284.01, width
  3.77 / 3.22 / 4.25 raw (~3.3 corr); `level` at (283.5, 404) median 229 (copper; laminate 91).
- Drawn: JB39 has spokes N, W, E only (photo N 6.38-7.2, W 6.38, E 6.62 corr: ok). zonecheck MISSING (284.1, 403.9)
  28.2 mil^2 thick 3.1.
- Suggested change: add the S link, ~3.3 wide at x ~283.8 (a short GND track or a spoke-shaped gap in JB39's
  bottom piece). No connectivity change (C19.2 is joined by 3 spokes).

### W5 -- wrong (small): free edges where the photo's pour stops farther from other-net items than the rule

In each spot the drawn fill is limited only by the clearance rule, while the photo's pour ends earlier (a free
edge). No connectivity effect. `cut` raw values, edge corr = raw +- 0.2 toward the copper.

| spot (x, y) | items nearby | photo edge (corr) | drawn edge | diff | zonecheck | suggested edge |
|---|---|---|---|---|---|---|
| (543.4, 567.8) ZB03 tip | VL039, USB tracks | x 546.3 / 544.6 / 546.1 at y 566 / 568 / 570 | x 541.3 / 540.9 / 543.2 | 2.7-5.0 | EXTRA 17.8 | tip at x ~545, rounded |
| (417.6, 705.9) ZB04 left end | J3.1, TBR007 | x 418.2 at y 706 | x 415.6 | 2.6 | EXTRA 13.1 | left end x ~418 |
| (581.0, 656.4) ZB03 tongue | VL066, C14.2 | x 581.75 at y 656.4 | x 578.7 | 3.1 | EXTRA 12.5 | tongue tip x ~581.7 |
| (625.6, 454.4) ZB03 top-right corner | RESET_N tracks | top y 455.4 at x 624; x 622.3-626.7 at y 456 | y 453.8; x 621.9-627.2 | 1.6 | EXTRA 10.7 | flat top at y ~455.4 from x ~622 to the right edge |
| (278.3, 410.5) ZB01 below C19.2 | VL010 | x 279.6 / 279.4 at y 410 / 412 | x 276.1 | 3.4 | EXTRA 17.9 | edge x ~279.5 (y 408-414) |
| (282.2, 65.4) ZB01 tongue between R9.1 / R9.2 | VU004, VU005, TMS track | y 60: 281.6-288.3; y 65: 282.4-287.9; tip y 65.9 | 280.9-288.5; 280.3-289.5; tip 66.8 | 0.7-2.2 | EXTRA 10.9 | taper the tongue to ~5.5 wide at y 65 |

### W6 -- wrong (small): missing narrow neck at (141, 199.6) (ZB01)

- Photo: the vertical GND strip x 128-148 continues past VU049 (VDD) through a 3.1-mil neck between VU049's
  anti-pad and track TBM018/3. `cut B.Cu 141 199.6 --angle 0 --len 12`: copper 139.0-142.5 raw (3.55 raw, 3.15
  corr); anti-pad edge 15.2 from the via centre here (rule 15.75); gap to the track 7.19 corr.
- Drawn: the rules leave 2.75 mil, below min_width 3, so the fill is cut (fill ends y 197.96 / restarts 200.82 at
  x 141). zonecheck MISSING (141.0, 199.6) 8.6 mil^2 thick 3.0. Both sides belong to the main GND piece
  (joined via the top), so trackcheck is unaffected.
- Suggested change: accept (rule-made, no connectivity effect), or a tiny same-net patch if the loop matters.

### W7 -- wrong (small): ZB12 (R9.1 to VU004 neck, P2_5) left edge too far left, y 53-55

- Measured (`cut B.Cu 265 Y --angle 0 --len 11`): y 53.5: 259.40-270.86 raw (259.6-270.66 corr); y 54:
  259.32-270.95 raw (259.5-270.75 corr); waist 11.1-11.2 corr. Drawn: 257.78-271.05 / 258.07-271.10 (13.0-13.3).
- Left edge 1.5-1.8 out, right edge 0.25-0.4 (ok). Suggested change: left-edge points (259.5, 53), (259.6, 55).

### W8 -- wrong (small): bottom-right corner (ZB03), x 626-628, y 635-660

- Photo: the right edge continues straight at x 626.6-626.7 corr (y 600-635, `edgeline B.Cu 627.2 440 627.2 635
  --angle 0`) into the corner arc; along the arc (`edges` on rays from (565, 645)) r 61.5-62.0 corr at 345-360 deg
  but 63.3 at 270-300 deg (bottom side).
- Drawn: the outline jogs out from x 627.2 to 627.7 between y 635 and 645, then arc r 62.7. zonecheck EXTRA
  (627.2, 647.4) 21.5 mil^2 thick 1.5 (0.6-1.2 mil out over ~20 mil).
- Suggested change: drop the jog (keep x 627.2 to y ~645) and/or r ~62.0 for the first ~20 deg of the arc.

### W9 -- wrong (small): U4.6 (GND) west spoke off-centre by 1.4 mil

- `cut B.Cu 46 / 48.5 677 --angle 90`: spoke 672.6-679.3 raw, centre 676.0, width 6.72 / 6.58 raw (6.3 corr).
  Drawn (JB33): 674.23-680.63, centre 677.43 (pad centre), width 6.4. zonecheck MISSING (46.5, 673.4) 12.2.
- Suggested change: spoke centre y 676.0 (relief edges at ~672.8 / 679.2). Width ok; N spoke (full land width) ok.

### D1 -- doubtful: top-left corner arc of ZB01 (x 50-90, y 17-35)

- Photo edge along rays from (80, 80) (`edges`, 7.5-deg steps, corr): r 62.2 (90 deg), 60.9 / 60.8 (97.5 / 105),
  62.1 (112.5), 63.2-63.9 (120-180). The edge between x 52 and 75 is jagged (chipped grinding edge); a circle fit
  gives centre (75.8, 77.9), r 59.4 -- not concentric with the outline corner.
- Drawn: arc r 62.93 about (80, 80) + straight to (90, 15.82): 0.3-1.0 mil inside the photo at 120-180 deg, up to
  2.1 mil outside at 97-105 deg. zonecheck EXTRA (67.3, 19.9) 46.5 mil^2 thick 2.6. Part of it (~1 mil at x 90) is
  the accepted top-edge tilt.
- Cannot tell chipped edge from design. No change suggested (a slightly larger r ~63.4 would fit 120-180 deg better
  and leave the nicks as accepted).

### D2 -- doubtful: pocket "waists" between two lands joined by a wide trace

- Photo: the bare pockets around R19.1 + TBS004 + C23.1 (BUCK_FB), R19.2 + TBM024 + C23.2 (VDD), R26.2 + TBM019 +
  C12.1 (VSSA) and R25.2 + TBM021 + C12.2 (VDDA) are nearly rectangular: between the two lands the pour edge runs
  almost straight on, so the gap to the trace there is 10-13 mil.
- Measured: `cut B.Cu 220 488 --angle 0 --len 45` pour edges 186.7 / 214.66 / 225.8 / 254.05 raw vs drawn 188.72 /
  211.86 / 228.09 / 251.23 (2.0-2.8 closer); at the land level (y 470) the gaps are right (6.61-7.04 corr vs 6.92).
  `cut B.Cu 124 302.5 / 341.8 --angle 90 --len 18`: pour edges 286.1 / 318.8 / 324.95 / 357.8 raw vs drawn
  288.97 / 316.10 / 328.52 / 355.11 (2.7-3.8 closer). The gap to the same traces away from lands is normal
  (VSSA at x 170: 6.5 / 7.3 corr; VDDA at x 172: 6.5 corr).
- Drawn: KiCad's rounded clearance corners of both lands meet in the middle, so the fill bulges toward the trace.
  zonecheck EXTRA (214.8, 488.5) 35.4, (254.0, 488.4) 33.3, (225.9, 487.9) 30.6, (186.7, 488.1) 25.2,
  (124.3, 326.4) 20.3, (123.6, 357.0) 16.5, (123.9, 318.1) 15.6, (123.7, 287.3) 12.2 mil^2.
- Same mechanism as the accepted rounded land corners, but larger than the quoted 1.5-2 mil because two corners
  meet. Orchestrator to decide: accept, or straight outline edges at x ~186.9 / 214.9 / 225.6 / 254.2
  (y ~480-497) and y ~286.3 / 319.0 / 324.8 / 358.0 (x ~118-129).

## Checked and found right (ok)

### 1. Connectivity

- **trackcheck B.Cu**: 68 groups joined, 0 open, 0 not drawn, 0 EXTRA JOIN, 0 loose (22 fill pieces). The photo
  supports it: every join / isolation below matches.
- **GND vias (38)**, photo vs drawing sampled on a ring at r 13 (mid relief gap) every 10 deg (`level`, threshold
  157), plus views of every one:
  - spokes as on the photo for all 26 relief vias: VU012 N E W; VU020 E W; VU031 E S W; VU048 / VL001 / VL030 4;
    VL002 E S W; VU068 N W S (+E trace to R26.1); VL013 N E S; VL048 N W S + E (see W3); VL049 NE N W; VU001 N W
    (+E trace); VU054 N W S; VL009 N E; VL014 N W; VU073 N W; VU081 N E; VL019 E S W; VU027 E W; VU057 S; VU063 S;
    VU056 N; VL042 W (neck); VU045 W (neck); VL012 NE E S; VU026 NW (diagonal neck). Single-sample differences
    are spoke edges or teardrop flares (VU068, VU001 E side).
  - closed rings as on the photo: VU071, VU078 (light lines across their gaps are scratches), VL028, VL059,
    VL052, VL067; their fill islands are only the via's own copper.
  - not in a pour (dark all round, both): VU077, VU070, VU059, VU025; solid: VU006 (C25.2 neck), VL046.
- **Other-net vias (113)**: no pour copper inside r 12 on the photo or the drawing (differences only at trace /
  teardrop edges: VL068, VL066, VL064, VL062, VL057, VL038, VL035, VL027).
- **GND pads (17) + H1**, sampled on a rectangle 4.5 outside each land: U5.4 (W, E, S), R22.2 (N, S, W), C19.2
  (N, E, W; S see W4), R26.1 (4), C24.1 (4), R1.2 (E, S), J3.24 (N, S, W), J3.2 (E), J3.17 (no pour), U4.6 (N, W),
  U4.7 (solid all round; see W3), U1.2, U1.5 (no pour), C2.2 (S, W, E via VL067), C14.1 (N, S, W), C25.2 (neck).
  H1 (rings at r 66 / 74.5 / 84, 4-deg steps): identical, 2 spokes N and E.

### 2. Extent (zonecheck B.Cu --thr 157: 52 MISSING / 410 mil^2, 304 EXTRA / 3086 mil^2)

Every blob >= 10 mil^2 (11 MISSING, 96 EXTRA) and most smaller ones were placed against the drawing:
- findings above: W1-W9, D1, D2;
- accepted rounded clearance / relief corners at lands (thick 2.5-3.8): C3.2, C24.1 (2), R9.1 (2), R9.2, C24.2 /
  R9.1 cusp (248.8, 27.6), R22.1 (3), R22.2 (2), C19.2 (3), C19.1, C14.1 (2), C14.2, C2.2 (3), C2.1, R1.2 (2),
  R25.1 (2), R26.1, R19.1, C23.1, C23.2, R4.2 / VL025 nub (481.5, 513.4), U4.1 / U4.2 bottoms (68.8, 613.7),
  (46.0, 612.7), C12.1 corner (156.8, 315.2), L27.1 lower-right (168.8, 658.0, side within 0.4-1.1);
- marginal gaps (~1 mil): U4.5 / U4.4 tops (82.7 / 107.6, 656.9), 7.85 / 8.04 corr vs 6.92; VU071 closed-ring
  outer edge (183.9, 316.5) 0.9;
- accepted photo tilt: top edges ZB01 / ZB05 (MISSING (527.5, 15.6), (541.6, 15.5), thin 1.4-1.8);
- teardrop flares (MISSING 4-9 mil^2 where traces meet lands / vias, ~30 spots) and the L27.2-VL068 short link
  (164.9, 690.5) 31.1 (whole link is flare; a track, not a pour);
- J3.24 pocket corners (MISSING (226.5, 598.9) 14.5: photo corner rounder; (219.6, 572.4) / (219.1, 565.2): pocket
  0.6 narrower) -- ok;
- not pour items (lands / tracks drawn larger than the photo, for steps 3 / 5): blobs on U5.2-U5.8, J3 land ends
  (top row ends y ~706, bottom row ends y ~590: drawn ~1-2 mil longer -> also MISSING (249.5, 598.1) 10.4 and
  (260.3, 598.2) 6.1, where the pour gap follows the drawn J3.22 / J3.20), U4.3-U4.5, C14.2, C2.2, C23.1, H1's outer
  ring (thin 1.4-1.6 slivers), tracks TBM018/9, TBS010, TBS013, TBS002.

### 3. Outer and free edges

- Left edge ZB01 (x 17.57): photo 16.8 (y 95) -> 17.6 (y 320) -> 18.1 corr (y 615), tilt 0.1 deg, +-0.8: accepted.
- Top edge ZB01 (y 15.82, x 90-330): 16.8 -> 15.0 corr, -0.34 deg; ZB05 (x 520-552): 14.6-15.0, same tilt: accepted.
- Right edge ZB03 (x 627.2, y 464-635): 627.2 -> 626.6 corr, 0.2 deg: accepted. ZB05 (y 194-245): 626.5-628.1
  noisy, mean ~627.4: ok.
- Bottom edge ZB04 (y 707.84, x 424-560): 707.55 -> 708.36 corr, 0.38 deg: accepted.
- Top-right corner (ZB05): drawn as a traced polyline (r 61.0-64.7 about (565, 80)), matching the photo within
  0.2 at 13 rays -- ok (note: traced shape rather than an arc about the corner centre).
- Bottom-left arc (r 61.2): photo 60.6-61.9 corr: ok. Bottom-right: W8. Top-left: D1.
- Borders between GND pours (ZB01/ZB02 along VBUS, ZB02/ZB03 along the J3_22 trace, ZB06/ZB07 along SPIFI_SCK,
  ZB03/ZB04 along the C14.2 / U1 VIN_LDO items): the ~1-mil outline offsets lie inside clearances; no fill
  difference. ZB03/ZB04 split channel at (603-610, 688-700): within ~1 mil.
- Free edges elsewhere: no other blob above ~10 mil^2 (W5 lists the six that differ).

### 4. Gaps (28 clearance gaps, 19 reliefs)

Clearance gaps, raw -> corr vs drawn rule: R22.1 W 6.54 -> 6.94 / 6.92; R22.1 S (x 352 / 366) 6.27 / 6.89;
R19.1 W 7.04; R19.1-strip 6.96; strip-R19.2 6.61; R19.2 E 6.95; C23.2 E 6.73; C12.2 top 7.4; C12.1 bottom 6.31;
R25.2 bottom 6.8; C14.2 top / right / bottom 6.69 / 7.09 / 7.04; L27.1 right 6.75 / 7.3 / 8.0 (W1 for its top);
J3.22 end 6.89 (to the photo land); U5.6 E pour edge 0.7 off (land drawn 0.57 wide); thin traces SPIFI_SCK 7.1,
SPIFI_SIO3 7.73 (rule 7.32); wide traces VSSA 6.48 / 7.34 / 6.9, VDDA 6.46; via rings VU016 S 7.81, VU062 S 7.68,
VU062 W 7.41 (rule 7.52); anti-pad radius (`circle`) of VU013, VU021, VU032, VU049, VL025, VL040, VL018, VL008,
VU009, VU080: 15.42-15.77 raw -> 15.62-15.97 corr vs 15.75. All within ~1 mil except those in W1 / W5 / D2.

Reliefs (spoke width corr across mid-gap; gap corr along the diagonals): vias VL001 6.44-6.89 / 9.54-9.82; VL030
6.31-6.89 / 9.27-9.86; VU048 6.11-6.76 / 9.30-9.52; VL013 6.45-6.51 / 9.47-9.65; VL019 6.37-6.52 / 9.51-9.89;
VU063 6.76 / 9.46; VU057 6.55 / 8.94-9.55; VU056 6.08 / 9.44; VL009 6.18-6.28 / 8.98; VU012 6.73-6.89 / 8.66-9.69;
VU068 6.22-6.49 / 9.50-9.59; VL048 5.80-6.65 / 9.45-9.77 (W side); VU081 6.4-6.7; VL012 E / S 6.37-6.54 /
9.56-9.80 (its NE diagonal spoke 3.1-3.7 corr vs drawn 4.4: irregular, marginal, no effect). Pads: C19.2
6.38-7.2; C14.1 N 6.1, S 5.73 (0.67 narrow), E gap 9.39-9.79; R22.2 W pocket 8.37; J3.2 E 6.84-6.98; H1 gap
8.77-9.81 vs 9.12. Drawn 6.4 / 9.6 (vias), 9.1 (pads): all within ~1 mil.

### 5. Necks, holes, islands

- Top-row neck zones (`cut B.Cu X 52.5 / 54 / 55.5 --angle 0 --len 11`, corr vs drawn width): ZB11 C24.2-VU003
  14.8 / 12.1 / 12.8 vs 14.0 / 13.1 / 12.3 (edges within 0.4-0.6); ZB12 R9.1-VU004: W7; ZB13 C25.1-VU011 8.96 /
  10.4 (y 55 / 58) vs 9.15 / 9.58, diagonal 9.1 / 9.0 vs 8.75 / 8.43; ZB14 C25.2-VU006 13.3 / 11.7 / 12.2 vs 11.8 /
  11.7 / 11.9 (y 52.2 is the land flare); ZB15 R8.1-VU007 11.6 / 12.0 vs 11.2 / 11.9; ZB16 R8.2-VU008 9.2 / 10.0 /
  12.9 vs 9.4 / 9.6 / 12.8. All ok except W7.
- U1.4-U1.3 bridge (ZB10): `cut B.Cu X 682 --angle 90` at x 536 / 540 / 544: 6.24 / 5.50 / 6.35 corr, centres
  682.12 / 682.57 / 682.13 vs drawn 6.24 / 5.50 / 6.36, same centres: matches; x 547 photo 8.85 (flare into U1.3).
- Pour necks: VU045 W neck 6.5-7.0 corr vs 6.4; VL042 W 6.7-7.4 vs 6.4; VU026 NW neck 8.8-11.3 vs 9.0-10.7: ok.
  (141, 199.6): W6.
- Pockets / holes: no zone has holes; every bare pocket inside a pour on the photo is made by a relief or a
  clearance in the drawing (no unexplained EXTRA blob).
- Islands: the six closed-ring vias above; no photo island of pour without an item.
