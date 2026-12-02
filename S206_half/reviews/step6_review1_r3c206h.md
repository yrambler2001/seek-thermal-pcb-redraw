# S206_half step 6 (S3c) review 1 -- reviewer r3c206h, 2026-12-02

Independent review of the step-6 copper of build `--work s3c`: outer pours / areas (F.Cu, B.Cu), reliefs, teardrops,
keep-outs, the supposed In1 plane. Seen: the photos, the X-ray and the drawing only (view.py, items.py, measure.py,
zonecheck.py, trackcheck.py, innercheck.py; small helper scripts that only batch measure-style samples of the photos at
chosen points and cut the drawn fill along chosen lines). Units mil, board coordinates (x right, y down, top view).
Angles: E = +x, S = +y. Reading offsets (DRAFTING, sensor boards): B.Cu +0.25 on widths (gaps raw - 0.25), F.Cu masked
core +0.5. Crops: `work/S206_half/views/r3c206h/`.

Summary: **14 wrong** (B.Cu 12, In1 2, F.Cu 0), **7 doubtful**, the rest ok. The most important: In1's joins at all
GND vias contradict the X-ray (W13, W14); several B.Cu GND areas are drawn by the rules where the photo has free edges
or pockets (W1-W5, W10); two thin B.Cu pour necks are missing (W7, W8).

Rules in the build (from the .kicad_dru): F pour to pad 5.65 / track 6.0 / via 6.6; B pour to pad 5.85 / TH 6.3 /
track 6.0 / via 6.75; In1 hole clearance vias 13.05 (anti-pad r 17.0), TH 15.85 (r 36.8), In1 to track 6.0.

---------------------------------------------------------------------------------------------------------------------

## Wrong findings

### W1 B.Cu, GND bars between the C?.2 land pairs drawn at full land width (3 places)
- Place: between C1.2 / C2.2 (y 311.7-327.4), C5.2 / C4.2 (y 383.0-399.1), C7.2 / C6.2 (y 454.2-469.5), x 136-156.
- Photo: a vertical bar ~9 wide joins each land pair, centred x ~145.5: `measure.py cut B.Cu 145 y --angle 0`:
  light 141.07-150.02 (w 8.96) at y 320, 141.11-150.01 (w 8.90) at y 390, 141.03-149.99 (w 8.96) at y 462; bare
  laminate on both sides of the bar (dark 126.9-141.1 at y 320).
- Drawing: ZB01 fills x 136.49-154.85 at y 320 (18.4 wide), 136.32-155.18 at y 390, 135.98-154.57 at y 462.
  zonecheck EXTRA (138.5, 319.7) 70 mil^2, (138.5, 390.9) 76, (138.2, 462.1) 83 on the left, (152.4, 320.0) 39,
  (152.5, 390.7) 44, (152.3, 462.0) 40 on the right.
- Change: in ZB01 (B.Cu, GND) leave the bars at the photo width: pockets (holes) at x 136.0-140.95 and x 150.15-156.0
  for y 311.7-327.4, y 383.0-399.1 and y 454.2-469.5 (design bar 140.95-150.15 = 9.2). The pockets touch only the two
  GND lands; the via column's W spokes are outside these y ranges.
- Crops: `zcB_col.png` (zonecheck, red = photo copper not drawn, blue = drawn over bare), `B_col.png`.

### W2 B.Cu, the U4.2 GND strip between R6 / R7 drawn twice as wide
- Place: x 436-445, y ~436-484.5 (the strip from region E down between R6.1 / R6.2 and R7.1 / R7.2 to U4.2).
- Photo: a thin light strip centred x ~440.6: `cut B.Cu 440 y --angle 0`: w 3.00 (y 440), 2.93 (450), 2.87 (455),
  2.47 (460), 2.41 (470), 2.42 (480); edges ~439.1-439.5 / 441.8-442.0 (design ~2.7-3.2, a thin neck). Left of it
  bare laminate from R7.1 / R6.1's right edge (430.6) to 439.1: gap 8.5 raw, larger than the pad rule.
- Drawing: ZB01 fills 436.43-441.94 (y 455), 435.97-441.94 (y 470), 436.53-444.53 (y 480): the left edge is R7.1's
  pad clearance, not the photo's free edge. zonecheck EXTRA (436.1, 455.9) 223 mil^2 (thick 7.3), (442.1, 434.4) 113.
- Change: ZB01's outline along the strip's left side at x 439.2 from y ~436 (where the strip leaves the wide part
  below R6, see the crop) to U4.2's top (484.5), and its right side at x 441.95 down to 484.5 (at y 476-484.5 the
  drawing also has copper out to 444.5). Strip design width ~2.9 (above ZB01's min width 2.5).
- Crops: `W_U42_strip.png`, `r7z.png`, `zcb_r7x.png`.

### W3 B.Cu, the R7.2 - U4.3 link drawn in the wrong place and too wide
- Place: x 458-483, y 462-485.
- Photo: a thin link from R7.2's bottom (y 467.7) to U4.3's top (484.5): `cut B.Cu 467 y --angle 0`: light centred
  461.0 (w 5.3, the flare at R7.2) y 469, 461.2 (w 3.03) y 472, 464.0 (2.99) y 475, 466.9 (3.21) y 478, 468.65
  (3.13) y 481, 468.95 (6.87, flare into U4.3) y 484. Right of the link a bare pocket (dark x ~464-480 at y 469-478).
- Drawing: a 45-degree bar of fill x 466-483 at y 469-476 and a 7-wide part x 466.5-473.5 at y 478-484.5 (zonecheck
  EXTRA (473.5, 470.8) 99.5 mil^2 thick 7.4; MISSING (462.4, 472.2) 26 mil^2 thick 3.0: the photo link not drawn).
- Change: replace the bar by a GND link zone ~3.3 wide (design: raw 3.0-3.2 + 0.25) on the path (461.1, 467.7) ->
  (461.1, 472.3) -> (468.8, 480.0) -> (468.8, 484.5); make the area right of it (x ~464-480, y ~467.7-484.5, bounded by
  R7.2, U4.3 and the pour edge at x ~479-482) a pocket of ZB01.
- Crops: `pb_r7u4.png`, `zcb_r7x.png`.

### W4 B.Cu, U2 cluster: pour edges drawn by the pad rule where the photo has free edges
- (a) Left of U2.1 / U2.4 (+2V8 / VIN), x 567-571, y ~63-140: photo pour edge x 567.4 (y 80) / 567.2 (y 115)
  (`cut B.Cu 570 y --angle 0`, the pour plateau ends there; gap to the lands' left edge 576.6 = 9.2-9.4); drawn fill
  edge 570.69 (the 5.85 pad rule). zonecheck EXTRA (571.1, 115.9) 188 mil^2, (570.3, 81.7) 128.
  Change: ZB01's outline as a free edge at x 567.5 for y ~63-140 (left of U2.1, U2.4 and the top of U2.4's VIN trace).
- (b) The pour strip below U2.3 / U2.4's trace / V005, x ~594-635: photo strip y 135.8-139.9, w 4.07 / 4.03 / 4.29
  raw at x 600 / 610 / 620 (`cut B.Cu x 140 --angle 90`); the strip's lower edge to the VIN trace (146.3) = 6.3 raw,
  as the rule. Drawn fill 130.40-140.25 / 130.80-140.25 / 130.76-140.25 (9.5-9.9 wide). zonecheck EXTRA (608.4, 133.2)
  199 mil^2 thick 7.3. Below R5.2 (x 635.5-654.5) the drawn edge 132.9 agrees with the photo (gap 5.95).
  Change: the strip's top edge at y 135.7 (free edge) from x ~594 to ~635 (pocket in ZB01 between the lands' / FPA_EN
  trace's rule edge and y 135.7).
- Crops: `pb_u2b.png`, `u2.png`, `zcb_u2x.png` (box 555-715 x 20-175, 8 px / mil).

### W5 B.Cu, U2 cluster: a bridge and R5.1's left side drawn where the photo is bare
- (a) Bridge right of U2.5, y ~95-102, x 606.7-624.5: photo bare: `cut B.Cu 615 100 --angle 0`: copper ends at 606.7
  and starts again at 624.5; at x 614 bare from y 84.3 to 102.2, at x 620 bare over y 81-109 (`cut ... --angle 90`).
  Drawn: ZB01 fills 593-637 continuously at y 100 and y 95.43-102.72 at x 620 (zonecheck EXTRA (615.2, 97.8) 142
  mil^2 thick 7.5); at y 90 / 95 the drawn fill also runs 604.9-611.9 where the photo's copper ends at U2.5's edge
  (609.7).
  Change: pocket in ZB01 x 609.7-624.5, y 84.3-102.2 (photo bare); the strip x 624.5-650 at y 96.5-102 (photo w 5.53
  at x 632) stays.
- (b) Left of R5.1 (GND), x 627-635.5, y 77-88: photo bare (`cut B.Cu 632 95 --angle 90`: no copper over y 81-96.5);
  drawn fill y 81-87.67 at x 632 (zonecheck EXTRA (631.5, 83.7) 85 mil^2 thick 8).
  Change: pocket in ZB01 x ~627-635.5, y ~77-88 (R5.1 then joins by its top / right side, as on the photo).
- Crops: `pb_u2b.png`, `u2.png`, `zcb_u2x.png`.

### W6 B.Cu, V004's relief: the photo's copper reaches the ring on three more sides
- Place: V004 (617.14, 57.88), GND.
- Photo (B.Cu level, median of a 0.8-mil disc at r 10.5 / 12 / 14 / 16): N 237 / 238 / 233 / 227, NE 223 / 231 / 225 /
  221, SE 234 / 234 / 237 / 241, SW 248 / 239 / 243 / 240 = copper; E 77-83, S 80-103, W 74-81, NW 75-82 = bare
  (laminate ~80, copper ~230). V004 sits in open copper with gaps only E, S, W, NW. The X-ray agrees (light on the
  SE / SW side: 62-106 at r 11-17).
- Drawing: copper only at N (its B relief keep-out clears ~30-255 deg and the NE sector); zonecheck MISSING (626.7,
  67.6) 87 mil^2 thick 8.4 (SE), (610.3, 66.6) 39 (SW), (624.9, 51.0) 9, (632.8, 46.3) 10 (NE).
- Change: V004's B.Cu relief keep-out only where the photo is bare (E, S, W, NW sectors, out to r ~16-19); copper to
  the ring at N, NE, SE and SW.
- Crops: `v4b.png`, `zcb_u2x.png`, `mont_v14.png`.

### W7 B.Cu, missing GND neck between the U3_VCC trace and TH1
- Place: x ~75-104, y ~516-529 (between TB017's 7-wide U3_VCC run at y 507 / its 45-degree leg and TH1's pad).
- Photo: a thin light strip: `cut B.Cu x 516 --angle 90`: w 2.45 centred y 517.97 (x 80), w 3.32 centred 518.33
  (x 88); `cut B.Cu 102 525 --angle -45`: w 2.29 centred (101.25, 525.75); joins the pour at both ends (x < 75 and
  (106-110, 527-535)). Gaps: 6.25 raw to the trace, 7.35 raw to TH1's pad (rules 6.0 / 6.3: the rules allow it).
- Drawing: nothing between the two pour tips (the fill loses the sliver; zonecheck MISSING (90.7, 520.3) 83 mil^2
  thick 4.4).
- Change: a small GND zone at the photo width (~2.7-3.6 design; the user's 6a: necks at the photo width) on the path
  (75, 518.0) -> (92, 518.3) -> (100, 525) -> (105, 530), joined to ZB01 at both ends (priority as needed for the same
  net), min_width <= 2.3.
- Crops: `pb_th1n.png`, `zcB_c2.png` (left tile).

### W8 B.Cu, missing GND sliver between the VIN and MCLK traces (y ~162)
- Place: x ~584-624, y 160.8-163.8, between TB003 (VIN, w 9, y 150.77: 146.3-155.3) and TB038 (MCLK, w 3, y 170.5),
  from the pour at x ~584 to P3's middle pour (x 618-662). The agreed B reading lists it ("the strip y~162 into P3's
  middle band").
- Photo: `cut B.Cu x 162 --angle 90`: w 5.26 at x 584 (widening into the pour), 3.30 (588), 3.04 (592), 2.78 (595),
  3.00 (605), 3.01 (615), 3.22 (620), 4.61 (624); centre y 161.9-162.3. Gaps to the tracks 5.5 / 5.2 raw (design 5.25 /
  4.95): narrower than pour_track_B 6.0, so the rule leaves only ~1.7 and the fill drops it.
- Drawing: no copper (zonecheck MISSING (605.4, 162.4) 78 mil^2 thick 3.0).
- Change: a small GND zone y 160.7-163.9 (design ~3.2), x 584-624, joined to the pour at both ends, with a clearance
  to the two tracks of <= 4.9 (the board's track clearance; a zone-specific rule), min_width <= 2.5.
- Crop: `zcB_c1.png` (middle tile, the red strip at y 162).

### W9 B.Cu, relief spoke stubs the photo does not have (V032 W, V035 W, V040 E)
- V032 (270.6, 404.07): photo spokes N and E only; at W bare (B level 77.7 / 78.2 at (259.1, 404.07) / (256.6,
  404.07)); drawn W stub of fill ~6.5 x 7 at x 256-262 (zonecheck EXTRA (259.5, 404.3) 49 mil^2).
- V035 (333.84, 438.46): photo spokes E and S; W bare (78.9 / 80.4 at (322.3, 438.5) / (319.8, 438.5)); drawn W stub
  x 318-326.5 (EXTRA (322.1, 438.6) 58 mil^2).
- V040 (165.23, 479.82): photo joins W (bar to C6.2) and S; E bare (78.0 / 79.3 at (176.7, 479.8) / (179, 479.8));
  drawn E stub x 172.5-182 (EXTRA (177.0, 480.6) 49 mil^2).
- Change: add the missing sector to each via's B.Cu relief keep-out (spokes: V032 [N, E], V035 [E, S], V040 [S, W]).
- Crops: `pb_v32v35.png`, `pb_v40.png`.

### W10 B.Cu, the pour edge below U4.2 drawn 2.8 too low
- Place: x ~425-450, y 506.6-516 (below U4.2, GND, x 433.6-447.5, bottom 507.1).
- Photo: `cut B.Cu x 512 --angle 90 --dark`: gap 506.6-513.29 (x 440, w 6.66), 506.8-513.32 (x 445, w 6.56): the pour
  below starts at y 513.3 (design ~513.2). Below U4.1 (ARESET_N) the drawn edge 512.93 agrees (photo gap 6.0).
- Drawing: ZB01 fill starts at y 516.07 for x ~425-450 (an outline edge; zonecheck MISSING (437.0, 515.0) 60 mil^2).
- Change: that outline edge at y 513.2.
- Crop: `zcB_c2.png` (right tile, the red bar at y ~514).

### W11 B.Cu, P3's lands: the pour gap is wider than the pad rule on both columns
- Photo: gap from P3's right-column lands (left end x 668.4) to the middle pour: `cut B.Cu 664 y --angle 0 --dark`:
  6.51, 6.14, 7.18, 7.63, 7.09, 7.19, 7.12, 6.98 raw (y 248-390; two more readings at y 343 / 358 are split by
  residue); from the left-column lands (right end 611.4): 6.89, 7.50, 6.98, 8.17, 5.86 raw. Mean ~7.0 raw = 6.75 design.
  The land ends agree with the drawing (611.34 / 668.41), so the pour edges are off: photo 618.1-618.45 vs drawn 617.31,
  photo 661.9 vs drawn 662.51.
- Drawing: pour_pad_B 5.85 (the 0402s / U4 / C13 read 5.7-6.1 and fit it).
- Change: a P3-specific B.Cu pour clearance 6.75 (0.1715 mm), like pour_TH_B
  (`A.Type == 'Zone' && B.memberOfFootprint('P3')`). Borderline (0.6-1.0 per side) but consistent at all 13 clean spots.
- Crop: `pb_p3.png`.

### W12 B.Cu, via teardrops narrower than the photo's flares
- Photo vs drawn width across the track at d = 0.5 / 1 / 2 / 3 / 6 beyond the ring edge (design widths; batch of
  measure.py cuts perpendicular to the track's last segment; drawn = track + ring + teardrop fill):
  V047 8.4 / 7.8 / 6.8 / 5.5 / 3.5 vs 6.7 / 6.0 / 5.0 / 4.1 / 3.1; V028 9.0 / 8.5 / 7.4 / 6.5 / 3.4 vs the same drawn;
  V024 8.2 / 7.4 / 6.4 / 5.3 / 3.5; V022 7.9 / 7.5 / 6.3 / 5.4 / 3.2; V021 (S leg) 9.0 / 8.5 / 7.2 / 6.3 / 3.6; V044
  7.7 / 7.0 / 5.9 / 4.8. Photo wider by 1.7 / 1.8 / 1.7 / 1.5 / 0.35 (mean of 6).
- Drawing: via class max_length 7 (0.1778 mm), max_width 12 (0.3048 mm).
- Change: via class about max_width 14-15 (0.36-0.38 mm) and max_length 8.5-9 (0.22 mm); check with the same cuts.
  Rect-land classes fit (U3.1 6.8 / 6.1 / 4.1 / 3.3 vs 7.0 / 5.8 / 4.2 / 3.3; R7.1, R6.2, U4.5 within ~0.5-1);
  P3's lands see D4.
- Crop: `pb_td.png`.

### W13 In1, the 9 GND vias with 45-degree spokes: the X-ray is black on the diagonals
- Vias: V013, V015, V020, V025, V030, V033, V040 (x 165 column), V032, V035 (drawn: relief keep-outs N / E / S / W,
  copper spokes on the diagonals).
- X-ray (level, median of a 2-mil disc at r 13; black = no copper on any layer = 2-4): all four diagonals 2.0 at all 9
  vias; radial profile NE+NW / SE+SW black out to r 19-23. Light at r 13: the column vias E 27-159 and W 250-255 (F's
  E / W spokes, B's W bar); V013 W 188 (N from r 15); V032 E 36 (N from r 17); V035 E 104, S 41. N / S of the column
  vias black over a 17-22 wide lobe (`cut XRay 165 y --dark`: 150.7-167.6 at y 286, 154.5-176.3 at y 320).
- Change: rotate the In1 reliefs to orthogonal spokes where the X-ray is light: column vias [E, W]; V013 [N, W]; V032
  [N, E]; V035 [E, S]; gap ~10 (black to r ~19-21), spoke ~6.7; nothing on the diagonals within r ~19. Number 1 stays
  joined.
- Crops: `mont_xvF1.png` (X-ray with the In1 fill), `xr_col.png`, `xr_col_In1.png`, `xr_in1_cmp.png` (red = In1 fill
  where the X-ray is black).

### W14 In1, 10 numbered GND vias joined solid: the X-ray shows relief gaps
- Vias: V001, V004, V009, V010, V036, V037, V038, V043, V048, V049 (drawn: solid, In1 copper all round).
- X-ray at r 13 (N NE E SE S SW W NW): V001 72 3 230 3 3 3 144 3; V004 159 4 3 3 3 111 3 3; V009 2 2 120 2 12 2 133 2;
  V010 26 3 255 3 26 3 255 3; V036 2 2 71 2 2 2 37 2; V037 159 2 72 2 2 2 118 2; V038 43 2 253 2 4 2 240 2; V043 3 2 5 2
  2 2 235 2; V048 2 3 31 2 2 2 214 3; V049 2 2 181 2 46 3 247 2 (r 16 adds: V001 N 142; V009 S 195; V010 N 100, S 219;
  V037 N 255; V038 N 171, S 71; V043 N 91; V048 S 105; V049 S 141). Every diagonal is black (2-4) at all 10: no copper on
  any layer there, so In1 cannot be solid. xr_in1_cmp: In1 fill over X-ray black around them, 66-714 mil^2 per via.
- Change: In1 reliefs (gap ~10, spoke ~6.7) with orthogonal spokes where the X-ray is light at r 13-16: V001 [N, E, W],
  V004 [N], V009 [E, S, W], V010 [N, E, S, W], V036 [E, W], V037 [N, E, W], V038 [N, E, S, W], V043 [N, W], V048 [E, S,
  W], V049 [E, S, W]. (N / S readings can be shifted ~4-5 mil in x by the faces' parallax; E / W are reliable.)
- Crops: `mont_xvF1.png`, `xr_in1_cmp.png`.

---------------------------------------------------------------------------------------------------------------------

## Doubtful

- **D1 In1 V002** (412.68, 59.14), unnumbered GND (innercheck "same-net"): drawn solid in the plane. X-ray at r 13: E 85,
  W 248, N / S / diagonals 2 (black N and S out to r 17-19, like the "cleared at N / S" vias): not solid. As it is
  unnumbered, an anti-pad (cleared, as the other unnumbered vias) fits the user's numbers; E / W spokes would fit the
  X-ray too. Suggest: anti-pad (or [E, W] spokes); no diagonal copper.
- **D2 H1** (126.22, 84.18): In1 drawn solid. X-ray light right at the pad on W / S / N (r 34: W 255, SW 255, S 223,
  N 128) = joined on some layer; a dark crescent on the E side (r 36-46; SE 20-32 at r 38-42) that the drawing does not
  have. B around H1 is residue (zonecheck EXTRA (150.9, 79.3) 6477 mil^2 is the residue, not a pour error). Not decidable.
- **D3 H2** (652.55, 566.43): keep-out r 45.5 on all layers. F pour edge r 45.2 (radial, gray), X-ray black to r ~43
  (level 10 at r 42, 184 at r 44), B unreadable (stain; zonecheck EXTRA (601.3, 601.7) 4776 mil^2 and (683.3, 533.9) 703
  are a smear over copper, scraped copper shows through at (590-640, 570-620)). Keep r 45.5 (F is the clean face).
- **D4 B.Cu P3 land teardrops**: photo flares ~1 wider than drawn at d 1-2 (P3.16 / .18 / .20 / .14 / .6 / .4: mean
  +1.1 at d 1, +1.0 at d 2, +0.6 at d 3; P3.10 equal). A longer land class for P3 (max_length ~6) would fit; at 1x faint.
- **D5 B.Cu x 165 column**: the W join of V015-V040 to the C?.2 lands reads as a solid bar of almost the land height
  (photo copper in the land-to-ring corners: zonecheck MISSING 6-11 mil^2 per corner, 12 corners); drawn as a 7-wide
  spoke. Faint at 1x.
- **D6 In1 X-ray splits**: black lines (no copper on any layer) the plane covers: x ~300-318, y ~160-350 (left edge of
  the die); y ~198-212, x ~392-459; x ~485-520, y ~250-540 (two streaks); x ~433-448, y ~411-484 (between R6 / R7);
  y ~412-432, x ~253-305; y ~400-419, x ~399-434. Per the user's 4a ("In1's unexplained splits filled by the rules") left
  filled; listed for the S3c page.
- **D7 B.Cu inside the potting** (ZB02, the supposed copper from the screenshot): zonecheck EXTRA / MISSING there are the
  potting surface (X1, C11 lands, (359.1, 107.5) etc.): not readable, not judged.

## Checked and right

- **F.Cu pull-back** (edgeline, raw): left 14.19 / 14.73 / 14.68 / 14.61 (drawn 14.27), right 712.95 / 712.62 / 712.59
  (712.86), top 16.75 / 16.53 / 16.18 / 16.04 (16.12), bottom 628.71 / 629.06 (629.33); with the core offset all within
  ~0.3. The band beyond the pour edge (y 0-16 at the top, the bottom / right edge bands) is the board edge / mask, not
  copper (zonecheck MISSING there ignored).
- **B.Cu pull-back**: left 14.54 / 14.66 / 14.7 (14.54; x ~20 beside R2's lands is the land clearance), right 712.50 /
  712.24 (712.46), top 16.77 / 16.46 (16.45), bottom 629.2 / 629.1 / 629.4 (629.37). The notch beside P3's right row ok.
- **Corner arcs** (rays from the outline's corner centres): F TL 62.5-63.3 vs 62.2-63.1, TR 60.8-61.3 vs 60.9-61.5, BL
  61.6-63.3 vs 62.1-63.5, BR 60.0-60.2 vs 60.5-60.9; B TL 61.3-62.5 vs 61.8-62.8, TR 60.4-60.8 vs 60.4-61.1, BL 61.3-62.2
  vs 62.1-63.3 (one ray 1.5), BR 60.1-60.6 vs 60.3-60.8.
- **F die window ZF03** (keep-out): top edge photo 67.46 / 67.29 vs 67.8 (0.1-0.3 with the offset); right edge 655.35 /
  655.28 vs 655.05; left arc r 65.6-65.7 from (303.11, 133.33) vs 65.5; left free edge x 192.62 / 193.14 vs 192.55; the
  V003 notch x 568.63 vs 568.65; the bottom-left wedge's diagonal and tip on the photo edge at 1x; the bottom-right
  diagonal on the photo edge.
- **F die-attach pad ZF02** (supposed): plausible under the die; joined by V036's 7-wide trace; the neck x 376.65-388.45
  to y 421 then the taper match the bare-gold strip on the photo.
- **F reliefs**: x 165 column E / W spokes in the slot (photo and drawn agree at r 11.5 / 14 / 17, only flank pixels
  differ); V048 four spokes; V040 E / S / W; V002 N / E / W (S on the window edge); V001 E / S / N; V010, V038 four; V004
  one spoke N (the agreed reading); V009, V037 not joined on F (both bare). F pour gaps to other-net vias: the pour edge
  (last r-b crossing, the white rim excluded) at r ~15.5-16 raw vs drawn 15.55; TH1 / TH2 F pour edge r 36.05 / 36.15 vs
  drawn 36.15.
- **B reliefs** (16 rays at r 11.5 / 14 / 17): V009 E / S / W, V010 / V037 / V038 four spokes, V036 E / S / W, V043 N /
  S / W, V049 E / S / W, V048 S + the two diagonal necks, V001 E / W, V013 N / W necks, the x 165 column W; relief outer
  radius on the diagonals photo 18.8-19.4 raw vs drawn 18.65. TH1 / TH2 B gap: photo pad edge 30.3 / 30.4, pour 36.75 /
  36.78 -> 6.4 raw vs rule 6.3.
- **B pad gaps elsewhere**: R5.2 5.95, C13.1 6.36, U4.5 6.04, U4.1 6.0 raw vs 5.85 (ok); U3's lands 6.1-6.6 raw (ok within
  ~0.5).
- **B potting keep-out ZB02**: photo pour edge r 119.17 (median of 16 rays) from (363.41, 131.9) vs drawn circle r 119.2
  centred (363.39, 131.90).
- **B neck under the potting band** (y ~250, x 335-390): photo w 6.09 / 3.77 / 2.69 / 3.46 / 5.68 vs drawn 6.28 / 3.59 /
  2.84 / 3.52 / 5.85; the strip at y ~250 above R3 (x 466-520): photo gap below it 6.5-7.4, drawn edge 249.13 ok within
  ~0.5 at 1x.
- **Teardrops**: rect-land classes on B fit (see W12); bond lands U5.1-U5.16 have none (as required); TP1.1 4.0 / 3.6 /
  3.0 vs 4.5 / 3.9 / 3.2. F junctions V011, V031, V028, V012 by eye at 1x: flares as the photo.
- **In1 plane**: board-edge outline 14.4-712.7 x 16.3-629.4 vs the X-ray's edges 12.5-14.5 / 16.9-17.1 / 627.6-628.9 /
  713.7-714.5 (blurred, the faces' edges at the same place); anti-pads of the non-GND vias r 17.0 vs the X-ray's black
  rings r 16.5-18.7 (circle: V014 17.9, V023 18.3, V041 16.6, V047 18.7, V019 16.5, V046 18.5, V029 17.7); TH1 / TH2
  anti-pad r 36.8 vs X-ray black to r ~36-38; H2 keep-out (D3); the fan field (inner copper, X-ray grey 60-70) is plane;
  the island channels (E1 V006 -> V039, FPA_EN) cleared. **In2: no pour** (teardrop fills only).
- **Joins**: trackcheck F.Cu 13 groups joined, B.Cu 33 joined, 0 open / extra / loose; innercheck with --extra
  V006+V039: 14 joined (number 1 incl. all its vias), 0 open / EXTRA / loose; same-net H1, V002 (D1, D2).
- **DRC**: H1 annular width (step 8), the land 13 / 15 stubs dangling (meant), U5.15 unconnected excluded (the user's 6a);
  no clearance item involving a zone.
