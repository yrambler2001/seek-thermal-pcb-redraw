# Board C step 6c batch 1 -- In3.Cu pours, independent review 1 (reviewer rz3, 2026-11-27)

Drawing reviewed: the drafter's private build **z3** (`--work z3`). Judged from the photo and the drawing only
(`view.py`, `items.py`, `measure.py`, `trackcheck.py`, `zonecheck.py`); the drafters' decision files, rule files and
reports were not opened. Crops: `work\C\views\rz3\` (zonecheck picture `zc_In3.Cu.png`, tiles `zc_t1..3.png`).
All numbers: raw = photo reading; design = raw corrected by the In3 offset (width -0.7, gap +0.7, single edge 0.35).

**Result:** connectivity right everywhere (the W / E halves joined only through VCE001's W / E spokes, VCW020 by its
single W neck, P_S / P_33 / P_E1 / the netless run as on the photo); edges, arc, bottom-left cut, free edges and the
islands traced well. **3 joins with a wrongly narrow spoke (W1-W3), one class of KiCad fill spikes where the photo is
dark (W4, ~11 spots), the P_E1 finger tip (W5); 2 doubtful (D1, D2).**

## Findings

### W1 -- VE027 (1010.2, 346.4): W spoke drawn 3.9, photo full width
- Photo: four spokes; W spoke one clean plateau at 5 radii (`measure.py C cut In3.Cu X 346.4 --angle 90 --len 9` at
  x 996 / 997.5 / 998 / 999 / 1000.5 and r 10-14.8): raw **7.33-7.68** -> design 6.6-7.0, centred (+0.1). S spoke (the
  one with a dark speck at (1012-1016, 358-362)): raw 7.4-8.0 merged across a scratch (y 356 / 357 / 357.5 / 360.5),
  5.95 at y 359 only -> full as drawn. N 7.36-7.57 (5.22 at r 10, speck), E 7.5-8.6.
- Drawing: spokes N / E / S 6.65, **W 3.9** (keep-out sectors of the relief).
- Fix: W spoke at the default 6.7 (no own width). If the narrow value was meant for another spoke: none of VE027's
  spokes is narrow on the photo.

### W2 -- VE037 (1035.2, 417.5): N spoke drawn 2.6, photo full width
- Photo: light between the NW and NE relief blobs from x ~1030.5 to ~1038.6 at y 403-407.5, crossed by thin diagonal
  scratches (crop `ve037n.png`). Cuts (`cut In3.Cu 1035.2 Y --angle 0 --len 9`, y 403 / 404.5 / 405 / 406 / 407.5;
  plateaus merged across the < 0.9 scratch gaps): raw **6.92-8.17** -> design 6.2-7.5 (single readings 3.6-4.7 are the
  scratch-split halves). E / S / W full (raw 7.4-8.9).
- Drawing: N 2.6, E / S / W 6.65.
- Fix: N at the default 6.7 (6.2 if the narrowest reading is taken).

### W3 -- VE036 (1216.6, 411.4): S spoke drawn 4.2, photo ~5.4-7
- Photo: S spoke between the W dark (right edge x ~1212.5) and the SE blob (left edge x ~1219.5-1220), crossed by
  diagonal scratches (crop `ve036s.png`). Cuts at y 421 / 422.5 / 424 / 425.5 and r 10-14.8, merged across the scratch
  gaps: raw 1212.65-1220.1 (7.45), 1213.3-1219.8 (6.5), 7.34, and **6.05** (narrowest, r 10) -> design **5.35** - 6.8.
  E spoke full (raw 7.8-8.3 merged), N / W closed (merged with VE035's / VE033's dark) as drawn.
- Drawing: S 4.2 (x 1214.5-1218.7), E 6.6.
- Fix: S `spoke_w` 5.4 (narrowest-cut rule) or the default 6.7.

### W4 -- fill spikes in concave clearance corners where the photo is dark (KiCad's sharp cusps)
Where two clearances meet at a concave corner (two knockouts, a knockout and a relief, a knockout and a trace channel,
a knockout and the pull-back) KiCad fills a pointed spike down to min_width; the photo is dark there (the original's
pour has merged / rounded corners). Visible at 1x at zoom 5-7. Each with the zonecheck blob and the photo's edge:

| # | place | zonecheck | photo (raw -> design) | proposed fix |
|---|---|---|---|---|
| a | VE023 / VE024 web (1028.5, 310) | EXTRA 41.6 mil^2, thick 4.1 | dark neck y 305.5-314.8 at x 1028.5 (cut --dark), i.e. the two anti-pads merged (as the agreed reading says); drawn: a copper web (gap between the knockouts 3.15) | hole in Z301 bridging the two knockouts, e.g. x 1024.5-1031.5, y 305.2-315.1 |
| b | VCE022 / VCE023 W side (906.3, 310.6) | EXTRA 33.8, thick 4.9 | the merged blob's W edge straight: dark W edge raw 904.3 / 905.6 / 904.3 / 905.5 / 906.1 at y 300 / 305 / 310.6 / 316 / 321 -> design ~904-905.7; drawn cusp to x ~909.5 | hole / notch with its W side at x ~905.0 from y ~300 to ~322 (between VCE023 and VCE027 the photo's own cusp is ~2 deep: EXTRA only 7 mil^2, leave) |
| c | VE016 loop, W side (1192.5, 210.3) | EXTRA 50.1, thick 5.4 | dark W edge raw 1188.8 / 1189.6 / 1190.6 / 1194.2 / 1196.9 at y 204 / 208 / 212 / 216 / 220 -> copper edge design ~1188.5 / 1189.3 / 1190.3 / 1193.9 / 1196.6; drawn: cusp between g05's channel and VE016's knockout to x ~1196 at y ~210 | notch / hole along those points |
| d | VCW020 relief / VCW023 knockout, W (Z301) (621.6, 279.7) | EXTRA 17.4, thick 5.4 | dark x 619.4-641.2 / 620.3-639.7 / 619.7-640.0 at y 277 / 279.5 / 282 -> copper edge design ~620.0 (W), ~640.3 (E); drawn spike tip x ~624 | Z301 outline (630.6, 262.6)-(630.6, 294.8) via (620.0, 276) and (620.0, 283.5) (both inside the relief / knockout) |
| d' | same gap, E side (P_S) (639.9, 278.9) and P_S's bump between VCW020's relief and VCW021's knockout (647.2, 272.5) | EXTRA 14.2 (thick 2.9) + 14.2 (thick 3.2) | E copper edge design ~640.3 at y 277-282; at x 646 / 648 / 650 dark to y 273.6 / 273.4 / 273.4 raw -> copper top design ~273.8; drawn bump to y ~270 | P_S outline near (632.0, 279.1)-(643.0, 264.5): run it via ~(640.3, 283.5), (640.3, 276.5), (650, 273.8) |
| e | TH1 knockout / top pull-back (477.5, 29.9) | EXTRA 40.6, thick 3.6 | at x 482 dark y 24-40; at x 479 only a 2.7 strip y 26.3-29.0; drawn spike to x ~483 at y 26-30 | notch in Z301's top edge there (trace the corner) |
| f | VW025 S relief / VW026 knockout (352.6, 407.6) | EXTRA 33.4, thick 3.2 | photo dark continuous | notch / hole traced |
| g | VE029 S relief / VE034 knockout (1145.4, 392.1), and its twin at ~(1131, 389) | EXTRA 34.6, thick 3.7 | photo dark continuous between the two | hole bridging the relief and the knockout |
| h | VE033 SE relief / VE036 N relief (1234.6, 392.7) | EXTRA 30.4, thick 4.8 | the merged dark reaches x ~1236 at y 388-398 | notch traced |
| i | VCE033 surroundings (846.3, 408.3) and (829.6, 424.7) | EXTRA 20.6 / 20.5, thick 3.8 each | photo corners rounded; drawn spikes ~4 long | trace both corners |
| j | VW004 knockout / g07 channel (533.3, 134.7) | EXTRA 24.5, thick 2.9 | photo edge a straight taper (521, 131)-(540, 137) | outline point(s) on that taper |

Smaller ones of the same kind (thick <= 3, leave unless cheap): VCW024's anti-pad meeting the g13 channel (677.7, 300.6)
8.8 / (710.9, 300.9) 13.5 mil^2; VCE023 / VCE027 (908.6, 332.7) 7.2.

### W5 -- P_E1 (no net) NE finger tip (833, 137): drawn square, photo rounded
- Photo: the tip ends rounded (crop `pe1tip_*.png`). Cuts (`cut In3.Cu 830 Y --angle 0 --len 9`, y 133 / 136;
  `--angle 90` at x 829 / 831 / 835): light x 826.1-833.0 (y 133), 823.5-834.7 (y 136); y 131.7-145.6 (x 829),
  131.3-144.9 (x 831), 136.8-140.8 (x 835). Design tip points: (828.6, 131.6) (831.0, 131.7) (832.7, 133.0)
  (834.4, 136.0) (834.7, 138.0) (834.4, 140.8) (832.8, 142.8) (831.0, 144.6).
- Drawing: the outline is a box (826.48-850.8, 120.96-152.76) and the fill takes the rule limits: a flat top at y 129.8
  (g04 clearance) and VCE007's knockout arc at x ~835.5-836: EXTRA (833.4, 131.9) 20.8 mil^2 thick 3.5 and
  (834.7, 142.8) 8.1.
- Fix: trace the tip in Z304's outline with the points above (no-net zone outlined to the photo).

### D1 -- VCW006 (630.6, 106.2): relief reads smaller than 9.35 (doubtful: irregular blobs)
- Diagonal `cut --dark` through the centre (angles 45 / 135): relief sector outer radius raw NW 15.7, NE 16.4, SW
  14.3, SE 18.4 (an offset blob, inner edge 11.2); the other 25 joined vias read 16.4-18.6 (design ~= drawn 17.475).
  Mean design outer ~16.55 -> gap ~8.4. zonecheck MISSING crescents (619.2, 117.2) 22.8, (639.2, 112.0) 17.9,
  (621.3, 93.0) 12.6 mil^2, thick 2.7-3.6. Spokes N / E / S / W all present, raw 6.4-8.5 (right).
- Drawing: gap 9.35. Suggest `gap: 8.4` for VCW006 only if the orchestrator wants per-via gaps; otherwise accept.

### D2 -- unlisted places of the known-difference type (photo gap narrower than the rule; the rule is kept)
Not findings by the user's choice (no join-carrying copper cut off), listed so the README list can be completed:
- VCE020 E side: pad-to-pour dark 5.34 raw (y 262.9) -> design 6.0 vs rule 8.0 (MISSING (865.0, 264.8) 46 mil^2,
  thick 3.6); VCE013 E side: 5.84 raw -> 6.5 (MISSING (865.0, 234.7) 33, thick 2.2).
- VE015's anti-pad: photo d 32.4 design, centred 1.2 W of the via (dark 1077.3-1109.0 raw at y 210.6); drawn d 33.85
  centred: E side ~1.9 more knockout (MISSING (1109.3, 206.2) 85 mil^2, thick 3.5).
- VE026's anti-pad W side ~2.5 smaller (MISSING (1112.1, 318.1) 46); VCW002's anti-pad d ~28.7-29.1 design vs 31.65
  (MISSING (702.0, 41.5) 25.6, (674.4, 34.2) 21.1); VCE015 E side (998.5, 242.2) 22.7; VCW005 E (581.5, 107.8).
- P_E1 bottom to VCE018's pad: dark 6.63-6.72 raw (x 784 / 788) -> 7.3-7.4 vs zone-to-via 8.0 (MISSING (783.7, 249.0)
  18 mil^2).
- (Opposite sense, rule-made too:) P_E1's E edge vs g05: photo gap 8.0-8.3 design, rule 7.3 -> 0.7-1 more copper
  (EXTRA (794.6, 188.4) 20 mil^2, thick 1.8).

## Checked and found right

| item | what was checked | result |
|---|---|---|
| connectivity | `trackcheck.py C In3.Cu --work z3`: 14 groups joined, 0 open, 0 extra joins; loose only Z304 (P_E1) and Z305 (netless run), both no net as decided | ok |
| W / E halves | the polygon's only link is the top band x 833-1051; VCE001's relief cuts it except the W / E spokes (N sector reaches the pull-back, S sector reaches the band's lower fill edge); no other via in the band | ok |
| VCE001 spokes | raw W 7.01-7.63, E 7.33-8.53 (x 876.5-905.5) -> 6.3-6.9 / 6.6-7.8, centre y 38.35 (via 38.7) | ok |
| VCW020 W neck | raw 6.68-7.73 at x 616-619 -> 6.0-7.0, centre y 262.6-262.8; E / N / S dark | ok |
| spokes present / absent, all 26 joined GND vias + VE018 | cuts at 3-5 radii in N / E / S / W, merged across scratches; relief outer radius along the diagonals | match the photo except W1-W3; VW025 has E / W spokes on the photo (the reading's "solid" is wrong, the drawing is right); VE029 has N / E / W on the photo (as drawn); VE018 solid (as drawn); VCE002 N / E; VCE034 N / S / W; VCE016 / VCE021 E / S / W; VE012 W raw 7.0-7.8 (scratch-split), S ok; VE013 N 6.1-7.9 raw, E / S ok; VW014 S narrow on the photo (raw 7.4 -> 4.17 outward, narrowest 3.5 design) ~= drawn 3.15; VCW001 E / S / W ok (its pad's top bitten ~1 by the pull-back dark: noise) |
| relief gaps | outer radius raw 16.4-18.6 on 25 vias (design ~16.8-18.9 vs 17.475) | ok except D1 |
| GND vias unjoined (VE005, VCE006, VCE026, VCE031, VCW028, VCW035) | outside the fill / in dark, no extra join | ok |
| top pull-back | `edgeline --thr 165` x 200-280 / 380-450 / 560-590 / 630-670 / 720-860 / 930-1060 / 1150-1260: raw 25.30-26.37 (mean 25.74) -> design ~26.1 | drawn 26.11 ok |
| right | x 1354.45-1354.74 raw (4 spans) -> 1354.1-1354.4 | drawn 1354.3 ok |
| bottom | raw 453.13 (x 240), 453.70 (410), 454.26 (950), 453.97 (1165) -> 452.8 / 453.35 / 453.9 / 453.6 | drawn 452.8 / 453.24 / 453.77 / 453.77 ok; a 2-mil nick at x 315-330 (raw to 451.2): photo chip, leave |
| left | raw 16.52 / 16.70 -> 16.87 / 17.05 | drawn 17.05 ok |
| top-left arc | radial `edges --thr 165` at 182-268 deg about (152.57, 161.63), R 135.52: photo edge -0.4..+0.3 design from the arc, +0.8 at 260 deg | ok |
| bottom-left (H5) | ragged cut traced; H5 knockout edge on the photo's ring | ok |
| right corners | H2 piece tip raw 100.49 -> 100.84 (drawn 100.95); H3 piece tip ~375.5 design vs drawn 374.15 (1.3 short, ~5 mil^2) | ok / negligible |
| free edges | below g11 x 575-797 laminate (edgeline finds the trace's edge at 443.3); BGA field and south row dark, no fill; P_33's E edge x 648.4-654.4 with its step at y 405-418 follows the photo; P_S's NW free edge (627.5-657.8, 194.7-228.6) within ~1.5 | ok |
| P_S | one fill piece; VCW022 W / S spokes (raw 7.0-8.2); VCW024 closed anti-pad; arms at (720, 306), (741, 230), (752, 284.5) cut by the track rule: the known difference P_S (5.4-6.2) | ok (+ W4 d') |
| P_33 | VCW033 E / S / W (raw 7.2-8.5); finger x 535.4-538.6 fill + T3017 (photo raw 534.7-538.6, round end raw 299.4 -> 299.75; track cap 299.5); the fill reproduces the track's body, the track keeps the round end: fine to keep; SW edge along g11 = the known g11 asymmetry | ok |
| netless run Z305 | leg w raw 6.08-6.87 -> 5.4-6.2 (drawn 5.8), axis x+y 909.9-910.4 (drawn 909.74); run w raw 8.37-9.21 (mean 8.7) -> ~8.0 (drawn 8.3), axis 73.13-73.79 (drawn 73.58); rounded W end at (773-779, 131-136); square E end x ~1046 with the SE chamfer; gaps to g02 / g03 ~7.05 design (drawn 6.93 / 6.77) | ok |
| P_E1 body | W edge raw 765.3 / 766.3 / 768.35 (y 210 / 230 / 243) vs drawn 765.8 (rule) / 767.85 (outline): within ~1; E edge rule-made (D2); bottom along VCE018's knockout (D2); W corner to y ~256 | ok (+ W5) |
| zonecheck rest | the hundreds of small EXTRA flecks in the W and E pours (e.g. (83.4, 120.4), (82.4, 70.1), (208.7, 126.3), (26.9, 130.5), (644.1, 29.1)) are grinding scratches; (1298.1, 280.3) and (503.8, 94.4) brown stains; (517.3, 349.3) / (531.6, 409.8) / (555.2, 433.5) the g11 asymmetry; (1129.1, 210.1) g06 S; (920.4, 231.0) VCE014; the VW-chain anti-pads (397.6, 228.4), (420.4, 207.4), (398.2, 175.8), (378.8, 385.5) and H2 / H3 (1337.9, 120.1), (1252.3, 432.2) offset / larger by ~1.5-2 (rule knockouts); (1028.1, 175.0) VE011's pad bitten at the SE by its relief blob (a pad shape a round pad cannot show); (1013.4, 165.2) VE011's NW relief lobe ~2 smaller; (22.5, 183.2) H4's NW 1.6 | photo effects / rule / noise |

## Orchestrator's routing (2026-11-27)

Opus, ~368k tokens, 142 tool calls. 5 wrong, 2 doubtful:
- Fixer **fz3a**: W1 (VE027 W -> 6.7), W2 (VE037 N -> ~6.2-6.7), W3 (VE036 S -> ~5.4), W4 a (the VE023 / VE024 web: a
  hole in Z301), W5 (P_E1's tip traced in Z304).
- Fixer **fz3b**: W4 b, c, e, g, h (the five larger spikes, 30-50 mil^2, thick 3.6-5.4: VCE022 / VCE023 W side,
  VE016's loop W side, TH1 / top pull-back, VE029 / VE034, VE033 / VE036).
- **Accepted** (no over-polishing; KiCad's sharp concave clearance corners, like the planes' relief corners): W4 d, d',
  f, i, j and the smaller ones (14-33 mil^2, thick 2.9-3.8).
- D1 (VCW006's relief ~1 smaller, irregular blobs): **accepted** (zoom-level).
- D2 (VCE013 / VCE020 E sides, VE015, VE026, VCW002, VCE015, VCW005, P_E1 - VCE018, P_E1's E edge vs g05): **accepted**,
  added to the known one-rule differences.
