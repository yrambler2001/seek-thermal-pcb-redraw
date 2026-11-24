# Board D, step 5, B.Cu: review of the west column (reviewer rcw)

Area: x 0-198, y 0-935 mil (R25 / R26 / C12, U6 with R6 / R7 / C5, U4 with C23 / R19 / FB3 / R1, the left frame);
plus the parts just east of it that the brief names (the VSSA jog at x 215.7, the 60-degree piece at x 218-226, the
band y ~738). Seen: the B.Cu photo and the shared build only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no
decision files, drafter reports or netlist readings opened. B.Cu offset 0: every number below is raw = design.

Offsets: measured photo centreline minus drawn centreline, perpendicular to the track (`measure.py D cut B.Cu ...
--len 10`, the plateau nearest the drawn line; batched at points spaced 2.5 mil along every drawn segment, outside
lands and via rings). About 600 batched cuts across tracks plus ~250 single cuts (widths, gaps, ring / land edges,
necks, spokes); rings and lands beside tracks measured by rays from their centres (the `circle` method, one ray per
5 deg) and `measure.py rect`.

## Summary

| class | count | what |
|---|---|---|
| wrong | 1 | W1: BUCK_SW link TBW016 (VL053 -> U4.1): the photo neck is horizontal at y 636.1; the drawn slanted link sits 0.4-0.6 lower at the neck |
| doubtful | 4 | D1: the 6.6 GND band TBW032 to VL003 is pour fill, not a trace. D2: TBW040 (U4.6-U4.7) and TBW041 (R1.1-VL059) sit where relief spokes are. D3: VU056-R25.1 link TBW005 0.5-0.8 off the middle of a 12-mil merge. D4: an undrawn thin GND band at y ~337-341 (x 56-90) |
| ok (asked) | 7 | (a) +2V8: one own width ~5.2 (suggestion, below noise); (b) the thin GND pieces are plain traces; (e) the 3.4-mil VSSA jog is real; (f) R25.2-C12.1 mid right; (g) 28.8 / 60 deg pieces right; ends of the loose pieces right; the 14 DRC places measured |
| ok | everything else | all other tracks: paths within +-0.4 (medians within +-0.35), width classes right, ends right, no missing or extra plain trace |

`trackcheck.py D B.Cu --box 0 0 198 935`: 14 groups joined, 1 open (g01, the GND pour: expected, zones step), **0 EXTRA
JOIN**, 4 loose: TBW035 + TBW036 + TBW037 (the strips round R25 / R7), TBW034 (band y 738.2), TBW033 (x 170.6 and the
V under VL068), TBW031 (band y 507.4). The photo supports all four: each one is a GND trace whose ends run into
undrawn pour pieces (see (b) and "Undrawn pours"), so they become joined when the pour is drawn.

## Findings

### W1 (wrong, small) -- TBW016, BUCK_SW link VL053 -> U4.1 (x 40.7-47, y 636)

- Photo: between VL053's ring and U4.1 the neck is a clean horizontal run, 7.23-7.40 wide, centre y 636.14 / 636.12 /
  636.13 / 636.06 / 636.05 at x 41.5 / 42.5 / 43.5 / 44.5 / 45.5 (`measure.py D cut B.Cu X 636.6 --angle 90 --len 10`).
  VL053's ring fits at (32.68, 637.09) r 7.92 (`circle`); U4.1 reads centre y 636.36 (`rect --hint 12.88,27.45`).
- Drawing: one slanted segment (-3.7 deg) from VL053's centre (32.8, 637.3) to U4.1 (53.429, 635.965); at x 41.5-45.5
  its axis is at y 636.74-636.48, i.e. 0.43-0.60 below the photo neck (its lower edge overhangs the photo by ~0.6).
- The class (mid 7.4, narrowest 7.23) is right.
- Suggested change: draw it horizontal on the neck's axis: path [(32.8, 636.0), U4.1] (the start lies 1.3 above
  VL053's centre, inside its ring; U4.1's centre is 0.03 off that axis).

### D1 (doubtful: pour fill rather than a trace) -- TBW032, GND band to VL003 (170-200, 325-356), drawn w 6.6

- Photo: a 45-degree light band between the VDDA wide trace (TBW004/1) and the VSSA trace (TBW002/4), width 6.32-7.10
  (median 6.6, 10 cuts at x 175-193), centred: offsets -0.20..+0.20. The dark gaps on **both** sides are 7.4-8.1
  (VDDA side 7.71-8.04, VSSA side 7.40-7.99). Its NW end widens into the pour piece round VU057 / VU058 (7.96 -> 11.1
  wide over 4 mil), its SE end runs into VL003.
- The B.Cu GND pour's own clearance in this column: to lands 7.1-8.3 (R7.1, R6.1, C5.1, R26.1, R19.1 free sides), to
  traces 7.2-8.1 (both sides of the +2V8 runs TBW011 / TBW013, the BUCK_MODE run TBW014). The band's gaps equal that,
  and its width is just what is left between the two traces: (30.48 centre distance - 4.7 - 3.7) - 2 x 7.74 = 6.6.
  The thin GND pieces in (b) all keep 4.4-6.7 gaps, i.e. they are not shaped by the pour rule; this one is.
- Suggested change: none needed now (the track lies on the copper); in step 6 let the zone fill it (the zone's 7.3-7.8
  clearance gives the same band) and drop TBW032, or keep it as a harmless overlap.

### D2 (doubtful: links or relief spokes) -- TBW040 U4.6-U4.7 and TBW041 R1.1-VL059

- U4.6 (GND land, 53.4, 719.7): N neck to the EP 7.45-7.54 wide at y 701-702.5 (centre x 53.46-53.51; drawn 53.43),
  8 mil long; on the photo U4.6 also has an **S neck** to the pour below, 6.46-6.60 wide at y 735.5-738.5, and dark
  relief gaps on its W (6.5) and E sides (cuts `--angle 0 --len 12`, `--dark`). That is a two-spoke relief (N, S), the
  N spoke landing on the EP (itself solid with the pour on its left side).
- R1.1 (GND land, 149.0, 642.2): W and E spokes 6.0-6.1 / 5.7-5.9 wide (`cut --angle 90` at x 133-137 / 161-165), relief
  gap ~9.5 round it, no N spoke (the dark band above is unbroken); the S link to VL059 is 7.83 at its narrowest (y
  654.5; it is only 2.7 long, ring top 654.8 vs land bottom 652.1) and VL059 sits solid in the pour (no gap on its W,
  E, S sides). So the S link is R1.1's third spoke. For comparison C5.2's spokes read 5.9-6.7.
- As links the drawn class (mid) fits the narrowest readings (7.45 / 7.83) and both lie on the necks' axes (R1.1's S
  neck centre x 149.44-149.84 vs drawn 149.3-149.5). Suggested change: none now; for step 6 note U4.6 = spokes N + S,
  R1.1 = spokes W, E, S (no N); if the zone's spokes make these, TBW040 / TBW041 can go (or stay as an overlap).

### D3 (doubtful, minor) -- TBW005, VDD link VU056 -> R25.1 (x 45-48, y 283)

- Photo: VU056's ring (fit (39.17, 283.34) r 7.99) merges with R25.1 over a 12-13 mil tall junction: 12.06 / 12.65 wide
  at x 45.5 / 46.5, centres y 283.44 / 283.76 (`cut --angle 90 --len 14`). Class wide (>= 8.5): right.
- Drawing: wide 9.4 from VU056's centre (38.7, 283.6) to R25.1's centre (58.17, 281.8), -5.3 deg; at x 46 its axis is
  y 282.93, 0.5-0.8 above the junction's middle. The drawn copper lies wholly inside the photo copper (all flare).
- Suggested change (optional): horizontal at y 283.5 from VU056 to (58.17, 283.5) inside R25.1.

### D4 (doubtful: undrawn thin GND band) -- y ~337-341, x 56-90, continuing as a blob and finger to (122, 350)

- Photo: below R7.1 / R7.2 a light band runs from TBW037's lower end (x 59.5) east: width 3.76 / 3.28 / 3.98 / 3.69 /
  4.16 / 5.58 / 4.89 / 4.85 / 4.92 at x 64 / 67 / 70 / 73 / 76 / 79 / 82 / 85 / 88, centre y rising 337.4 -> 340.6
  (not straight); gaps 5.9-7.5 above, 6.2-8.5 below. At x 90-100 it turns up into a 7.5-wide blob (x 90-112, y
  326-340) and ends as a finger 4.9-5.2 wide running down-right beside the SDA diagonal to a rounded tip near (122,
  350). No pad or via; reached only through TBW037.
- Not drawn. Its slanted, varying shape reads as pour (zones step); its x 62-88 part is as thin as the drawn strips,
  so the orchestrator may prefer a thin track there. Either way TBW037 should end in it (it does: its end at y 336.5
  lies in the band).

## Places to judge (brief)

**(a) +2V8 runs, widths** (`measure.py D width B.Cu X Y --angle A --len 10`, plus the batched cuts):

| run | drawn w | spots | mean |
|---|---|---|---|
| TBW010/1 R7.1 -> bend (x 41.9) | 5.4 | 4.95, 5.36, 5.31, 5.28, 5.26, 5.22, 5.04, 4.90 | 5.2 |
| TBW010/2 bend -> R6.1 | 5.4 | 5.07, 5.47, 5.11 | 5.2 |
| TBW011 R6.1 -> C5.1 | 5.0 | 5.19, 4.84, 4.95, 5.20, 5.05, 5.07, 4.91 | 5.0 |
| TBW012 U6.A2 -> C5.1 | 5.4 | 4.85, 5.44, 5.51, 5.11, 5.14, 5.40, 5.37 | 5.3 |
| TBW013 C5.1 -> VL028 | 5.1 | 5.39, 5.14, 4.99, 4.80, 5.14, 5.31, 4.91, 5.05 | 5.1 |

All four runs read 4.8-5.5, run means 5.0-5.3: the spread between runs (0.3) is the same as between the run medians of
the thin traces nearby (3.0-3.6), so it is reading scatter. **One own width, ~5.2** (mean of all spots 5.15), not a
class (thin <= 4.5, mid 6.8-8.0). Suggestion: w 5.2 on all four (each change <= 0.2, below noise: ok as drawn too).
Paths: within +-0.35 (TBW010/1 at its lower end 0.2-0.45 west, TBW010/2 0.4-0.75 SW on its 9-mil free part, TBW012
0.2-0.3 west: at the noise limit). One local bulge: the R7.1 -> R6.1 strip reads 6.5 wide at y ~362 (both edges out:
a spot, no change).

**(b) GND pieces drawn as thin tracks: plain traces** (constant width, straight runs with corners, and gaps 4.4-6.7 to
the neighbouring lands / traces / rings: tighter than the pour's own 7.1-8.3, so the pour fill could not have made them):

| piece | width (raw) | gaps | path | ends |
|---|---|---|---|---|
| TBW035 y 300.2 (x 25.5-92) | 2.8-4.0, typ 3.5 | 5.4-5.6 to R25.1 / R25.2, 5.9-6.7 to R7.1 / R7.2 | centre 299.7-300.4 at x 35-80; curves 0.5-0.9 lower over its last 6 mil (x 86-92) into the blob | W end: the pour flares from x ~29 (drawn end 25.5, ~3 inside); E end inside the blob (x 88-105, y 296-312) |
| TBW036 x 75.6 | 2.85-3.27 | 5.6-5.9 / 5.9-6.7 | centre 75.41-75.62 | N end: flare from y ~265 (drawn 263.5) |
| TBW037 x 59.5 | 2.89-3.21 | 5.8-6.5 / 4.4-6.6 | centre 59.40-59.65 | S end in the D4 band |
| TBW031 y 507.4 | 3.3-4.3, typ 3.9 | 5.7-8.0 to VL028's ring, 6.2-7.4 to BUCK_MODE | offsets -0.34..+0.30 | both ends where it flares into pour (x < 106, x > 128) |
| TBW033 x 170.6 + V + y 705.75 + 60 deg | 3.5-4.3 | 5.0-6.5 | offsets within +-0.4 on every straight part | N end in the pour (flare from y ~681, drawn 678); the V bottom (190.4, 716) meets the pour neck between VL072 / VL073; E end in the pour at (226, 720) |
| TBW034 y 738.2 | 2.9-3.5 | 5.4-6.6 | offsets -0.18..+0.20 | W end in the pour neck (flare from x ~199) |
| TBW038 x 66.1 (U4.7 finger) | 3.0-3.4 | 4.2-5.3 to U4.1, 4.0-5.9 to U4.2 | offsets -0.30..+0.19 | a dead-end stub: photo tip at y 609.78, drawn cap ends 609.75 |
| TBW039 x 91.6 (U4.7 finger) | 2.8-3.5 | 3.5-5.1 to U4.2, 4.0-5.5 to U4.3 | offsets -0.31..+0.23 | N end ~2-3 inside the GND piece between the BUCK_MODE / BUCK_FB diagonals |

The 6.6 band TBW032 is the exception: pour fill (D1).

**(c)** TBW032: pour fill (D1).

**(d)** TBW040 / TBW041: solid necks (7.45 / 7.83 at their narrowest: mid if links), but placed as relief spokes (D2).

**(e) the 3.4-mil jog in C12.2 -> VL011 (TBW002/5, x 215.65, y 349.9-354.7): real.** Before it the VSSA diagonal reads
x-y -134.26 / -134.52 / -134.23 (drawn -134.22), after it -138.66 / -139.34 / -139.25 (drawn -139.06): a 3.3-mil step.
The neighbours in the same y range do not step (GND band x-y -155.01 / -155.14 / -155.43, drawn -155.15; VDDA diagonal
-177.33 / -177.58 / -177.47 up to y 355.4, drawn -177.33), so it is no stitching seam. Horizontal cuts through the jog
put its middle at x 215.70 (y 352; drawn 215.65). Width through it 7.8-8.2 (corner flare). Ok as drawn.

**(f) R25.2 -> C12.1 link (TBW003/2, y 290.55): mid right.** Narrowest readings 7.19 / 7.49 / 7.43 / 7.71 / 7.68 at x 106-112
(`cut --angle 90`), centre y 290.16-290.92.

**(g) off-45 pieces: right.** TBW033/2 (28.8 deg under VL068): offsets -0.18..+0.41 at 9 cuts along it, no arc pattern
(the middle reads -0.18, the ends +0.35 / +0.21: a straight run at ~29 deg, not a curve round VL068). TBW033/5 (60 deg,
x 218-226): offsets -0.31..+0.08 at 7 cuts, widths 3.3-4.3: the photo runs at 60 deg there.

## Lands, balls and via rings beside tracks (drawn gap < ~5.5)

Edges from the drawn centre: rays from the centre (rings), `rect` and cuts (lands); gaps along the same ray / cut.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VU013 | J3_23 | W (180 deg) | TBN010/2 SPIFI_SCK | 7.41 (7.33-7.55 over 170-190 deg; 7.8-8.3 elsewhere) / 7.91 | 5.20 (4.86-5.27) | 4.55 | flat, cut back ~0.5 |
| VU013 | J3_23 | SW (225 deg) | TBN010/3 SPIFI_SCK | 8.16 / 7.91 | 5.26 (5.40 at 220) | 5.47 | round as drawn |
| VU023 | SPIFI_SIO3 | W | TBN010/2 SPIFI_SCK | 8.03 (7.99-8.12) / 7.91 | 4.97 (4.78-5.05) | 4.95 | round as drawn |
| VU048 | DBGEN | NW (135 deg) | TBN009/5 TMS_SWDIO | 7.80 (7.68-7.98 over 120-145) / 7.91 | 5.03 (4.86-5.27) | 4.89 | round, reads ~0.1 small (ring fits 0.2 / 0.35 off the drawn centre) |
| VL003 | GND | NE (315 deg) | TBW002/4 VSSA | 7.15 (6.96-7.29 over 300-330; 7.6-8.1 on free sides) / 7.91 | 4.99 (4.99-5.38) | 4.36 | flat, cut back ~0.7 (part of it may be registration: its hole reads 0.6 low) |
| VL068 | J3_23 | W | TBW033/1 GND | 7.39 (7.31-7.45 over 170-190) / 7.91 | 5.41 (5.05-5.41) | 4.64 | flat, cut back ~0.5 |
| VU074 | GND | E | TBW010/1 +2V8 | 7.35 (7.34-7.59 over +-15) / 7.91 | 4.98 (4.85-5.15) | 4.70 | flat, cut back ~0.5 |
| R6.2 | I2C0_SCL | W | TBW010/1 +2V8 | 10.75 (rect; cuts 10.6-11.1) / 11.20 | 4.0 (3.84-4.07 at y 352-359; 4.60 at 349; 3.28 at 362 where the trace bulges) | 3.54 | flat side, reads 0.2-0.5 small |
| R25.2 | VDDA | NE corner, towards the VSSA bend (106.7, 262.6) | TBW001 VSSA | corner 13.15 / 14.95 (ray 312 deg); top edge at 304 deg 13.15 / 13.51 | 6.5 (min over rays from the bend) | 4.84 | corner rounded (r ~4) |
| R25.2 | VDDA | S | TBW035 GND | bottom 292.45 (rect): 10.65 / 11.2 | 5.5-6.6 (x 86-90, fuzzy rim) | 5.45 | flat, reads ~0.5 small |
| R25.1 | VDD | S | TBW035 GND | bottom 292.7-293.1: 10.9-11.3 / 11.2 | 5.43 / 5.08 / 4.60 (x 50 / 56 / 62) | 5.45 | flat as drawn |
| C23.1 | VDD | SE corner (45 deg) | TBW015/3 BUCK_MODE | 13.52 / 14.13 (sides as drawn: right 93.08, bottom 585.21) | 4.53 (4.55 min) | 3.91 | corner slightly rounded (r ~1.5-1.8) |
| U4.1 | BUCK_SW | E | TBW038 GND | 6.59 / 6.44 (right edge 60.02) | 5.26 / 4.42 / 4.82 (y 628 / 636 / 644) | 4.48 | flat, reads 0.15 large |
| U4.2 | BUCK_MODE | W | TBW038 GND | 6.07 / 6.44 (left 72.95) | 5.32 / 4.37 (y 628 / 636) | 4.73 | flat; the land reads 0.34 east as a whole |
| U4.2 | BUCK_MODE | E | TBW039 GND | 6.74 / 6.44 (right 85.76) | 4.40 / 4.48 / 3.64 | 4.39 | flat, reads 0.3 large |
| U4.3 | BUCK_FB | W | TBW039 GND | 6.30 / 6.44 (left 98.31) | 5.18 / 5.24 / 5.14 | 4.82 | flat, reads 0.14 small |

As on F.Cu: most via rings read ~0.5 small (flat) towards a close other-net track; R25.2's and C23.1's corners are
rounded. For step 8.

## Clearance places from the DRC (raw = design, B.Cu offset 0)

| pair | drawn | photo gap | remark |
|---|---|---|---|
| SPIFI_SCK vs TMS_SWDIO (horizontal pair y 111.2 / 119.0; 3 spots) | 4.27 | 3.86 / 4.09 / 3.74 / 3.92 at x 200-225 (mean 3.9); 4.39 at x 196 (bend) | both traces read 3.5-4.0 wide there; centres 111.32-111.57 and 118.93-119.24 (drawn 111.23 / 119.0) |
| SPIFI_SCK vs via J3_23 (VU013) | 4.55 | 5.20 (min 4.86) | ring cut back ~0.5 |
| SPIFI_SCK vs via SPIFI_SIO3 (VU023) | 4.95 | 4.97 (min 4.78) | |
| TMS_SWDIO vs via DBGEN (VU048) | 4.89 | 5.03 (min 4.86) | |
| R25.2 vs VSSA (2 spots, the bend) | 4.84 | ~6.5 | R25.2's corner rounded |
| TMS_SWDIO vs VSSA (3 spots, the parallel diagonals) | 4.30 | 3.86 / 4.62 / 4.25 + 10 more 3.97-4.59 (mean 4.2) | both on their axes (TMS x-y -83.0..-83.5, drawn -83.37; VSSA -96.97..-97.14, drawn -97.15) |
| R6.2 vs +2V8 | 3.54 | 4.0 (3.84-4.07) | land reads 0.2-0.5 small, trace 0.15-0.5 west |
| +2V8 vs via GND (VU074) | 4.70 | 4.98 | ring cut back ~0.5 |
| VSSA vs via GND (VL003; 3 spots) | 4.36 | 4.99 (perpendicular), 5.3-5.4 towards the jog | ring cut back ~0.7 |
| C23.1 vs BUCK_MODE | 3.91 | 4.53 | land corner rounded |
| U4.1 vs GND (TBW038) | 4.48 | 4.42-5.26 (median 4.8) | |
| U4.2 vs GND (2 spots) | 4.39 | TBW039 side 4.40 / 4.48 (3.64 at y 644); TBW038 side 4.37 / 5.32 | |
| U4.3 vs GND (TBW039) | 4.82 | 5.14-5.24 (batched cuts along the finger 4.0-5.5) | |
| GND (TBW033) vs via J3_23 (VL068) | 4.64 | 5.41 (min 5.05) | ring cut back ~0.5 |

## Checked and found right

- **Completeness:** the box scanned in 100-mil tiles at zoom 7 (overlay on), dense places at zoom 10-20. No plain trace
  missing (except the doubtful band D4), no drawn track without copper under it. The VDD vias VU011 / VU020 / VU031 /
  VU040 and the J3 vias VU009 / VU022 / VU013 sit free in anti-pads / bare laminate with no B.Cu trace (as drawn).
- **Paths and widths** (batched cuts: n / median offset / width range):
  TBN009 (TMS) /3 23, /4 33, /5 30 cuts, medians -0.04..+0.03, w 3.0-4.3; /2 (5 in the box) -0.31, w 3.7-4.6.
  TBN010 (SCK) /1-/4: 37 cuts, medians -0.17..+0.31, w 2.9-4.7 (bends).
  VSSA TBW001 / TBW002/1-/4: 55 cuts, medians -0.08..+0.15, w 6.8-7.9 (mid right); /5-/7 east of the box also on axis.
  VDDA TBW003/2 3, TBW004 39 cuts, medians -0.12..+0.05; TBW004 w 8.8-9.9 (wide right), its vertical piece x 181.3 on
  the photo's vertical part.
  I2C TBW006 9 (-0.27: photo y 352.5, below noise), TBW007 neck 4.3-4.6 (thin) on axis within 0.0-0.3, TBW008 22
  (-0.18 / -0.07), TBW009 13 (-0.33..+0.05 on the free part, w 2.9-3.6; ends 1.47 from VL002's centre, inside the ring).
  +2V8 TBW010-013: 61 cuts, see (a).
  BUCK_MODE TBW014 27, TBW015 60 cuts: medians -0.16..+0.14, w 2.9-4.0 (thin); the 90-degree corner at (104.5, 517.8) as
  on the photo.
  VDD TBW017/2 10 cuts: -0.32..-0.53 (photo x+y 657.42-657.72 vs drawn 658.17: 0.4 up-left on average, below the 0.5
  limit), w 8.9-9.6; its flat-bottomed start at VL045 matches the photo; TBW018 5 cuts (+0.03, w 9.4-9.9).
  BUCK_FB TBW019 3, TBW020 4, TBW021 5 cuts: medians -0.18..-0.05, w 9.0-9.8 (wide right).
  VIN TBW022 5 (+0.08, w 7.1-7.2), TBW023 11 (-0.06 / +0.05, w 6.7-7.5): mid right; TBW024 (FB3.1 -> VL072): the
  ring overlaps the land, the junction is 19-23 tall: wide link fine.
  VIN_LDO TBW025: neck 7.55-7.65 (mid), centre y 703.05-703.24 (drawn 703.3).
  J3_23 TBW026 (in the box only x 193-198): y 696.28 (drawn 696.36), w 3.3.
- **Ends:** every track ends in the pad / via the photo shows it entering; the GND pieces end in pour as listed in (b).

## Undrawn pours / areas (for the zones step; GND unless said)

1. **Main west pour:** the left column (x ~10 to 85-130) from under the chamfer (y ~15) to the bottom-left edge,
   the top strip (y 15-100) out to x 198+, and round the bottom (y 735-760) into the large area x 110-200, y 740-870
   (ending ~8 above P1.S1, which stays bare), and up through the neck between VL072 / VL073 (x 178-197, y 715-745) to
   TBW033's V and TBW034. Joins solid: VU001, VU010, VU019, VU030, VU039, VU074, VL018, VL026, VL030, VL039, VL067, VL061
   (gaps on its N / NW / E sides), VL059, U4.7's EP (solid along its left side); by spokes: R26.2 (N 6.0, W 5.6; none E
   / S), U4.6
   (N via the EP, S 6.5), R1.1 (W, E 5.7-6.1; S = TBW041 to VL059), C24.1 (spokes, partly east of the box). Anti-pads
   round VU011, VU020, VU031, VU040 (VDD). Thin parts: both sides of the +2V8 strip x 41.9; the finger round VU040 (x
   103-147, y 200-255, tip near (145, 252)) reaching down from the top along the TMS trace.
2. **Dead-end pieces reached by the drawn GND traces:** the blob at TBW035's east end (x 88-105, y 296-312); the D4
   band + blob + finger (x 56-125, y 326-352); the GND piece between the BUCK_MODE and BUCK_FB diagonals (x 88-110,
   y 590-620, tip near (108, 595)) reached by TBW039.
3. **Piece round VU057 / VU058** (x ~128-185, y ~270-330, between the VSSA trace (N, E) and the VDDA diagonal (S)):
   joins VU057, VU058 solid; continues as the TBW032 band (D1) to VL003 and a small piece below VL003 (x ~185-200, y
   360-378).
4. **East piece** (x ~110-198, y ~305-700): the band between the SDA and VDDA diagonals, the area round U6.B2 (solid),
   VL009, VL015 (solid), C5.2 (spokes N / E / S 5.9-6.7), east of the BUCK_MODE run down past R1.1's E spoke to TBW033's
   top (x 170.6, y < 681); joined to the main pour by TBW031 (y 507.4). Its east edge is the gap along the J3_21 trace
   at x 202.7 (outside the box).

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** after re-measuring (vertical cuts at x 42 / 40: y 636.16 / 636.48): TBW016 (BUCK_SW) is horizontal at
  U4.1's centre height from inside VL053's ring.
- **(a) adopted:** the four +2V8 runs TBW010-013 get one own width, 5.2 (were 5.4 / 5.0 / 5.4 / 5.1). (F.Cu's two VDD
  links measured the same 5.2.)
- D1 (TBW032 may be pour fill), D2 (TBW040 / TBW041 may be spokes), D4 (the undrawn band y ~337-341): kept as drawn; step 6
  decides with the zones. D3 (VU056-R25.1 0.5-0.8 off inside the flare): not changed.
- Ring flats (VU013, VL068, VU074, VL003 0.5-0.7), R25.2's rounded corner (r ~4): step 8.
