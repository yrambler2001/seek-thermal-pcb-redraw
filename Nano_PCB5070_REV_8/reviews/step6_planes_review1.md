# Board D step 6b -- plane pilot In1.Cu / In4.Cu: independent review 1 (`rdp`)

Judged from the photos and the shared build `work\D` only (`view.py --overlay auto [--fill]`, `items.py`,
`measure.py`, `trackcheck.py`, `zonecheck.py`); the zone / join decision files, the step 6 drafts / surveys and
board A's files were not opened. Crops and listings: `work\D\views\rdp\` (zc_In1.png, zc_In4.png, zc_*_full.txt,
spokes_In1/In4.txt, edges.txt, arcs.txt, split.txt, M_In1_*.png / M_In4_*.png = every joined via).

Reading offset used: In1 / In4 copper reads ~0.5 wider than design, so a photo copper edge lies 0.25 outside the
design edge, a gap / spoke reads 0.5 narrower / wider ("raw" = as measured, "design" = corrected).

## Findings

### W1 -- In4 left edge: the photo's plane edge bends in; the upper-left corner is a large round (biggest difference)
- **Place:** In4.Cu, x 16-38, y 90-690 (VDD ZP02 from the chamfer down to y 677.6, VIN_LDO ZP04 below).
- **Photo** (`measure.py D edgeline In4.Cu 17.5 100 17.5 700 --angle 0 --len 6 --step 10`, and
  `edgeline In4.Cu 26 90 26 160 --angle 0 --len 12 --step 5`; design = raw + 0.25):
  - y 426-690: raw 15.8-16.8, mean ~16.2 -> **design ~16.45** (clean straight etched edge);
  - y 365-425: a ramp, raw 20.3 (365) / 18.4 (376-386) / 17.9 (396) / 17.6 (406) / 17.2 (416) / 16.75 (426);
  - y 150-260: raw 17.5-19.9, mean ~18.6 -> **design ~18.85**;
  - y 263-370: raw 19.6-21.7, mean ~20.4 -> **design ~20.6** (VU056's W lens and VU074's anti-pad merge into the
    edge gap here, as drawn);
  - upper-left corner: not sharp. Design x at y 95.4 / 100.8 / 106.2 / 111.6 / 116.9 / 122.3 / 127.7 / 133.1 /
    143.9 = 37.9 / 34.0 / 31.4 / 28.55 / 25.55 / 23.45 / 22.5 / 22.15 / 20.5. Leaves the chamfer (x+y 132.7, as
    drawn) at y ~93 and fits a round of **r ~80** tangent to the chamfer near (45, 87) and to x ~21 near y 146
    (deviation from the chamfer 0.6 / 2.1 / 4.9 at y 95 / 101 / 106; r 80 predicts 0.8 / 2.2 / 4.3).
- **Not photo distortion:** the GND vias' anti-pads in the same strip sit on the drawn vias (`measure.py D circle
  In4.Cu --at 41.8,160.8 ...`: VU019 +0.41, VU030 +0.07, VU039 +0.31, VU074 +0.29, VL067 +0.03 in x), and the F.Cu /
  B.Cu pour edges on that side are straight (`edgeline F.Cu|B.Cu 10.5 130 10.5 690`: rms 0.17 / 0.19, no bend). The
  ramp at y 365-425 and the r ~80 corner are a clean etched shape, not a tilt (the lower 260 mil are straight).
- **Drawing:** one straight line x 17.5 from (17.5, 115.26) (sharp corner) to 677.6 (VIN_LDO 17.52 below).
  zonecheck: EXTRA (22.2, 125.7) 282 mil^2 **thick 8.1** (the corner), (19.3, 314.2) 139, (18.9, 255.0) 103,
  (19.1, 364.0) 45, (18.6, 198.6) 30, (18.8, 170.0) 26, (18.6, 381.4) 18; MISSING slivers thick 1.5-1.8 all along
  x 16-17.8, y 470-700 (31 + 25 + 25 + 24 + 22 + 16 + 16 + 13 + 12 mil^2).
- **Fix:** ZP04 / ZP02 left side at **x 16.45** for y ~425 down to the bottom-left arc; between y ~370 and ~425 the
  photo's ramp (~4 mil over ~55, ~4 deg; or a short 45-deg jog at y ~400 if only 0 / 45 / 90 pieces are wanted, then
  +-2 mil locally); **x ~20.6** for y ~265-370, **x ~18.85** for y ~150-260 (or one piece at ~19.6 for y 150-370 if
  the orchestrator prefers fewer pieces: then +-1 mil remains); the corner into the chamfer an **arc r ~80** (tangent
  points ~(45, 87) on the chamfer and ~(21, 146)). If the orchestrator reads the bend as photo tilt after all, the
  corner round (8 mil) is still a drawing error, and the line should then sit at the mean (photo fit 17.58 raw ->
  17.83 design).

### W2 -- In1 left edge: the same bend, smaller
- **Place:** In1.Cu x 17-20, y 118-370.
- **Photo** (`edgeline In1.Cu 17.5 100 17.5 700 --angle 0 --len 6 --step 10`, `edgeline In1.Cu 26 90 26 160`):
  y 117-200: raw 18.2-19.7, mean ~19.0 -> **design ~19.2**; y 205-370: raw 17.1-19.3, mean ~18.15 -> **design ~18.4**;
  y 375-600: raw 16.5-17.3 -> design 17.15 (= drawn); y 600-690: raw 15.8-19.6 (a stain in the gap at y 615-640,
  the light edge band below): no clear value, keep 17.18. The chamfer-to-left corner on In1 is sharp (x+y 135.7
  meets x ~19.2 at y ~116.5).
- **Drawing:** x 17.18 from (17.18, 118.85) to 684.8. zonecheck: EXTRA (18.3, 152.7) 154 mil^2 thick 3.0, (18.0,
  223.4) 28, (18.0, 203.6) 25, (17.9, 245.0) 15.
- **Fix:** ZP01 left side x **~19.2** for y 117-200, **~18.4** for y 205-370, 17.18 below ~375 (short ramps), corner
  sharp at ~(19.2, 116.5) on the chamfer line as drawn. (Read as tilt instead, ~0.47 deg here: the line belongs at the
  mean, photo fit 17.74 raw -> ~18.0 design, not 17.18.)

### W3 -- In1 VU061 (360.7, 281.7): the N lens is not on the photo; NE spoke wide, NW a narrow web
- **Photo** (`view.py D In1.Cu 360.7 281.7 50 50 --zoom 9`, crops sp_f_VU061_*.png; spoke cuts at r 13.5 / 15 / 16 /
  17 / 18.5 across the spoke, `measure.py D cut In1.Cu --at ... --angle A+90 --len 7`):
  - north of the disc is VU052's anti-pad (VU052 VDD, (355.6, 262.2), isolated on In1); no relief lens of VU061
    shows outside it: the area at (365-372, 263-272), where the drawn N lens ends at 305 deg, is copper;
  - **NE**: copper 9.98 / 10.38 / 10.88 raw at r 13.5 / 15 / 16 (design ~9.5-10.4), bounded by VU052's anti-pad
    and the E lens;
  - **NW**: a narrow copper web 3.51 / 3.06 / 2.93 / 3.07 / 3.59 raw (constant along r 13.5-18.5; design ~2.5-3.1)
    between VU052's anti-pad and VU061's W lens (centre (349.2, 274.1) -> (345.2, 271.1));
  - W, S, E lenses, SE / SW spokes as drawn (SE 7.76, SW 8.07 raw).
- **Drawing:** pieces 145-305 deg (W + NW + N continuous), 325-35 (E), 55-125 (S): NW spoke none, NE 7.35, N lens
  out to 305 deg. zonecheck MISSING (347.9, 273.1) 25.4 mil^2 thick 3.2 (the NW web), (368.5, 266.9) 21.1 thick 2.8
  (the N lens' end).
- **Fix:** no N lens (VU052's anti-pad takes its place); NE spoke as wide as VU052's anti-pad and the E lens leave
  (~10 design); a NW spoke whose copper VU052's anti-pad cuts to the photo's ~2.5-3 web (with KiCad's d 24.4 anti-pad
  and a 7.35 spoke the web would be ~1.7 and vanish under min_width 2.5: the W lens' top end then has to stop ~1 mil
  short of the drawn 215 deg so the web is ~2.7). No connectivity change either way (SE / SW / NE join).

### W4 -- VL066 / VL070 merge on both planes (In1 and In4)
- **In1** (`measure.py D cut In1.Cu --at 569,693.5 --at 569,695 --at 569,696.5 --angle 0 --len 15 --dark`, and
  vertical at x 566 / 570 / 574): VL066's S lens and VL070's anti-pad (VIN_LDO, isolated on In1) are one dark area
  joined by a neck 16.6 / 9.0 / 6.6 raw wide at y 693.5 / 695 / 696.5 (x ~563.6-572.5); at x 570 the dark runs
  continuously from y 687 to 704.8. **Drawing:** S lens outer edge y 694.4 and anti-pad top 696.7 leave a ~2.3 web
  that the fill keeps beside the pinch: zonecheck EXTRA (566.4, 694.9) 30.5 mil^2 thick 3.0.
- **In4** (`cut In4.Cu --at 564,688 --at 568,688 --at 572,688 --angle 90 --dark`, `--at 568,687.5 --at 568,689
  --angle 0 --dark`): VL066's anti-pad (GND, isolated on In4; it opens into the split) and VL070's N relief lens are
  joined by a dark neck 6.7-7.7 raw wide (x ~565-572); at x 568 / 572 the dark runs 677.5-697.6. **Drawing:** a ~2.3
  web with cusps: EXTRA (566.8, 687.1) 13.5 and (571.7, 687.7) 8.1 mil^2.
- **Fix:** on each layer a small keep-out (zone hole / rule area, no net) bridging the two items across x ~564-572 at
  the pinch (In1 y ~693.5-697.5; In4 y ~685.5-689.5), so the web is cut as on the photo. (The original evidently
  dropped webs this thin; the plane survey's narrowest webs were 5.2-5.6.)

### W5 -- In4 split VDD / VIN_LDO just left of the T-junction is narrower (x ~140-163)
- **Photo** (`measure.py D cut In4.Cu --at X,681.87 --angle 90 --len 9 --dark` at x 60 / 95 / 100 / 105 / 135 / 140 /
  143 / 150 / 158 / 161 / 200; bare crop In4_T_bare.png): the gap is 7.5-8.2 raw (design 8.0-8.7) at x 60-140 and at
  x 200, but **6.0 / 6.4 raw at x 150 / 158** (7.45 / 7.36 at x 143 / 161 where it widens into its ends); its top
  edge runs straight at **y ~679.4 raw (design ~679.2)** from x ~137 (where VL061's anti-pad and VL069's N lens take
  over) to the T at x 163; bottom edge ~685.5-685.8 raw (design ~685.8-686.0, = drawn within noise). So the VDD web
  under VL059's anti-pad (VL059 GND, isolated on In4, bottom edge ~674.9) is ~4.3 wide on the photo.
- **Drawing:** VDD bottom edge y 677.62 for x 17.5-163.2 (web 2.7). zonecheck MISSING (152.1, 678.6) 20.2 mil^2.
- **Fix:** ZP02's bottom edge at **y ~679.2 for x ~137-163.2** (0 / 90 deg jog at x ~137, inside VL061 / VL069's
  clearance where it does not show), the VIN_LDO edge unchanged. The T-junction itself (vertical gap x 163.2-171.7,
  photo 7.71-8.09 raw centred 167.5-167.6) is right.

### W6 -- In4 right-edge notch between VL022 and VL031: its lower end continues below VL031's anti-pad
- **Photo** (`edgeline In4.Cu 618 440 618 530 --angle 0 --len 6 --step 3`; crop In4_r505.png): notch edge raw
  618.4-618.6 at y 464-477 (design 618.2, drawn 618.08: right); both ends run into VL022's / VL031's anti-pads; below
  VL031's anti-pad the edge comes back only gradually: raw 618.36 (506) / 619.86 (509) / 620.65 (512) / 619.95 (515)
  / 620.98 (518) / 621.43 (521) / 621.74 (524) -> design 618.1 -> 621.5 over y 506-524.
- **Drawing:** notch y 455-493, then x 621.73. zonecheck EXTRA (620.8, 510.4) 31.5 mil^2 thick 3.5.
- **Fix:** ZP03's right edge: from the notch (618.08) continue down to y ~506 (under VL031's anti-pad), then a
  straight slope to (621.73, ~522).

### D1 -- In1 left-column reliefs sit ~1-1.8 mil right of their vias (no change proposed)
- VU010, VU019, VU030, VU039, VL039, VL067 (x 37-42): relief centre from the W / E gap centres (`cut In1.Cu X Y
  --angle 0 --len 26 --dark`) and circle fits (`circle In1.Cu --at ... --rmax 22`): **dx +1.51 / +1.80 / +1.08 /
  +0.87 / +0.89 / +1.2-1.75**; the gaps there read narrower (W / E 6.8-7.5 raw vs 7.8-8.4 elsewhere) and the spokes
  wider (8.2-10.2 raw), i.e. copper reads ~0.5 wider in that strip. The holes on In1 move with the reliefs
  (hole - relief 2.6-2.8 in x, as elsewhere), while the isolated vias' anti-pads in the same strip read +0.3 / +0.5 /
  +0.65 / +0.5 (VU056, VL045, VU011, VU020) and the same GND vias' anti-pads on In4 +0.0-0.4. Net offset beyond the
  In1 photo's local registration ~+0.4-1.3. KiCad's relief is concentric with the via and the vias are fixed: leave
  it. zonecheck shows it as paired MISSING / EXTRA crescents thick 2-2.5 (e.g. (23.9, 160.5) 44, (54.9, 122.6) 36,
  (62.2, 122.0) 22 mil^2).

### D2 -- In1 VL066 (570.1, 674.2): relief at (568.7, 675.3), i.e. (-1.4, +1.1) from the via (no change proposed)
- `cut In1.Cu 570.1 674.2 --angle 0/90 --len 24 --dark`: W / E gap centres 553.00 / 584.43 -> x 568.72; N gap 659.50
  + r 15.85 -> y 675.35; circle fit (568.73, 675.29). But the In1 photo is shifted the same way there: VL055's
  anti-pad (-1.35, +0.45), VL070's (-0.9, +0.9) (`circle In1.Cu --at 575.4,639.2 --at 568.6,708.9`), while on In4
  VL066's anti-pad is at (-0.6, +0.4). Beyond the local registration ~(-0.3, +0.5): noise. The relief is drawn right;
  only its merge with VL070 (W4) needs a change.

### D3 -- single spokes reading 1-1.5 narrower (optional)
- VU074 SE (In1): 7.52 / 6.47 / 6.09 / 6.30 raw at r 13.5-17 -> design ~5.9 (drawn 7.35); no scratch on it; below
  zonecheck's tolerance. Optional `spoke_w` ~5.9 for SE.
- VL039 NW (In1): 6.75 / 6.56 / 5.8 / 5.4+0.7 / 6.6+1.6 -> design ~6.2 (drawn 7.35), a scratch crosses: leave.
- VL007 SW (In1): copper ~5.9 raw across, broken by the radial scratch fan (levels 137/209 instead of ~120/225):
  design ~5.4 vs drawn 4.74; SE 4.94 raw (design 4.4) vs drawn 4.94. Both within ~0.7: leave.

### D4 -- In1 notch-left concave corner reads ~1.2 tighter on its lower half (minor)
- Radial edges from (78.01, 783.62) (`arcs.txt`): design r 38.6 / 38.3 / 37.1 / 37.4 / 37.5 at 280 / 300 / 315 / 330
  / 350 deg vs drawn 38.65. zonecheck MISSING (107.8, 760.3) 17 mil^2 thick 1.8. Optional refit (e.g. r ~37.4 with the
  same tangent at the flat); In4's same corner reads 0.4-1.05 tighter (noise to minor).

## zonecheck blobs larger than a few mil^2 (both layers, `zonecheck.py D In1.Cu|In4.Cu --top 400`)

| layer | blob (centre, area mil^2) | verdict |
|---|---|---|
| In1 | MISSING (103.3, 812.9) 494, (158.8, 869.7) 168, (12.9, 662.2) 155, (146.5, 837.1) 112, (55.9, 757.1) 107, (8.9, 452.4) 31, (8.9, 472.2) 22 | **photo effect**: the light board-edge band between the board edge and the plane's pull-back (smooth light teal, `level` 216-220 with p10-p90 ~8 wide; copper 223 with p10-p90 ~44 and the beige scratch texture; laminate 140); the plane edges there are where drawn (notch L raw 116.05, tongue L ~176) |
| In1 | left-column crescents (23.9, 160.5) 44, (24.1, 197.3) 39, (54.9, 122.6) 36, (54.7, 159.0) 36, (23.7, 236.4) 33, (39.1, 210.9) 31, (38.4, 136.8) 29, (24.1, 118.6) 29, (54.5, 199.3) 26, EXTRA (62.2, 122.0) 22, (62.2, 161.9) 21, (31.2, 157.7) 20, (49.7, 679.8) 23, (21.4, 547.3) 20 | D1 (relief offset / copper reads wider; no change) |
| In1 | EXTRA (18.3, 152.7) 154, (18.0, 223.4) 28, (18.0, 203.6) 25, (17.9, 245.0) 15 | W2 |
| In1 | EXTRA (18.9, 659.3) 60 | left edge at y 650-671 next to a stain in the gap (raw 15.8-19.0): photo effect, keep 17.18 |
| In1 | EXTRA (577.6, 383.5) 108, (605.3, 344.3) 49, (605.3, 376.5) 30, (577.0, 374.5) 23, (587.0, 384.3) 21, (570.5, 373.0) 17 | **photo effect**: the fan of dark radial grinding scratches over VU073 / VL007 (x 565-610, y 325-395); copper texture continues under them |
| In1 | MISSING (347.9, 273.1) 25, (368.5, 266.9) 21 | W3 |
| In1 | EXTRA (566.4, 694.9) 31 | W4 |
| In1 | MISSING (557.6, 672.0) 32, (588.6, 669.5) 20, (573.8, 687.2) 29 | D2 (VL066 relief vs photo registration) |
| In1 | EXTRA (111.6, 27.5) 48 | photo effect: brownish stain on the copper at the chamfer-top corner (edges along (105,15)-(120,30) jump in and out of the stain; the copper texture runs through) |
| In1 | EXTRA (180.9, 930.5) 40, (198.2, 938.1) 33, (207.1, 939.0) 26 | photo effect: reddish stain on the tongue tip (copper texture continues); tip edge raw 940.3-940.4 there = drawn |
| In1 | EXTRA (124.1, 683.3) 28 | photo effect: a dark pit on VL061's disc rim (only at x 120-128; VL061's relief otherwise centred: N gap 657.58 -> y 673.5, W gap 106.86 -> x 122.76) |
| In1 | EXTRA (212.9, 19.4) 25, (200.2, 39.1) 22 | photo effect: a nick in the top edge and a scratch (top edge raw 16.7 mean, rms 0.6) |
| In1 | EXTRA (620.1, 325.6) 20, (619.5, 102.2) 18, (619.9, 361.9) 11, (619.8, 470.3) 16 | small bites / E-lens merges at the right edge (raw 618-619.5 at single spots; mean 621.1 = drawn): photo nicks, leave |
| In1 | MISSING (164.0, 273.0) 13, (157.8, 309.0) 8 | VU057 / VU058 necks between the merged N / S lenses, top edge ~2 lower on the photo: minor, leave |
| In1 | MISSING (614.9, 379.3) 19 | VL007's E lens ends ~3 higher on the photo (SE spoke region): minor, leave |
| In1 | the ~200 small MISSING crescents (11-25 mil^2, thick 2-2.6) on the +x side of isolated vias, e.g. (537.5, 374.4), (516.6, 442.8), (39.0, 637.7), (585.7, 640.2) | photo effect: the plated barrel / hole sits ~3 mil right of the artwork (outside zonecheck's d 10 exclusion), or the In1 local registration (VL055 -1.35) |
| In4 | EXTRA (22.2, 125.7) 282, (19.3, 314.2) 139, (18.9, 255.0) 103, (19.1, 364.0) 45, (18.6, 198.6) 30, (18.8, 170.0) 26, (18.6, 381.4) 18, (18.4, 182.4) 12; MISSING (17.1, 560.4) 31, (17.1, 644.4) 25, (17.1, 665.1) 25, (17.2, 605.5) 24, (17.1, 625.7) 22, (17.2, 478.8) 16, (17.2, 524.4) 16, (17.7, 692.9) 13, (17.2, 492.3) 12 | W1 |
| In4 | MISSING (152.1, 678.6) 20 | W5 |
| In4 | EXTRA (620.8, 510.4) 32, (617.2, 483.1) 11; MISSING (619.2, 446.9) 14 | W6 / the notch ends in VL022's / VL031's anti-pads |
| In4 | EXTRA (566.8, 687.1) 14, (571.7, 687.7) 8 | W4 |
| In4 | EXTRA (43.4, 732.6) 20, (27.4, 715.9) 13 | photo effect: jagged grinding bites in the bottom-left arc's copper edge (radial r design 59.4 / 59.4 / 58.7 / 59.95 vs drawn ~59) |
| In4 | MISSING (202.2, 940.7) 16, (185.1, 940.7) 16; EXTRA (458.8, 939.7) 11 | the tip edge's photo tilt (raw 941.3 at x 182 -> 939.3 at x 460, -0.41 deg): tilt rule, drawn flat at the mean, right |
| In4 | MISSING (502.7, 259.1) 19, (522.0, 503.8) 18, (529.0, 314.4) 12, (521.7, 274.4) 12 (thick 1.5-2.1) | split edges / VU064's N lens end within ~1-1.5 locally: leave |
| In4 | the other ~130 small MISSING (11-15, thick ~2) and EXTRA (<= 7, thick 1-2) | barrel crescents at isolated vias; top edge x 480-535 reading 0.5 lower: noise |

## What I checked and found right

**Connectivity.** `trackcheck.py D In1.Cu`: 1 group joined, 0 open / extra / loose; `In4.Cu`: 3 groups joined, 0
open / extra / loose. Every one of the 153 vias on both layers: photo brightness at r 9 W / N / S of the via
(`measure.py D level LAYER --r 1.2 --at ...`, batch `joincheck.py`): copper (joined) vs dark (anti-pad) matches the
drawing on both layers, no via differs or is ambiguous. In1: the 39 GND vias joined, all others isolated (incl.
USB_GND_CONN VL074 / VL075). In4: the 15 VDD, 5 +2V8, 2 VIN_LDO vias joined to their own region, all others isolated.

**Reliefs** (every joined via looked at, crops M_In1_00..04, M_In4_00..02; spokes cut at r 16 across each 45-deg
spoke, gaps on the 0 / 90 axes, `spokes_In1.txt` / `spokes_In4.txt`; low single readings re-cut at r 13.5-18.5):

| layer | via(s) | photo | drawing |
|---|---|---|---|
| In1 | VL003, VL005, VL009, VL012, VL015, VL018, VL026, VL030, VL041, VL042, VL043, VL052, VL057, VL071, VU001, VU003, VU015, VU024, VU027, VU045, VU046, VU065, VU067 | 4 spokes, raw 7.2-8.5 (design 6.7-8.0, mean ~7.4); gaps raw 7.5-8.7 (design 8.0-9.2); centres within +-0.5 where both gaps are free (VL012 +0.08 / +0.01, VL015, VL052, VL057, VU003, VU015, VU045 ...); lone low readings (VL009 NW, VL059 NE, VU015 SW, VU046 SE, VU065 NE) are scratches across the spoke (re-cut: 7.3-8.8 in total) | right |
| In1 | lenses shared / merged: VU010-VU019-VU030-VU039 chain, VL009 / VL015, VU073 / VL007, merges into neighbouring anti-pads (VL003, VL005, VL041, VU001, VU046, VU038, VU061, VL061 / VL069 ...) | merged | merged (union of the pieces), right |
| In1 | VU038 | NE spoke absent (E lens runs into the anti-pad above) | right |
| In1 | VU057 / VU058 | solid copper between the two discs; N lenses joined by a neck at ~(160, 278), S lenses at ~(160, 306); VU057 NW / SW, VU058 NE / SE spokes 7.5-8.3 raw | right |
| In1 | VL059 / VL061 | solid copper between; VL059 N / E / S lenses, NE (8.1 raw, a scratch at r 16) and SE spokes; VL061 W / N / S lenses, NW / SW spokes | right |
| In1 | VU073 / VL007 | shared lens; VU073 SW absent (W lens runs into the lens), SE / NE / NW present; VL007 NW 7.40, NE 6.25, SE 4.94 raw, SW ~5.9 raw (scratched); both E lenses open into the edge gap | right (D3 notes) |
| In1 | VU074 | relief open to the edge gap on the W; only SE and NE spokes | right (SE width D3) |
| In1 | VU061 | see W3 | W3 |
| In1 | VL066 | 4 spokes; position D2; merge W4 | W4 |
| In4 | VL008, VL028, VL035, VL045, VL046, VL063, VL069, VL070, VU004, VU007, VU011, VU020, VU026, VU031, VU040, VU042, VU056, VU063, VU068, VU072 | 4 spokes raw 7.3-8.7, gaps raw 7.6-8.8, centres within +-0.5 (VU056 +0.8, In4's left strip); lenses merged in the VU011-VU040 chain, VU072 / VL008, and into anti-pads / the split (VL063 S, VL069 N, VL070 N, VU056 W into the edge gap); VU007 NW, VU011 SW, VL045 NW low single readings are scratches (re-cut totals 7.3-8.8); VU007 NE ~6.4 raw where VU003's anti-pad cuts it (the rule does that) | right |
| In4 | VU052 | SE spoke absent (merged into VU061's anti-pad) | right |
| In4 | VU064 | W and S lenses open into the split; all four spokes 7.6-8.1 raw, the SW one a stub to the split's chamfer (7.7 at r 16, 5.7 at r 18.5) | right |

**Edges per segment** (design = photo edge moved 0.25 into the copper; `edges.txt`, `arcs.txt`):

| segment | In1 photo -> design / drawn | In4 photo -> design / drawn |
|---|---|---|
| top | y 16.71 (rms 0.6) -> 16.96 / 16.95 | 15.78 -> 16.03 / 16.10 |
| right | x 621.12 -> 620.87 / 621.11 | 621.98 -> 621.73 / 621.73; notch 618.2 / 618.08 (W6) |
| left | W2 | W1 |
| chamfer | x+y 135.38 -> 135.73 / 136.03 | 132.33 -> 132.68 / 132.76 |
| corner chamfer-left | sharp | r ~80 (W1) |
| top-right arc | r 56.7-57.35 -> 56.5-57.1 / 56.85 | 60.17-60.97 -> 59.9-60.7 / 60.46 |
| bottom-right arc | 59.72-59.87 -> 59.5-59.6 / 59.21 | 58.0-58.1 -> 57.75-57.85 / 57.81 |
| bottom-left arc | ~59.7-60.6 / 60.11 (edge band in the way at 150-165 deg) | 58.7-59.95 / 58.9-59.2 (grinding bites) |
| body flats | y 745.2-745.35 -> 745.0-745.1 / 744.95; right 746.1 -> 745.85 / 745.80 | 745.5-745.6 -> 745.3 / 745.47-745.65; right 745.1-745.3 -> 744.9-745.05 / 744.95 |
| notch concave L / R | D4 / 37.45-37.95 vs 37.8 | 35.3-36.15 vs 36.4 (minor) / 39.3-40.1 vs 40.0 |
| notch side L / R | x 116.05 -> 116.3 / 116.68; 524.48 -> 524.23 / 524.02 | 114.13-114.75 -> ~114.7 / 114.89; 524.15 -> 523.9 / 523.84 |
| notch outer corner L | nearly sharp: r ~2.4 / 1.65 (bisector edge at (116.92, 814.08)) | **round r ~23.4** (radial 23.1-24.1 raw) / 23.75 |
| notch outer corner R | r ~4.6 / 4.05 | r ~7 / 4.85 (1 mil at the corner) |
| step L / R | y 814.59 -> 814.34 / 814.56; 814.83 -> 814.6 / 814.60 | 814.3 -> 814.05 / 814.22; 814.28 -> 814.03 / 813.95 |
| shoulder L / R | r 23.4-23.7 / 23.86; 22.85-23.45 / 23.25 | 23.2-23.5 / 23.3; 23.45-24.15 / 23.81 |
| tongue L | x ~176.0 (842-875), bulge 178.2-180.0 (883-911), ~176.1 (920-936) -> drawn 176.15 / arc to 179.73 / 176.08: right | 174.0 (842-871) -> 174.25 / 174.22; step at y 875-882; 177.5-178.2 (883-907) / 178.01; 176.4-177.2 (911-936) / 177.27: right |
| tongue R | 464.6-465.2 (842-871) / 464.57; dent flat at raw ~461.0 (883-907) vs drawn arc peak 459.88 (0.9 deeper in its middle, ends fit); 465.0-464.3 (920-936) / 464.40 | straight, tilted 0.6 deg: 465.33 -> 464.45 raw / 465.24 -> 464.43: right (no dent on In4's plane) |
| tip, tip corners | 940.87 -> 940.6 / 940.74; corners small rounds (r ~7 left, ~3-4 right) as drawn | tilt -0.41 deg, mean as drawn; corners sharp as drawn |

**In4 split** (`split.txt`; `cut In4.Cu --dark` across each piece at 2-5 points on the drawn gap centre): every piece
a-w lies on the photo's gap (centre within 0.0-0.5: a 168.77-168.93 / 168.97; b x+y 706.52 / 706.34; d (the
45-deg chamfer at (506, 310.6)) x-y 204.05-204.48 / 204.36; f 236.25-236.69 / 236.25; g x 567.72-568.09 / 567.86;
h x+y 1044.5 / 1044.66; i y 499.91-500.15 / 500.17; j x-y -146.9..-147.5 / -147.37; k 469.69-470.19 / 469.83;
l -300.5..-300.8 / -300.87; m 460.97-461.22 / 461.02; n x+y 561.1-561.4 / 561.32; o x 80.29-80.37 / 80.52;
p x-y -425.1..-425.7 / -425.55; q x 167.52-167.58 / 167.45; r y 682.05 (x 80) / 681.87; s 681.91-682.23; t x-y
-416.2..-416.3 / -416.06; u 696.59 / 696.46; v x+y 1223.6-1223.7 / 1223.71; w 674.62-674.73 / 674.65), widths 7.4-8.5
raw (design 7.9-9.0, decided 8.5) where no anti-pad / lens merges; c (x 501.6-510.1) is merged with three anti-pads
and VU064's W lens along most of its length, its free edges within ~1.5. Only the stretch left of the T-junction
differs (W5). The T-junction corners are sharp on the photo, as drawn.

## Orchestrator's decisions (2026-11-24)

Re-measured before deciding (`measure.py D edges In4.Cu 3 Y 40 Y --thr 177`, `edges In1.Cu ... --thr 184`, `cut In4.Cu X 679
--angle 90 --dark`, `edges In4.Cu 600 Y 636 Y --thr 177`; raw values):

- **W1 adopted.** In4 left edge raw 18.72 / 18.75 (y 160 / 200), 20.25 / 20.66 / 20.04 (y 240 / 320 / 360), 18.21 (400), 17.08
  (440), 16.11 / 16.16 (500 / 600): the edge bends in by up to ~4 at y ~240-370 (design ~18.95 / ~20.6 / 16.4), as the
  review and the drafter both found; not distortion (the F.Cu / B.Cu edges on that side are straight, In4's anti-pads sit
  on their vias). The user's per-segment choice is about tracing the photo: the drafter traces the bend (straight pieces
  where the photo's edge is straight, the round into the chamfer as on the photo).
- **W2 adopted for the top only.** In1 left edge raw 19.66 (y 140), 18.59 (180), 17.99 (240), 17.32 (300), 16.98 (420); with
  the In1 left-column shift (-0.68, drafter; the review's D1 sees +0.3..+0.65 nearby) and +0.25: 19.25 / 18.15 / 17.55 /
  16.9 / 16.55 design. Above y ~210 the edge bends in (~1-2 beyond the drawn 17.18): trace it; below, the drawn 17.18 is
  within ~0.4 (the review's 18.4 for y 205-370 is without the shift).
- **W3 adopted** (VU061's In1 relief as the photo shows: no N lens, VU052's anti-pad in its place, NE spoke ~10, the NW web).
- **W4 adopted** (the dark neck merging VL066's relief / anti-pad with VL070's on both layers: a small keep-out bridge).
- **W5 adopted.** Gap raw 6.50 / 6.54 at x 148 / 155 (centre y 682.5) vs 7.4-7.9 at x 140 / 162 / 220: the split's upper edge
  at ~679.2 for x ~137-163.
- **W6 adopted.** Right edge raw 620.6 / 619.9 / 621.3 / 621.7 / 622.1 at y 510 / 515 / 520 / 525 / 535: below VL031's
  anti-pad the edge slopes back over ~15 mil (drawn straight back).
- **D1-D4 not changed** (registration / scratches / below ~1.5 mil: the no-over-polishing rule); D3 (VU074's SE spoke ~5.9
  vs 7.35) noted, not changed.
- The fixes go back to the drafter `dzp` (who re-measures each and confirms or says why not), then the orchestrator checks
  the rebuilt shared board.
