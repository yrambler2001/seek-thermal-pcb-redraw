# Board C, step 6c batch 2: F.Cu pours west -- independent review 1 (`rzfw`)

Drawing reviewed: the combined build **`rfx`** (zones ZFW01 west GND pour, ZFW02 VCW028's piece, ZFW03 g24's strip, the
reliefs JFW001-JFW016 and the text GF01; ZFE01 / JFE* only where they touch my area). Area: x 0-725 (y 0-472) and
x 780-830, y 20-200. Photos and drawing only (no decision files, no drafters' reports). Crops in
`work\C\views\rzfw\`. All numbers are `measure.py C ... F.Cu` at points I chose (`cut`, `cut --dark`, `edges --thr
150`, `circle`); "photo" values are raw, "design" = raw corrected by the F.Cu reading offset (+0.2 on a width, -0.2 on
a gap, a single copper edge 0.1 further out). Drawn values are the readback's fill polygons (crossings along the same
segments, via a small script that batches `measure.py edges` and intersects the same segment with the drawn fill).

**Result: no wrong item (no W).** Connectivity, every join, every edge piece, the pockets and the free edges match the
photo within noise (mostly 0.1-0.4 mil). Two doubtful items for the orchestrator: **D1** (the N27WP letters inside the
fitted ink box sit up to 6-7 mil off the photo's strokes) and **D2** (four unlisted places where the photo's gap is
1.1-1.9 wider than the rule; the drawing has the rule, i.e. more copper, nothing cut off).

## Tools run

- `trackcheck.py C F.Cu --work rfx`: **48 groups joined, 0 open, 0 extra joins, 0 loose** (with `--box 0 0 830 472`: 35
  joined, 0 extra, 0 loose). g01 (U3.1, U3.18, U3.20, VW009, VW014, VW025, VCW001, VCW006, VCW020, VCW033, C25.1, C22.1)
  joined; g24 (R26.1, L7.1, C13.1, VCE002) joined; VCW028 ('isolated' in the reading) not joined to anything else.
- `zonecheck.py C F.Cu --work rfx --box 0 0 725 472 --png work\C\views\rzfw\zc_F.png`: 44 MISSING (387 mil^2), 84 EXTRA
  (937 mil^2), every blob >= ~4 mil^2 triaged below; `--box 780 20 830 200` (`zc_F_g24.png`): 3 / 3.
- DRC (`work\C\drafts\rfx\drc.json`): no item involving an F.Cu zone; in my area only the known ones (CAM_DATA3 / 4 x3,
  P2_2 - U5.6, H5's edge, VCW023 dangling).
- Fill pieces: ZFW01 = one main piece + a 5 mil^2 sliver (321.2-324.7, 380.5-382.5) lying inside the width of the GND
  track TFW019 (U3.20's run): harmless, invisible. ZFW02, ZFW03 one piece each.

## Findings

### D1 -- N27WP: the letters inside the (correct) ink box sit up to 6-7 mil off the photo's letters (doubtful: a decision)

Place: (326-442, 47-70), crop `work\C\views\rzfw\n27_auto.png` / `n27_none.png`, zonecheck `zc_F.png`.

What is right: the pocket (hole in ZFW01) x 318.86-449.05, y 39.52-77.58 vs photo edges (`edges`, 3 spots per side)
left 318.66-318.89, right 449.07-449.31, top 39.28-39.65, bottom 77.56-77.87 (design +-0.1): within 0.1-0.3; its corners
on the diagonals within 0.2 (`(314,35)->(326,47)` etc.: photo 7.82 / 7.89 / 8.09 / 7.85 vs drawn 8.04 / 7.97 / 8.10 /
8.03). The text's whole ink box: drawn x 325.87-441.48, y 47.20-69.80; photo left end 325.94 (`edges` y 62), right end
441.38 (y 55), flat tops 47.22-47.25 (N, P; the 2's curve 46.53), bottoms 69.09 (N) / 70.33 (the 2's bar): right.

What differs (`edges F.Cu 322 Y 446 Y --thr 150` at y 48 / 49.5 / 52 / 58 / 64 / 68.5, and per-letter cuts; photo ink
per letter, raw):

| letter | photo ink x | drawn ink x | difference |
|---|---|---|---|
| N | 326.0-344.7 (right stroke centre 343.3-343.5 at y 52 / 58) | 325.9-342.1 (right stroke 340.9) | right stroke 2.5 left |
| 2 | 350.7-364.4 | 349.0-366.4 | 1.7 / 2.0 wider each side |
| 7 | 374.5-383.7 (top bar 374.6-382.7 at y 48; diagonal centre 379.1 at y 56, 376.4 at y 62, 374.9 at y 67) | 372.1-390.7 (diagonal centre 385.5 / 382.5 / 379.9) | drawn twice as wide; diagonal 5-6.4 right |
| W | 390.0-417.6 (left stroke 391.4 at y 56, 393.4 at y 62; inner apex 400.2-406.5 at y 52) | 395.2-418.4 (left stroke 398.6 / 400.2; apex lower, 404.9-408.6 at y 56) | left half 5.2-6.8 right, middle strokes differ |
| P | 424.0-441.3 (stem centre 424.85 at y 64) | 425.2-441.5 (stem ~426.4) | stem 1.6 right |

Strokes: photo 1.25-2.35 raw (N 1.59-1.86, 2 1.70-1.75, P stem 1.64, P top bar 2.35, W 1.53-1.87, 7's diagonal
1.25-1.63; tapered font) -> ~1.95 design on average; drawn 2.4 (0.45 heavier). zonecheck: EXTRA (384.7, 57.0) 79.6 mil^2,
(403.1, 63.1) 53.6, (341.0, 54.8) 39.2, (397.6, 52.2) 26.1, (364.5, 55.0) 24.2, (428.9, 51.7) 22.9, (426.8, 66.0) 18.6,
(362.8, 68.5) 17.1, (337.9, 65.1) 13.9; MISSING (343.7, 59.3) 49.4, (403.3, 51.0) 31.9, (378.7, 57.6) 28.9,
(396.4, 64.9) 27.1 -- the red / blue at the 7 and the W show at the full-board zonecheck scale.

Why doubtful, not wrong: the user accepted KiCad's stroke font ("letter shapes differ slightly"); one KiCad string
cannot follow the original's proportional font (its 7 is 9 mil wide, its W 28). But the 7 / W offsets (5-7 mil) are
more than a shape difference.

Proposal (for the orchestrator / user): keep the pocket; replace the one text by **five single-letter texts** (or "N2"
+ "7" + "W" + "P"), each fitted to its photo letter: ink boxes (design = raw +-0.1) N 325.9-344.8, 2 350.6-364.5,
7 374.4-383.8, W 389.9-417.7, P 423.9-441.4, all tops ~47.2 / baselines ~69.7 as now, stroke ~2.0 (thick 2.0 instead of
2.4). Or accept as is (then note it as a known difference).

### D2 -- four unlisted places where the photo's gap is 1.1-1.9 wider than the rule (the drawing has the rule)

The user's choice (one rule per layer and type) keeps these; nothing carrying a join is cut off (the drawing has *more*
copper there). Listed so the orchestrator can add them to the known differences; no change proposed.

1. **Above the BUCK_MODE run TFC001/3 (y 377.37)**, upper side only (its lower side measures the rule: pour edge
   385.91-386.01 at x 610 / 625 / 640 / 655 vs drawn 385.89):
   - the dead-end finger between CAM_RW TFW013/5 (y 357.2) and the run, x 535-553, y ~366.7 (crop `th2_none.png` /
     `th2_auto.png`): photo finger 365.84-367.52 raw at x 538 / 545 (1.7 raw, 1.9 design; its top edge = the CAM_RW rule,
     drawn 365.72), bottom edge 367.5-367.6 -> gap to the run's edge 8.3 design; drawn 365.72-368.85 (3.1 wide, gap 7.0);
     zonecheck EXTRA (546.7, 368.2) 38.4 mil^2;
   - VCW028's piece ZFW02, bottom edge x 676-683 (crop `vcw028_*.png`): photo 367.55 / 367.68 / 367.55 at x 678 / 680 /
     682, track top 376.13-375.96 -> gap 8.2-8.4 design; drawn 368.85 (7.0); EXTRA (678.4, 368.2) 14.0.
2. **ZFW02's E strip, top edge under BUCK_MODE TFC002/1 (y 294.7)**, x 700-712: photo pour edge 307.3 / 304.53 / 305.18
   at x 704 / 708 / 712 (gap 8.1-8.9 design); drawn 306.52 / 303.22 / 304.35; EXTRA (709.0, 304.1) 9.4. (The strip's E
   edge against TFC002/3 measures the rule: photo 716.06-716.16 vs drawn 716.08.)
3. **The pour piece (480-555, 330-395), top edge under CAM_RW TFW013/3 (y 323.24)**, x 480-505: photo 333.19 / 332.95 /
   333.19 at x 486 / 492 / 498 (track edge 324.65 raw -> gap 8.3-8.5 design); drawn 331.76 (7.0); its NW tip photo
   484.39 at y 334 vs drawn 482.64; EXTRA (493.1, 333.7) 41.1.
4. **FID1's clearance is eccentric on the photo**: `circle F.Cu 272.8 42.85`: pad r 14.185 centred (272.80, 42.85),
   clearance r 21.74 centred (271.99, 42.79) -> gap W 8.0, E 7.1, S 6.9 design; drawn 7.2 round the pad (W edge 251.43
   vs photo 250.15); EXTRA (251.4, 42.4) 16.5. (H1 is the same kind, 0.5 off: pad (173.72, 81.38) r 48.44, clearance
   (173.38, 81.80) r 55.87; EXTRA slivers <= 1.4 along its S / SE side; TH2's clearance reads 38.95 = gap ~8.1 vs 7.2:
   the TH scatter already in the README.)

## Notes (looked at, no change)

- **g24's stub at y 125.6** (`zc_F_g24.png`, `g24b_*.png`): photo 1.58-1.75 raw from the strip to x ~826; drawn only to
  x ~816.5 (MISSING (820.3, 125.7) 15.8): between L7.2's and C13.2's rule clearances (125.0 / 126.3) only 1.3 is left,
  < min_width 1.4; the photo's gaps there ~6.2 / 6.5 (LOWLAND kind). A dead-end sliver: expected by the method. Near the
  strip (x 808-812) both stubs are drawn up to ~1-1.4 wider than the photo (y 90.6: photo 89.56-91.63 design at x 811,
  drawn 89.38-93.0; y 125.6: photo 124.31-126.69, drawn 123.32-127.74; EXTRA (811.1, 92.5) 6.1): the outline's 5-wide
  stub rectangles (88-93, 123-128) are wider than the photo's stubs where no clearance trims them. Sub-1x; if the fixer
  touches ZFW03 anyway, narrowing those rectangles to ~89.5-91.7 / 124.6-126.6 would match.
- **g24's strip, top part (y 27-53)**: drawn 801.4-806.81 (5.4 wide) vs photo 801.3-807.9 / 800.8-808.4 design: the
  right side is C12.2's W land side (LOWLAND, photo gap 5.9-6.1); a blind end, no join.
- **KiCad cusps** (two clearance shapes meeting; the photo's edge is smooth there), all <= ~2.5 mil thick, <= 9 mil^2:
  (615.5, 193.4) between C22.2's corner and VCW016's clearance; (708.8, 69.6) between VCW003 / VCW004; (566.8, 404.5)
  FID2 / VCW033; (624.0, 279.7); the sharp corner at VCW001's relief and the pull-back (590.7, 26.9); the tips at the
  dark neck above VCW034 (drawn gap at y 386.5 659.92-667.18 vs photo 661.2-665.8; at y 387.5 / 389 equal within 0.4).
- **Relief / clearance scatter within the one-value rules**: VW025's SE relief lobe r 18.5-18.6 (gap ~10.4) vs drawn
  17.5 (`edges` along rays at 35 / 50 / 65 deg); VW014's diagonal gaps 9.0 / 10.5 / 9.7 / 9.4 design; the fan-out vias'
  clearances 15.8-17.4, centres 0.7-1 off (VW006, VW011, VW013, VW018: EXTRA slivers at x ~424 / ~510 / ~546, 1.5 thick).
- **Land-corner rounding (LCORN)**: EXTRA at the outer corners of the dark frame round C25.2 / VCW002 / R25.1 ((651.6,
  26.9), (655.1, 52.8), (720.7, 53.2)) and at U5.1's NW corner (634.6, 412.0).
- **Teardrop flares** (MISSING 4-9 mil^2, KiCad adds teardrops later): VW009 / TFW018 (334.4, 196.7), VW015 (403.7,
  268.1), VW021 (325.7, 369.5), VW022 area (377.6, 361.7), VCW003 (701.4, 78.7), VCW027 (657.5, 318.5), VW005 (358.4,
  163.2), the g20 via (454.8, 429.1), VCW024 (703.2, 297.4), VCW032 (715.6, 355.2), C25.1's link (619.8, 33.0); C22.2 -
  VCW016 (628.5 / 633.6, 190) is +2V8, not pour.
- **Not pour**: TH2's pad W side MISSING (437.7, 372.5) 25.2 (the SHUTTER_A pad reads ~1.5 wider to the W); H5's ring
  W side EXTRA (22.2, 393.6) 10.9 (shadow at the chipped end); the light speck (654.5, 20.8) in the pull-back (scratch);
  the stain specks (blue dots) in the film x 60-300, y 145-440 (copper under the stain, drawn: right); (707.3, 421.0),
  (703.4, 449.8) belong to the east pour.
- **The reading's VCW033 note says spokes N / E / S; the photo has no N spoke**: `edges F.Cu 584.8 376 584.8 396`: the
  BUCK_MODE track 376.03-378.69, then dark to the ring at 394.28. The drawing (E, S only) is right.
- The U3.20 bridge TFW021 sits 0.4-0.5 below the photo's (photo centre 381.5-381.6 at x 303 / 304.5, drawn 382.01 =
  U3.20's centre): a step-5 track, noise.

## Checked and found right

| item | photo (design) | drawing | |
|---|---|---|---|
| **Connectivity** | g01 one piece; VCW028 alone (dark channels x 668-676 / y 368-376 / x 717-723 / N of the via); g24 strip; g01 cut from the east pour at (661-666, 385) | same (trackcheck, no EXTRA JOIN) | ok |
| U3.1 broad N neck | at y 196 / 198.5: 310.25-316.9 / 310.0-317.3 | 310.1-317.0 / 310.1-317.0 | ok |
| VW009 | N neck 6.41-6.67 raw (6.6-6.9) centred 340.5; W pocket (lobes, top ~173), S / E dark | N spoke 337.0-343.9; pocket = keepout arc + hole (320-328, 190-200.5): arc within ~0.5 at y 175-195 | ok |
| U3.18 / U3.20 bridges across x 300-307 | 2.7 raw (2.9) at y 363.15 / 381.5 | TFW020 / 021 w 3 at 363.01 / 382.01 into the pour | ok |
| U3 row free edge + notches / bump | 76 `edges` cuts y 195-426: 298.3-299.0 straight; notches U3.2 (295.3-297.4), U3.17 (296.6-296.9), U3.21 (296.3-298.0), U3.23 (293-296); bump U3.19 (300.5-300.96) | 298.78, 295.1-297.6, 296.4-297.0, 296.5-298.2, 293.3-295.9, 300.65 | ok (<= 0.5) |
| U3 corner pockets | TL (92-110, 182-201), BL (91-110, 408-426), the column's top-right (282-301, 183-190) and bottom-right (283-302, 419-426) | traced (crops `tl_*`, `bl_*`, `tr_*`, `col2_*`) | ok |
| VW025 | E neck 6.55-6.96 raw (6.75) at x 352-356 | E spoke 389.25-396.35 (7.1) | ok |
| VW014 | spokes N 6.94 / S 7.11 / W 6.82 / E 6.45 raw | 4 x 7.1 | ok |
| VCW001 | W spoke 6.64-6.85 raw (centre 38.1-38.2), S 6.78-7.57 (centre 604.5-604.7), wide link 9.7-11.1 to C25.1, N dark | W 35.25-42.35, S 601.25-608.4, TFW023 w 9 | ok (W 0.6 low: noise) |
| C25.1 | E spoke 6.56 raw, S 6.67-6.96 (centre 630.7), W link; the E spoke's finger x 649.5-652.9 to the pull-back | E 34.9-41.8, S 627.65-634.55, finger 649.33-653.41 | ok |
| C22.1 | N thin trace 2.65 raw; W spoke 6.85-7.11; S 6.76-6.84; E dark | TFW022 w 3; W 135.55-142.45; S 627.3-634.2 | ok |
| VCW006 | N 6.47-7.41 raw, W 6.61 (edges 102.67-109.26 at x 618), S the trace, E dark | N / W spokes 7.1 (edges 102.65-109.75) | ok |
| VCW020 | N 6.63-7.31, W 6.74-7.01, E / S dark | N / W 7.1 | ok |
| VCW033 | E 6.79, S 6.79-6.93 (centre 584.3-584.5), W relief gap 9.8 raw, no N | E / S 7.1 | ok |
| VCW028 (ZFW02) | E 6.86 raw, S 6.75; channels W (VCW027 / VCW031 clearances), S, E | E / S 7.1; outline traced | ok (+ D2.1 / D2.2) |
| g24 strip ZFW03 | widths at 14 levels y 32-190 (e.g. y 98 803.38-807.97, y 150 804.3-808.32, y 180 801.1-808.3); ends 26.49 / 194.54; R26.1 / L7.1 / C13.1 E spokes 6.8 / 7.0 / 6.93 raw; stubs y 90.6 / 125.6 1.45-1.75 raw; tips (812.8, 55.5) / (814.3, 160.6) | within 0.1-0.8 (except the LOWLAND / stub notes); ends 26.6 / 194.14; spokes 6.9 | ok |
| Pockets C22.1 / C25.1 (outer corners) | rounded r ~2-3: diagonals photo 10.27 / 10.54 / 10.52 / 12.01 / 9.82 | 10.39 / 10.32 / 10.06 / 10.72 / 9.66 | ok (C25.1 SW 1.1, sub-1x) |
| Arrow tip beside C22.1, finger near VCW020, finger at (649-655, 150-158) | (617-619, 119-121); finger 1.34-2.06 raw; finger edges 649.74-653.80 at y 152 | same within 0.3-0.5 | ok |
| g01 / east channel and C22.2 / VCW016 / U5.8 side | x 614.13 at y 170 / 180, 621.87 / 639.84 at y 282 | 614.06, 621.58 / 639.62 | ok |
| VCW034 separation | dark neck 4.5 wide at y 386.5, 10.5 at 387.5, 16.1 at 389 | 7.3 / 10.3 / 16.5 (cut off; tips only) | ok |
| South part along the bottom under FID2 | light strip y ~445-453 | joined | ok |
| Top edge | 25.0-25.86 design (x 140-560: 25.2 at x 200-240, 25.9 at x 460-560) | 25.61 straight | ok (tilt +-0.4) |
| Left edge | 18.24 / 17.28 / 17.68 / 17.82 at y 230 / 285 / 320 / 345 | 17.71 | ok |
| Top-left arc | 9 rays from (155, 162), 185-262 deg: photo s 18.54-19.45 (+0.1) | 18.93-19.44 | ok (<= 0.4) |
| Bottom-left cut near H5 | 9 rays from (122, 362): 20.18 / 21.36 / 23.02 / 24.30 / 24.10 (ragged rim) / 22.70 | 20.12 / 21.40 / 22.88 / 24.59 / 26.34 / 22.93; tip (38.5, 415.5) | ok (chipped, ragged) |
| Bottom bow | 452.13-453.15 at x 125-600 (+0.1) | 452.15-453.17 | ok (<= 0.2) |
| H1 / H4 / H5 / TH1 / TH2 / FID1 / FID2 | clearance r H4 37.53, H5 37.37, H1 55.87, TH1 37.86, TH2 38.95, FID1 21.74 (eccentric), FID2 visually; H1 / FID1 / TH1 cut the top strip (tips < 1.4 trimmed) | 37.4 / 37.4 / 55.7 / 37.8 / 37.8 / 21.37 | ok (TH2 / FID1: D2.4) |
| Film / stain x 60-300, y 145-440 | copper under the stain | copper | ok |
| N27WP pocket | see D1 | | ok (letters: D1) |

## Orchestrator's routing (2026-11-27)

- **D1** (the N27WP letters inside the right ink box: the 7 twice as wide, the W's left half 5-7 right): shows at 1x
  -> fixer `fzf1`: five single-letter texts fitted to the measured letter boxes (still KiCad copper text, the user's
  choice; one stroke width from the fixer's own cuts). The pocket stays.
- **D2** (four places where the photo's gap is 1.1-1.9 wider than the rule: BUCK_MODE y 377.4 / VCW028's piece, ZFW02's
  east strip top, the CAM_RW piece (480-505, 333), FID1's eccentric clearance): **accepted as known differences** (the
  user's "one rule per layer and type"; listed in C/README.md).
- g24's stub boxes ~1-1.4 wide near the strip: sub-1x, not changed (no over-polishing).
