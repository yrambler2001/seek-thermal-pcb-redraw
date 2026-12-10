# Board C, step 6c batch 3: B.Cu pours, west part -- independent review 1 (`rzbw`)

Reviewer `rzbw` (Opus), 2026-11-28. Drawing reviewed: the combined build `rbx` (`--work rbx`). Area: `--box 0 0 740 472`
and `--box 725 330 935 472` (the west GND pour ZBW01 with its bottom strip and the bottom pour x 733-930, VCW001's
strip ZBW02). Judged from the B.Cu photo and the drawing only (`view.py`, `items.py`, `measure.py`, `zonecheck.py`,
`trackcheck.py`); no decision file, drafter report or survey report opened. Crops: `work\C\views\rzbw\`.
All numbers are raw photo readings unless marked "design" (B.Cu offset -0.1: copper widths -0.1, gaps +0.1, a single
edge 0.05 inward).

**Result: 1 wrong (small), 3 doubtful (D1 needs a decision: a whole dead-end finger is lost to the rule).**
Connectivity is right: `trackcheck.py C B.Cu --work rbx`: 119 groups joined, 0 open, 0 extra joins, 0 loose; every join
looked at by eye matches the photo (table below).

`zonecheck.py C B.Cu --work rbx --box 0 0 740 472`: MISSING 24 blobs / 896 mil^2 (532 of it is D1), EXTRA 81 blobs /
782 mil^2 (83 of it is H5's land, not pour); `--box 725 330 935 472`: MISSING 3 / 20 mil^2, EXTRA 12 / 103 mil^2.
Pictures `work\C\views\rzbw\zc_B.png`, `zc_B2.png`.

## Findings

### W1 (wrong, small) -- the bar x ~392 between R4.1 and R4.2: the outline's left edge cuts it ~1.3 too narrow

- **Place**: x 388.5-396, y 383-410 (between R4.1 CAM_MCLK and R4.2 CLK0).
- **Photo**: `measure.py C edgeline B.Cu 389.5 381 389.5 421 --angle 0 --thr 150 --step 4 --len 4`: left edge 389.05 /
  388.73 / 388.59 / 388.57 / 388.45 / 388.80 / 388.96 at y 385-409, then a step to 390.11 / 390.68 / 390.70 at y 413-421
  (the R1.1 relief level). Right edge (`edgeline ... 395.5 ...`) 395.26-395.84 all along. `cut` at y 388 / 395 / 402:
  plateaus 388.72-395.66 (6.94), 388.66-395.77 (7.11), 388.59-395.59 (7.00). So the bar is **~7.0 design wide at y
  385-409** and 4.6 below (y 413-421). R4.1's right edge reads 381.83 (gap 7.0 design), R4.2's left edge 401.58 (gap
  6.0 design).
- **Drawing**: ZBW01's outline runs at x 390.05 from y 376 to 427.5; R4.2's rule (7.3) puts the right edge at 394.4. The
  fill is **4.35 wide** at y 385-409 (crop `g_bar392.png`; zonecheck MISSING (389.6, 397.3) 34 mil^2 on the left,
  (395.3, 395.5) 23 mil^2 on the right). The left 1.3 mil comes from the outline, not from a rule (R4.1's rule would
  allow 381.67 + 7.3 = 388.97).
- **Fix**: step the outline's left edge out to x ~388.5 from y 376 down to y ~411 (e.g. `(390.05, 427.5) (390.05, 411.0)
  (388.5, 411.0) (388.5, 376.0) (395.65, 376.0) ...`); R4.1's rule then makes the edge 388.97 (photo 388.75 design),
  VW023's clearance still shapes the top. The right side stays at the rule (photo gap 6.0 vs 7.3: the known one-rule
  difference, as at L5BAR); the bar becomes 5.45 wide (photo 7.0). Below y 411 nothing changes (drawn 390.0-395.65 vs
  photo 390.5-395.5 design: right).

### D1 (doubtful: a decision) -- the dead-end GND finger between C11.2 and R9.2 is lost entirely to the land rule

- **Place**: x 413-477, y 63-99 (zonecheck's largest blob: MISSING (444.4, 91.9) box x 413.2-477.2 y 65.8-99.0,
  **532 mil^2**, thick 11.5). Crops `a_r9.png` (overlay) / `a_r9_bare.png`, `a_r9e.png`.
- **Photo**: an L-shaped GND finger hanging from the band y 55.6-62.8: a bar down between C11.2 and R9.2 (`cut ... 425 80
  --angle 0`: 413.27-417.30, 4.03 raw = 3.9 design), turning east as a strip y 94.4-98.7 (`cut ... 440 85 --angle 90`:
  4.3 raw; `cut ... 425 96.5 --angle 90`: 3.92) below R9.2, ending in a wider finger x 450.0-474.7 (y ~87-98.5;
  `cut ... 465 85 --angle 90`: 87.2-98.5) between R9.2's P2_5 trace (TBB006) and VW001's SHUTTER_A trace (TBB005). It
  joins nothing (dead end; the agreed reading calls it "the pour finger (455-477, 87-98)"). Its gaps: C11.2 -> bar 5.42
  raw (5.5 design), bar -> R9.2 6.67 (6.8 design), strip -> R9.2 6.7 (6.8), strip -> SHUTTER_A trace 6.6 (6.7). The band
  above it (y 55.6-62.8, 7.2 raw) has gaps 6.5-6.7 to C11.1 / R9.1 and 5.6-5.7 to C11.2 / R9.2 (`cut ... 400 58` /
  `437 58 --angle 90`).
- **Drawing**: ZBW01's outline covers the finger, but with the 7.3 land rule the bar between the drawn C11.2 (right edge
  407.63) and R9.2 (left edge 424.60) is 16.97 - 14.6 = **2.37 < min_width 2.5**, so it vanishes and the strip + finger
  behind it become an island and are removed. The band above is drawn 56.0-61.46 (5.5 wide, photo 7.15 design;
  MISSING (399.0, 62.3) 24 + (434.2, 62.3) 26 mil^2).
- **Why doubtful**: by the user's rule ("one rule per layer and type; a local rule only where the rule cuts off copper
  that carries a join") this copper carries no join, so it may stay lost; but it is a whole visible feature (~530 mil^2,
  not a 1-2 mil edge shift) and it is not in C/README's list of known differences.
- **Options**: (a) accept and add it to the known differences ("R9FING: the dead-end finger C11.2 / R9.2, land gaps
  5.5-6.8 on the photo"); or (b) draw it: a small separate GND zone (other priority) traced to the photo (the bar x
  413.3-417.3 from the band down to y ~98, the strip y 94.5-98.6, the finger to x ~475) with a zone-specific pad / track
  clearance of ~6.0 (`rules/` entry with `A.Name == '<zone>'`); with 6.0-6.5 the bar comes out 4.0-5.0 wide (photo 3.9).
  Not by lowering ZBW01's min_width: other slivers 2.3-2.5 wide that the photo does not have would appear (e.g. the
  pinch between VW005 / VW002, D3).

### D2 (doubtful, minor) -- C2.1's top relief pocket ~1.2 higher than the photo's

- **Place**: (100-137, 243-253), above C2.1.
- **Photo**: `cut ... 110 248 --angle 90 --dark`: pocket 244.37-254.08; drawn keepout JBW002 top 243.15 (zonecheck MISSING
  (124.1, 244.5) 8.5, (111.6, 244.0) 7.3, (123.2, 251.2) 4.3 mil^2). The bottom pocket agrees (270.37-280.21 vs 280.0).
- **Proposal**: none (about 1 mil over ~25 mil, not visible at 1x); listed so the re-reviewer knows it was seen.

### D3 (doubtful, systematic, no fix proposed) -- sharp fill tips / corners where the photo's pour ends rounded

KiCad leaves a sharp tip where two clearances meet at an acute angle, and square fill corners; the original's pour ends
there rounded (r ~3-4) or stops a little earlier. Each 8-25 mil^2, ~2-3.5 thick (zonecheck EXTRA):
- (184.2, 251.3) 22.5 mil^2: tip between R2.5's corner clearance and the CAM_VCC2 track TBA004; drawn down to y ~255,
  the photo's edge dips only to y ~250.5 (`m_184.png`). The largest; a small notch in the outline would remove it.
- (368.8, 142.8) 14.9 and (372.1, 148.3) 17.0 mil^2: the two fill tips at the pinch between VW005's and VW002's
  clearances (`k_pinch2.png`): drawn 0.5 apart (not joined), the photo has a dark bridge there and the pour stops ~3
  earlier on both sides. Both sides are g01 anyway: no connectivity effect.
- (415.1, 326.7) 14.5; corners (536.9, 27.6) 10.2 and (674.8, 27.6) 9.9 (the VCW001 strip's top corners; the photo's
  west end reads 537.7 at y 28 against TH1's clearance circle ~535.8); (457.1, 419.1) 8.7 and (536.7, 418.3) 8.7 (the
  bottom block east of VW027); (630.5, 416.5) 8.5; (784.1, 416.7) 15.2 (the C24.2 / VCE030 pocket's corner).
- Not proposed for change (no over-polishing); (184, 251) only if the orchestrator wants it.

## Known rule differences seen (by the user's choice; not findings, no join lost)

| place | photo (design) | drawn | zonecheck |
|---|---|---|---|
| L5BAR, bar x ~467.6 between the L5 / L2 rows | 5.6-6.8 from the W row | rule 7.3, bar shifted | MISSING 4 x 16-19 mil^2 (x 463-465), EXTRA (472.9, 229 / 249) ~9 each |
| band y 196-209 across the L5 / L2 gap (same family as L5BAR; worth adding to the list) | 196.0-209.2 (13.1); gaps 6.6 to L5.1 / L5.8, 5.8 to L2.4 / L2.5 | 196.8-207.6 (10.8) | MISSING (491.1, 208.7) 40, (445.4, 208.7) 36.5 |
| band y 55.6-62.8 above C11.2 / R9.2 (see D1) | 7.15 wide; gaps 6.6-6.8 / 5.7-5.8 | 5.5 wide | MISSING (399, 62.3) 24, (434.2, 62.3) 26 |
| bar x ~392, right side vs R4.2 / R1.2 (see W1) | gaps 6.0-6.1 | 7.3 | MISSING (395.3, 395.5) 23, (395.2, 432.0) 32 |
| +2V8 trace TBA030 under the P2 area, top side | gap 7.84 raw (7.9) (`cut ... 450 315` / `470 315`) | 7.1 | EXTRA (451.6, 309.5) 25.7, (469.6, 309.5) 8.6 |
| U2.H10 ball vs the pour's east edge | gap 7.82 raw (7.9) | 7.3 | EXTRA (569.1, 273.6) 11.6 |
| LCORN (land corners) | -- | KiCad's r 7.3 corner | EXTRA (269.2, 332.3) 24.8 (C4.2's corner, finger tip ~2.5 long), (340.5, 353.4) 11.3, (383.5, 94.8) 20.8 (C11.2's corner; its W side reads 8.8 there), (450.5, 54.1) 11.8 (R9.1), (428.0, 444.2) 13.8 (R1.2) |

Not pour: EXTRA (20.1, 384.9) 83 mil^2 is H5's land drawn beyond the chipped bottom-left cut (step 2 / step 8 item).
Small blobs at via rings / balls (e.g. (696.3, 407.4) VCW035's ring, (609.8, 55.0) U2.A9, (722.3, 79.1), (440.6, 436.2)
VW027's ring) are ring / ball positions, not pour.

## Checked and right

**Joins** (photo cut widths, design = raw - 0.1; drawn spokes 6.8 lands / 6.9 vias):

| item | photo | drawing |
|---|---|---|
| VW014 (40.2, 261.3) | N 6.98 / S 6.95 / W 7.18 raw; E = the VW014-C2.1 track (dark slots both sides); relief outer r 17.65 (`circle`) | N / S / W spokes + track E: right |
| C2.1 | N 6.92 at x 119.0, S 7.12 at x 119.1; W track; E closed | N / S spokes at x 118.37 (0.65 off: noise): right |
| C5.1 | N 7.06, W 6.69, S 6.96; E = 9-mil band to C17.1 (9.07) | default relief + band: right (pockets match) |
| C17.1 | N band 9.23 (to VW009), E 7.49, S 6.74; W band | right |
| C16.1 / C4.1 | S 6.75 / 7.02; band between 8.92 (y 273.8-282.7); N / outer sides closed; strip y 296.6-307.9 with the nub at x 232-237 | S spokes + band: right |
| C3.2 / C15.2 | N 6.82 / 6.90; bridge between 10.1-11.2 (track 9 + flare) | N spokes + track: right |
| VW009 | solid: the bands from C17.1 / to C4.1, ring bare on the S / SW free edge; neck E at (351, 172) 7.48 / 8.26 (diag) | solid, neck present: right |
| VW025 | solid on W (band) + thin trace SE to R1.1; dark N / E / S | right (`s_vw025.png`) |
| R1.1 | E 7.19 (y 431.55); S 7.06 / 7.07 at y 445.5-447 (7.9-8.1 at the land's flare) | E / S spokes: right |
| N4 (x 353-390) | 3.00 / 2.76 / 3.15 / 2.81 raw at x 357 / 361 / 379 / 385, top edge 449.75-450.1 | 449.82-452.81 (~3.0), joined: right |
| VCW033 | solid on S / W into the pour, wide link to C26.1, pocket SE | right |
| C26.1 | S 7.04-7.42 at x 605.4; E 7.26-7.41 at y 402.0 to the tongue x 624-629 | S / E spokes: right |
| C24.1 | E neck 6.79 at y 402.1 into the strip; W link to VCW035 | right |
| strip x 733-740 | 735.09-739.87 / 735.15-739.81 (4.8) | 735.4-740.2: right |
| VCW035 | closed ring; S pour edge r 18.6 (`cut ... 698.7 418 --dark`: 410.4-420.8); N open to U2.K3's channel | JBW010 ring r 18.1: right |
| VCE031 | N 7.23 / E 7.54 / S 7.27; W closed (dark 389.2-415.6 at x 787); NE / SE pockets to r 17.0-17.45 | N / E / S spokes, W closed: right |
| C19.2 | W 7.41 at y 402.2; N / E closed (no copper at x 898.5 / y 389); S link 7.22 (flare) to VCE034 | right |
| VCE034 | W 7.41 at y 424.5; S 6.96 at x 885.7; E dark from 893.6 to >906; N = track to C19.2 | W / S spokes: right |
| VCW001 (604.8, 38.8) | W 7.07 (y 34.9-42.0), E 7.25 (34.85-42.1); N: ring top at 30.5, the relief merges with the top pull-back; S closed | E / W spokes 35.35-42.25 (0.35 off: noise): right |
| U2 A-row fingers of the strip | tips at y 54.9 (x 631) / 54.76 (x 662.4); triangle tip 57.3 (x 568) | outline tips 54.85 / 54.72: right |

**Edges** (photo raw, `--thr 150`):
- top: 25.69-26.54 at x 210-362 (H1's / FID4's clearances meet the pull-back as on the photo, tips at x 157 / 191 and
  ~256 / ~289); VCW001's strip 26.07-26.48: drawn 26.0, right.
- left: 17.49-18.06 at y 240-340: drawn 17.72, right.
- top-left arc: rays from ~(155, 162) at 190 / 210 / 230 / 250 deg: r 136.62 / 136.92 / 136.92 / 137.20; drawn ~136.9-137.1:
  right.
- bottom-left chipped cut (H5): 3 rays across the drawn vertices (89.67, 448.88), (67.40, 440.61), (48.13, 426.72): edges
  at s = 8.05 / 7.95 / 7.84 (drawn at 8.0): right; the tip at H5's clearance as on the photo (`h_botleft.png`).
- bottom bow: 451.83 (x 110), 452.16-452.45 (x 135-238), 452.59-452.94 (x 263-340), 452.87-453.05 (x 420-579), 453.13-453.46
  (x 611-898); drawn 452.0 -> 452.93 -> 452.99 -> 453.35: within 0.25 everywhere.
- bottom pour east end: x ~924.6-927.5 at y 444-452 (TMS track clearance + the x 928 edge): right.

**Free edges and pockets**: the C5-C17 / C16-C4 pockets and domes, the C3 / C15 blocks, the S-shaped slot by VW009, VW019's
C-shaped clearance, the P2 area round VW018 / TP9, the tongue x 624-629 by C26.1, the pocket round C24.2 / VCE030 and the U
round C19.1 / VCE033 (closed, as on the photo), the VCW001 strip's triangle and fingers: all within ~1-2 mil (zonecheck: no
blob over 25 mil^2 there).

**Isolated / closed rings**: H1, H4, H5, FID4, FID5, R2.5, VCW002 (ends the strip at 672.5), VCW036, VCW037, VW026: closed
dark rings, as drawn. VCW016, VCW025, VCW032: no pour near them on the photo or the drawing. TH1 / TH2: clearance kept;
ZFL01 (TH2's fillet) has no pour near it.

**Pieces kept apart**: the VCW001 strip (ZBW02) stays apart from ZBW01 (TH1's clearance) and from U2's balls; the C3.2 /
C15.2 / VW025 piece touches the rest only through VW025's trace -> R1.1 -> N4 (band end x ~203 and the finger tip by C4.2
end in dark, as on the photo); the VW005 / VW002 pinch is open (D3).

## Orchestrator's routing (2026-11-28)

- **W1** (the bar x ~392 by R4.1 / R4.2, drawn 4.35 vs 7.0): fixer `fzb1` (step the outline to the photo's edge).
- **D1** (the C11.2 / R9.2 finger, 532 mil^2, shows at 1x): fixer `fzb1`, without a clearance rule (the user's one
  rule per layer and type): a small separate GND zone traced to the photo's finger and its bar, overlapping ZBW01 at
  the bar's root, with its own lower `min_width` (just below the 2.37 the rule leaves) so the bar survives; island
  removal off for it only if KiCad would drop it; no new sliver elsewhere (ZBW01's `min_width` stays 2.5). If that
  cannot keep it, accept it as a known difference.
- **D2** (C2.1's relief pocket ~1.2 higher), **D3** (KiCad's sharp corners where two clearances meet): zoom-level,
  accepted. The band y 196-209 (photo 13.1, drawn 10.8) and the band above C11.2 / R9.2 go on the known-differences
  list (the L5BAR family).
