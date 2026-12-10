# Board D step 6c: In2.Cu pours, independent review 1 (reviewer `rd2`, 2026-11-24)

Judged from the In2 photo and the shared build `work\D` only (view.py `--overlay auto [--fill]`, items.py, measure.py,
zonecheck.py, trackcheck.py, the agreed reading `D\netlist\team1\In2.Cu.yaml`). No decision file, drafter report or
board A file opened. Crops: `work\D\views\rd2\`. Raw photo readings are given as measured; design = raw - 0.4 for copper
widths, raw + 0.4 for gaps (In2 offset).

Drawing seen: one GND zone ZI201 over the whole layer (cut by the rules), the no-net island ZI202, 17 pad zones
(PZ2_*), GND tracks TGI2001-TGI2006 and T2018.

## Findings

### W1 -- the neck left of VU029 is missing (597.4, 165-183)
- Photo: a clean vertical copper neck between the J3_7 trace (x 587.4) and VU029's anti-pad. `measure.py D cut In2.Cu 597 Y
  --angle 0 --len 7` at y 170 / 172 / 174 / 176 / 178: centre x 597.52 / 597.26 / 597.36 / 597.35 / 597.52, width 4.25 / 4.22 /
  4.20 / 4.08 / 4.32 raw (design 3.7-3.9); it widens into the pour at y 164 (7.8) and y 184 (8.6). Gap to the J3_7 trace
  5.8 raw (`cut ... 598 174 --angle 0 --len 50`: trace 585.1-589.4, neck 595.2-599.5); the neck's right edge touches the
  anti-pad (`circle ... 611.3 173.6`: r 12.36 about (611.47, 173.67) -> left edge 599.1).
- Drawing: no copper there (7.3 from the trace + anti-pad r 12.725 leave ~2.1 < min width 2.5). zonecheck MISSING
  (597.5, 173.7) 13.1 mil^2, thick 3.1. Connectivity is not affected (the pieces above / below VU029 are joined by the right
  strip x 624.0-628.35, which the photo also has: 4.19 wide at y 174).
- Fix: a GND track `w: 3.5` on x 597.4 from (597.4, 165) to (597.4, 183) (ends inside the pour on both sides).

### W2 -- the neck between VU059's pad gap and VU066's anti-pad is missing (232.5, 312.1)
- Photo: `cut In2.Cu X 310 --angle 90 --len 12` at x 230 / 232.5 / 235: copper centre y 312.02 / 312.08 / 312.04, width 3.93 /
  3.45 / 3.64 raw (design 3.0-3.5). Above it the gap to VU059's pad 6.81 raw (`cut ... 232.5 305 --angle 90 --dark`: pad
  edge 303.55, neck 310.4-313.8); below, the neck touches VU066's anti-pad (`circle ... 230.7 325.7`: r 12.52 about
  (230.65, 326.06), top 313.54).
- Drawing: the pour stops on both sides (7.45 from VU059's pad + VU066 anti-pad r 12.725 leave ~1.8). zonecheck MISSING
  (232.2, 312.2) 9.3 mil^2, thick 3.0. Both sides are g22 and the drawing joins them below VU066 (crop `vu066w.png`), so
  connectivity is right; the gap shows at review scale.
- Fix: a GND track `w: 3.5` at y 312.1 from x ~228 to ~237 (or accept as cosmetic).

### W3 (minor) -- tongue tip, bottom-left corner radius (164-174, 938-948)
- Photo: radial `edges` from (169.0, 943.0) at 90-180 deg (15-deg steps): r 4.87 / 5.14 / 5.21 / 4.46 / 4.51 / 4.70 / 4.63 -> a
  corner r ~4.8; the left side runs at x 164.1-164.4 down to y ~943 and the tip at y 947.5-947.9 out to x ~167.5.
- Drawing: arc r 9 about (173.84, 938.58); at 45 deg the drawn corner is ~2.4 inside the photo's. zonecheck MISSING (167.5,
  945.8) 9.4 mil^2. (The right tip corner matches: photo r 16.6-17.5 about the drawn centre (457.41, 930.94), drawn 16.64.)
- Fix: corner arc r 4.8 about (169.64, 942.78) between the drawn left side x 164.84 and tip y 947.58.

### D1 -- thin edge neck right of VL022 (627.4, 443-454)
- Photo: a copper strip between VL022's anti-pad and the right pull-back, `cut In2.Cu 626 Y --angle 0 --len 6 --thr 165` at y
  443 / 446 / 448.5 / 451 / 454: width 4.27 / 3.31 / 2.64 / 3.05 / 4.21 raw, centre 626.8-627.5 (design 2.2-2.9 at the
  narrowest); the board-side edge here reads 628.8.
- Drawing: none between y ~446 and ~451 (628.35 - anti-pad edge 626.33 = 2.0 < 2.5). zonecheck MISSING (627.7, 448.6) 11.4
  mil^2. No connectivity effect (copper all round VL022).
- Doubtful: the neck is at / below the pour's min width. Optional: a GND track `w: 2.5` on x 627.4, y 443-454; otherwise accept.

### D2 -- finger tip at VL040 stops ~5 mil short (543-547, 536-541)
- Photo: the pour finger between the diagonal trace (x+y ~1070.1) and VL040's anti-pad tapers on to ~(546.5, 536.5):
  `cut ... --angle -135 --thr 165` at x-y 3 / 7: width 3.84 / 1.95 raw; its gap to the trace 6.5-6.85 raw (= the rule); the
  photo anti-pad r 12.26 (`circle ... 557.2 542.6`) is ~0.3 smaller than drawn.
- Drawing: tip at ~(543.3, 540.1), where the remaining width falls under min width. zonecheck MISSING (544.9, 539.2) 6.3.
- Dead-end tip, no join: accept (min width), unless the orchestrator wants such tips as short tracks.

### D3 (systematic, accept) -- sharp fill points between two clearance shapes
- KiCad's fill keeps sharp convex points where two clearance shapes meet; the photo's are rounded (etching). EXTRA 4-9 mil^2,
  <= 2.7 thick, at the dog-bone anti-pads VL060 / VL064 (316.5, 661.9), (325.9, 676.4) and VU071 / VL004 (350.3, 344.6),
  (367.0, 348.0); VU063's tip (460.2, 275.2), (460.8, 299.9); VU043 (339.3, 237.0), (312.2, 237.0); the VL005-island wedge
  tip (245.1, 389.4); VL056 (361.7, 624.5); VU036 (500.6, 202.5); VL006 (484.4, 343.9). Same kind as the accepted round
  cut-out corners: no change proposed.

### Note outside the pours (step-5 track)
- T2007/6 (J3_7) in its last ~8 mil before VL056: photo centreline x+y 998.5 / 997.8 / 997.4 at x-y -265 / -268 / -271
  (`cut ... --angle 45 --thr 165`) vs drawn 1000.45 (x+y 1000.3-1000.6 further up, matching); EXTRA (366.1, 635.7) 14.1 +
  MISSING (363.3, 633.6) 7.1. A dark scratch runs along it and it may be flare; for the track reviewer, not a pour error.

## Checked and found right

| what | result |
|---|---|
| trackcheck `D In2.Cu` | 22 groups joined, 0 open, 0 extra joins; 1 loose = ZI202 (the floating island, kept by the user's rule) |
| other-net / isolated items | no EXTRA JOIN; GND VU045 stays a barrel in the dark channel (photo: no copper reaches it); VU038 and VL005 islands on their own |
| GND vias solid | VU001, VU027, VU038, VU061, VL009, VL043 (pad zones) and the vias in the pour solid, as the photo |
| trimmed pads: gap per trimmed side (raw, `cut --dark`) | VU001 S 4.16; VU027 NE 3.97-4.32; VU038 E 3.98 (g02 trace); VU035 E 3.7, S 4.5 (to VU038's pad); VU059 N 4.42, NW 3.79; VU061 S 3.96; VL009 NE 4.09; VL043 NE 2.56. zonecheck `--tol 0.6` in a +-16 box at each of the 17 pad-zone vias: no blob > 6.9 mil^2, all <= 1.8 thick (the larger ones are the +3-mil drill offset) |
| top edge | photo fit y 9.84 (9.5-10.2, rms 0.2); drawn 10.06 |
| right edge | photo fit x 628.54 (628.0-629.0); drawn 628.35 |
| chamfer | photo x+y 122.7-123.4 (14 points, rms 0.16); drawn 123.73 (0.5 perpendicular); both end blends match the crops |
| left edge, per drawn segment | y 110-133: 12.0-13.1 (13.05); y 135-161: 10.6-13.4, mean ~11.7 (11.62); y 165-224: 12.1-15.4, mean ~13.6 (13.84; a 1-1.5 bulge at y 172-192 = EXTRA (14.9, 177.6)); y 241-306: ~10.0 (10.21); y 306-392: ~11.1 (11.2); y 396-690: ~9.9 (10.21). The steps are real |
| body corners | TR photo r 66.7-67.5 (drawn 66.84); BR 62.8-64.1 (63.5); BL 58.5-60.4 (58.79) |
| left notch | fillet r 34.7-36.6 with a brown rim on the photo (drawn 35.5; EXTRA (88.5, 751.6) 41.5 and its neighbours = the rim); side x 107.6-108.1 (108.22); inner corner (108.2, 820.8) as the crop; step y 820.2-821.3, fit 820.78 (820.79); shoulder fillet matches (EXTRA (160.4, 821.4) = a diagonal stain, crop `shoulderL_raw.png`) |
| right notch | fillet r 34.1-34.5 (34.46); side x 530.7-530.9 (530.64); step y 820.6-821.8 (821.40); shoulder r 14.3-15.5 (15.0) |
| tongue right | x 474.35-475.3 for y 840-877 (474.55); dent 471.1-471.6 for y 882-910 (471.22), ramps 474.3 / 473.0 / 471.8 at y 878 / 880 / 882 and 472.4 / 473.6 / 474.2 at 912 / 914 / 916 (drawn 877.5-883, 909.5-915.5); below 474.0-474.4 (474.05) |
| tongue left | x 169.8-170.9 for y 840-889 (170.30; 173.8 at y 861 = scratch); ~169.0-169.6 for y 891-910 (169.10; a dark line inside the copper at y 895-905); ramp 168.7 / 167.2 / 165.7 at y 911 / 914 / 917 (drawn via (166.76, 913), (166.10, 916)); 164.1-164.7 for y 923-938 (164.84) |
| tongue tip | y 947.4-948.1 (947.58) |
| brief's finger tips | J3_6 via column (VU070 / VL006 / VL014 / VL017, tips at x ~488), VU023, VU052 (both), VU068, VU041 / VU042 waist, VU072 (its anti-pad merges with the J3_7 channel: dark on both; tips at (543, 331) / (542, 346) within ~1-2) |
| VU045 channel | pour edges along y ~200 and the U0_RXD / SPIFI_MOSI traces as the photo |
| GND tracks on the photo's strips | TGI2001 x 544.3 (photo 543.7-544.9, w 3.6-4.8 raw); TGI2002 (photo 572.97 / 572.13 / 571.43 at y 122 / 125 / 128 vs drawn 572.95 / 572.17 / 571.4); TGI2003 (photo 549.4 at y 205, 547.2 at 212); TGI2004 x 468.6 (photo 468.6-469.1, w 3.8-4.3); TGI2005 y 416 (photo 415.8-416.1, w 3.6-4.2) and its diagonal x-y 8.1 (photo 8.0-8.1, w 3.9-4.3); TGI2006 x+y 1020 (photo 1019.7-1020.2, w 3.6-4.1; tip (476.0, 544.0) vs drawn end + cap (475.7, 544.3)); T2018 x 566.2 (photo 565.75-566.43) |
| VL005's island | wedge (240-273, 389-417) and the piece x 445-490, y 425-458 as the photo |
| floating island ZI202 | left edge x ~102, top tip y ~123.5, bottom tip (103.5, 263), the VU011 / VU020 / VU031 / VU040 anti-pad lobes: as the photo |
| pockets / channels | g21's east-end pocket (VL020 / VL023), channel x 366-374 between VL056 / VL058 |
| pour-to-trace gaps (raw) | g03 x 93: 6.85 / 7.12; g02 x 534.6: 6.68 / 6.55; g17 (wide): 6.83 / 6.77, 7.47 / 6.69; g07 y 247 top: 7.05-8.13; the user's point (290.5, 468.2): 6.18 (drawn 7.3, separation kept) |
| zonecheck (whole layer) | MISSING 90 blobs / 977 mil^2, EXTRA 76 / 566. ~70 MISSING (7-19 mil^2) sit ~6 right of un-padded vias = plated barrel beside the +3-mil drill; ~20 EXTRA ~6 right of padded / solid vias = the same drill offset. Others: left-edge raggedness 1-1.5 ((11.0, 484.7) 23.1, (11.4, 255.5) 17.7, (11.9, 373.1) 13.9, (10.9, 668.7)); scratch across TGI2005 (307.1, 416.4); scratches / stain at the tongue's left edge (172.4, 863.3), (170.5, 901.4); J3_23's flare into VU028 (412.0, 167.8) = teardrop; grinding streaks (552.8, 493.8); VL024 pad stain (326.7, 463.9); top edge chip (380.3, 10.9) 1.2 |

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** (re-measured `cut In2.Cu 597.4 Y --angle 0`: neck raw 4.94 / 4.18 / 5.37 at y 168 / 174 / 180, centre x
  597.4-598.2): a GND track 3.5 along the neck (the user's rule: a strip the rules cannot make is a track).
- **W2 adopted** (`cut In2.Cu X 312.1 --angle 90`: raw 3.97 / 3.67 at x 230 / 234, centre y 312.0-312.2): a GND track 3.5,
  although both sides are joined below VU066 (faithful copper, same rule).
- **W3 adopted**: the tongue tip's bottom-left pour corner r ~4.8 (drawn r 9: ~2.4 inside at 45 deg).
- **D1 not drawn**: the strip right of VL022 is 2.2-2.9 design, below the board's 3.5 minimum track width and joins nothing;
  noted for step 8 / the user's review. **D2, D3 accepted** (a dead-end tip at min width; KiCad's sharp fill points where two
  clearances meet vs the etched round ends, 4-9 mil^2 each).
- Outside the pours: T2007/6's last ~8 mil before VL056 bends ~2.5 toward the via on the photo (a scratch runs along it):
  noted for step 8 (track), no change now.
- The fixes go back to the drafter `dz2` (re-measures each, confirms or says why not).
- Applied by dz2 (2026-11-24): TGI2007 (W1, x 597.4, y 165-183; centre mean 597.40, raw 4.08-4.32), TGI2008 (W2, y 312.1, x
  228-237; raw 3.60-4.34), the tip corner r 4.5 about (169.34, 943.08) (W3; fit rms 0.32; r 4.8 rms 0.35); a 9.9 mil^2 sliver
  remains at the corner: the board edge clearance from the outline's estimated tip arc (r 22): with In3's D1, a question for
  the user.
