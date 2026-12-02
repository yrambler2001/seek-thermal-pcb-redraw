# S206_full step 5 (S3a): review of the F.Cu and B.Cu tracks -- reviewer r3a206f, 2026-12-02

Independent review of the frozen build `--work s3a` against the photos only (F.Cu = the sensor side seen through the
green mask, Otsu, masked traces -0.85, bare tails in the bond window 0; B.Cu sanded, +0.09). Classes: thin 2.76, wide
8.66 (B.Cu), own width 9.84 for the strip C9.1 - V003 - U2.1. All numbers in mil; "raw" = as read on the photo,
"design" = raw + the photo's offset. Crops: `work/S206_full/views/r3a206f/`.

## Result in short

| Layer | wrong | doubtful | ok |
|---|---|---|---|
| F.Cu | 0 | 0 | 13 tracks (45 segments), all the drafter's F doubts |
| B.Cu | 2 (W1, W2: missing GND links) | 2 (D1, D2) | 37 tracks (103 segments), the other B doubts |

The drawn tracks follow the copper very closely: every straight run's median centreline is within 0.3 mil of the
photo on both faces (B.Cu runs mostly within 0.1), every class fits, and no drawn track runs off its copper beyond
sub-mil edge noise. The two wrong findings are short GND links that the photo shows and the drawing leaves out.

## What was checked

- **Completeness**: both faces scanned (whole-board views at zoom 2, then 50-130 mil crops at zoom 5-25 over the fan,
  the R3 fan, R3 -> J1, J1 -> P3, the U2 group, the R2 / cap columns, R5). F.Cu: the 13 fan traces to U3's lands 1, 2,
  4, 7-16 are all drawn; lands 3, 5, 6, 17, 18 carry no trace on the photo (none drawn); no other F trace exists (the
  rest of F is pour, reliefs and clearances). B.Cu: every plain trace is drawn except W1 / W2.
- **Path and width**: a batch of measure.py-style profiles across every drawn segment (points every 1-2 mil along the
  drawn centreline, the profile perpendicular to the segment): F.Cu 224 masked cuts + 106 bare cuts in the bond window,
  B.Cu 1005 cuts; about 100 more targeted cuts / widths / circles at bends, links and ends. Cuts that fall inside lands,
  rings or flares were set aside when judging runs.
- **Ends and joins**: `trackcheck.py` F.Cu: 12 groups joined, F1 (GND) open only by the pours still to come, no EXTRA
  JOIN, no loose. B.Cu: 21 joined, B1 (GND) open by the pours (and by W1 / W2), B8 not drawn (D2), no EXTRA JOIN, no
  loose. The J1 / P3 land ends that touch via rings (J1.9-V015, J1.7-V022, J1.5-V029, J1.3-V036, V023-P3.14,
  V031-P3.18, V037-P3.22) and R2.7-V040 overlap in the drawing as on the photo.
- **Clearance**: the build's DRC has no clearance item; the only track item is the expected `track_dangling` of
  U3.1's tail. Closest drawn gap checked: the bare tails of U3.16 (3.54) and U3.15 (2.76) at x 273-278: photo gap 5.7 -
  5.95 (bare, design = raw), drawn 5.88.

## Wrong

**W1 -- B.Cu, C9.2 -> V004 (GND), at (618.5, 50): missing link.**
The photo shows C9.2's land and V004's ring merged into one piece of copper (the mirror of C9.1 - V003 on the other
side of U2, which is drawn): horizontal cuts at y 49.5 / 50 / 50.5 / 51 / 51.5 / 52 read 15.4 / 12.4 / 12.1 / 12.3 /
12.6 / 13.1 raw, centred x 621.2 -> 618.0 (`measure.py width B.Cu 617 Y --angle 0 --len 12`), i.e. solid copper x
~612-625 between the land's bottom edge and the ring. In the drawing the land's bottom (49.23) and the ring's top
(49.55) are 0.32 apart, so C9.2 is not joined (`trackcheck`: "no copper drawn: C9.2"; V004 joins only U2.2 via the
drawn wide link V004 -> U2.2). Class: the link's narrowest reading is ~12 raw, all flare (land to ring): wide, the
same as the drawn V004 -> U2.2 (8.45-8.76 raw).
**Change:** add a B.Cu GND track, `w: 8.66`, path `[(618.5, 39.73), (618.5, 54.7), V004]` (the start is the axis point
nearest C9.2's centre, inside the land; the last segment is an exact 45-degree stub into V004's ring). Crop `B_c9.png`.

**W2 -- B.Cu, the three GND links between the right cap column's lands: C1.2 -> C2.2, C5.2 -> C4.2, C7.2 -> C6.2
(x ~154.9): missing.**
Each pair of .2 lands is joined by a plain wide link of constant width with flares into both lands, exactly like the
drawn CAM_VCC links of the .1 lands of the same pairs (TB006 / TB009 / TB011, narrowest 8.42-8.55 raw). Cuts
(`measure.py cut B.Cu 155.x Y --angle 0 --len 9`):
- C1.2 -> C2.2 at y 320 / 322 / 324 / 326 / 328: 9.42 / 8.68 / 8.56 / 8.59 / 9.51 raw, centres x 155.01 / 154.98 /
  154.95 / 155.03 / 154.80;
- C5.2 -> C4.2 at y 391 / 393 / 395 / 397 / 399: 9.23 / 8.79 / 8.56 / 8.37 / 8.89, centres 154.85-154.92;
- C7.2 -> C6.2 at y 461 / 463 / 465 / 467 / 469: 10.11 / 9.10 / 8.37 / 8.37 / 8.60, centres 154.70-154.98.
Narrowest 8.37-8.56 raw = 8.46-8.65 design: wide. The links have bare gaps on both sides (dark from the GND strip at
x ~134.5 on the left, dark toward the vias' reliefs on the right), so the GND pour of step 6 will not make them by
itself; nothing between the pairs (C2.2 / C5.2 and C4.2 / C7.2 are separated by a gap, as on the .1 side).
**Change:** add three B.Cu GND tracks, `w: 8.66`, each a vertical run on the measured axis with exact 45-degree stubs
into the land centres:
- `[C1.2, (154.95, 307.065), (154.95, 340.665), C2.2]`
- `[C5.2, (154.9, 378.345), (154.9, 412.275), C4.2]`
- `[C7.2, (154.9, 450.045), (154.9, 483.125), C6.2]`
Crops `B_capR.png`, `B_capR1.png`. (If the orchestrator prefers the whole GND cap column -- strip, side links, these
necks and the land-to-via bars -- as one step-6 area, this becomes a step-6 item instead; the shape itself is a plain
trace.)

## Doubtful

**D1 -- B.Cu, V005 -> C3.1 (GND), drawn wide at x 644.8, y 57-77.**
The link's narrowest reading is 10.9-11.2 raw at y 64-65 (`width B.Cu 644.8 Y --angle 0 --len 12`), i.e. wide by the
short-link rule, and the drawn track lies on it (centres x 644.3-644.9). But the photo shows C3.1 sitting in a relief of
the GND pour: dark gaps at all four land corners with links N (to V005), S (to the pour at y ~90-100), W and E
(`B_v005_bare.png`), and V005 itself joined to the pour by an E spoke. So this link may equally be the pour's N spoke
of C3.1 (step 6). Either way it joins what the photo joins; keep it unless the step-6 zone takes it.

**D2 -- B.Cu, the +2V8 comb R2.1-R2.4 with V026 and V046 (reading group B8, not drawn).**
The four left-column lands of R2 are joined into a comb: V026's ring -> R2.4 -> R2.3 -> R2.2 -> R2.1 -> V046, by
hourglass necks ~10.5 long between the lands whose narrowest reads 6.4-7.1 raw at x ~32.5 (`cut B.Cu 36 Y --angle 0
--len 14` at y 352 / 355 / 378 / 398 / 418: 7.05 / 6.84 / 6.44 / 6.85 / 6.66), widening to the full land width
(`B_r2comb.png`, `B_r2left.png`). It is a broad odd shape, like S304_full_27's +2V8 comb at R2 that the user made an
area, so leaving it to step 6 looks right; but DRAFTING's list of areas does not name S206_full's comb: the orchestrator
should confirm (as an area: a small +2V8 zone over the lands, necks and both rings; as tracks it would be five thin
links, by the <= 7.2 rule).

## The drafter's doubts and the other checks (ok)

- **F.Cu V010 -> U3.16 (CAM_VCC16) at 3.54: ok.** Bare in the window (x 271.9-273, the diagonal): 3.56 / 3.59 raw, the
  horizontal before the land 3.75-3.83; masked runs 4.01-4.96 raw (median ~4.3) -> ~3.5 design. The other fan traces
  read bare 2.79-2.92 and masked 3.4-3.9 raw: V010's trace is clearly its own wider width, and 3.54 fits it.
- **The other F supply traces are thin: ok.** U3.14 (CAM_VCC14, from V012) bare 2.88 (2.86-3.19), masked 3.79 / 4.05
  raw; U3.2 (CAM_VCC2, from V034) bare 2.65 (2.57-3.18). Same as the signal traces.
- **B.Cu CAM_VCC14 pair (B6) wide: ok.** C5.1 -> C4.1 narrowest 8.42-8.84 raw (y 390-399), V040 -> C4.1 8.43-8.46 (x
  98-100); like B5 / B7 (C1.1 -> C2.1 8.55-9.0, V027 -> C2.1 8.61-8.69, C7.1 -> C6.1 8.55-8.92, V048 -> C6.1 8.43-8.56;
  the long runs V027 -> R2.6 8.69 / 8.31 and R2.8 -> V048 8.80 / 8.60).
- **U2.3 -> V007 thin: ok.** The link is 3.5 long (land bottom ~123 to ring top 126.6) and all flare: 9.74 / 8.70 / 7.25
  / 6.72 / 6.99 / 8.17 raw at y 122-127 (`width B.Cu 607.2 Y --angle 0 --len 9`); narrowest 6.81 design, thin by the
  short-link rule (<= ~7.2), like V011 -> P3.2 below. Centred x 607.23-607.39 (drawn 607.2).
- **V008 -> C3.2 wide: ok.** Narrowest 10.76-11.84 raw at y 128-129 (gap land 126.2 -> ring 128.7), wide; centred x
  644.5-644.7 (drawn 644.8). (V005 -> C3.1: D1.)
- **The six C*.2 -> via bars as pour: ok.** At x 166 they read 13.1 / 14.4 / 12.9 / 17.2 / 12.5 / 17.4 tall (C1.2-V020,
  C2.2-V028, C5.2-V035, C4.2-V041, C7.2-V045, C6.2-V049), ring height or more, and run on into the vias' pour: areas for
  step 6 (B's ring-height-bar rule). Unlike the vertical land-to-land links of W2.
- **F.Cu V025's trace on y 329.65: ok.** Cuts at x 245-251: centres 329.45-329.86, mean 329.68.
- **U3.1's tail: ok.** Bare 2.41 raw (2.28-3.49) along its diagonal and the cavity's left edge, centred on the drawn
  path (diagonal x 274.6 at y 385, vertical x 271.2-271.4). Its end (271.3, 391.5) lies ~1.9 inside the masked pour's
  edge left of the window (edge read 388.5 at x 266, +1.1 rim = ~389.6) and ~1.7 above the bare pour's top edge in the
  window (~393.2 at x 275): the step-6 outline must take in the band x 270.5-272 from y ~389.6 down (it is copper on
  the photo), else lengthen the tail to ~(271.3, 396). The DRC's `track_dangling` is this end.
- **V011 -> P3.2 thin: ok.** The ring and the land are 1.2 apart: the land runs into the ring at its own height (7.0-7.4
  raw); whole-length flare, thin by the rule (as U2.3 -> V007).
- **V004 -> U2.2 wide: ok.** Narrowest 8.45-8.76 raw along the link (`width B.Cu` without angle at (611, 63) ... (608,
  67)); the drawn diagonal sits within ~0.5-1 of the merged shape's edges, which is a ring-land merge, not a plain
  trace (sub-mil, not a finding).
- **The C9.1 - V003 - U2.1 strip at 9.84: ok.** Below V003 8.67-9.95 raw (y 65-69), centred x 581.3-581.6 (drawn 581.6);
  C9.1 -> V003 is a land-ring merge (10.8-11.9 raw).
- **nSS jog at x 466.6-467.4: ok.** The trace really steps: y 289.65-289.80 at x 430-460, 288.92-288.95 at x 474-487
  (drawn 289.84 / 289.07).
- **The VIN U-trace's two rounded corners (the chamfers (581.8, 141.8)-(596.06, 156.06) and (632.64, 156.06)-(644.8,
  143.9)): ok, with a note.** The photo's corners are arcs (centreline radius ~23.6: the straight runs start to leave the drawn
  lines ~7 mil before the drawn vertices). The drawn chamfers pass through the arcs' middles, so the vertices sit
  1.3-2.3 outside the arc (cuts -1.2 / -1.9 at the chamfer ends, -1.65 / -2.26 just beside the vertices). No single
  0/45/90 chamfer can follow R 23.6 within ~1.3; moving each chamfer ~1 mil toward its outer corner would bring the
  worst spot from ~2 to ~1.3. Optional, below what shows at 1x on an 8.66 trace.
- **All other runs**: F.Cu medians -0.21..+0.27 off (masked) and -0.37..+0.34 (bare, the window); B.Cu -0.27..+0.28
  (most within +-0.15). Widths: F masked medians 3.1-4.2 raw (2.2-3.3 design), F bare 2.4-2.9; B thin 2.46-2.89 raw;
  B wide 8.31-8.83 raw on the free runs. The short stubs into via centres follow the Ends rule.

## Undrawn copper for step 6 (pours, areas, strips)

B.Cu:
- the GND pour (whole board) with its via reliefs, the single land spokes the width survey lists (P3.2 / P3.24 / J1.1 /
  J1.12) and the P3.MP tabs' spokes, V014's W spoke, R5.1's four corner gaps; U2.5 (EP) joined broadly to the pour;
- the six ring-height bars C*.2 -> V020 / V028 / V035 / V041 / V045 / V049 (12.5-17.4 tall);
- the GND strip x ~134.5 between the cap columns with its side links to the .2 lands (N206-1);
- a GND strip x ~50.8, y ~350-445, between R2's two columns, 4.3-4.8 raw (cuts at y 360 / 380 / 400 / 420: 4.76 / 4.78 /
  4.70 / 4.32), joining the pour at both ends;
- a GND strip x ~384.8, y ~232-330, between R3's two columns, 3.8-4.0 raw (y 260 / 280 / 300 / 320: 3.83 / 3.84 / 3.99 /
  3.89), joining the pour above and below;
- C9.2's right side bridged to V002's ring and the pour (at x 632 the copper spans y 32.1-48.8, 16.7 tall): an area;
- C3.1's relief and the V005 -> C3.1 link if the zone takes it (D1);
- the dead-end GND pour finger x 622-628, y ~103-143 (N206-4);
- the +2V8 comb R2.1-R2.4 + V026 + V046 (D2), if it stays an area.

F.Cu:
- the GND pour (masked green and bare gold), its via reliefs and the hairline tip N206-3 at (549-553, 336-340);
- the pour around U3.1's tail end at (271.3, ~390-393) (see above).
