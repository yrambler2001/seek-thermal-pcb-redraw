# Step 5 review: B.Cu middle west (reviewer rbb, review 1)

Area: B.Cu, box x 470-600, y 0-472 (mil): L5 / L2's right links, the traces from L5 / L2 / R8 / R9 / TH1 / TH2 into
U2's west columns, the CLK0 run. Checked against the B.Cu photo (3BottomNoMask) on the shared build only, with
`view.py` (overlay auto / none, zoom 7 tiles of 140 x 105 over the whole box, zoom 12-24 on the dense spots),
`items.py`, `measure.py` (`cut`, `width`, `edges`, `circle`; a small batch of `cut`s across every drawn segment at
chosen points, with the perpendicular offset of the photo's centre from the drawn axis) and `trackcheck.py`.
Design = raw - 0.1 for widths, raw + 0.1 for gaps. Offsets below are photo centre minus drawn axis, perpendicular,
in mil.

**Result: 1 wrong, 0 doubtful, everything else ok.**

## Wrong

### W1. TBB002 (SHUTTER_B, R9.1 -> TH1): the end at TH1's west side follows the wrong path (466-491, 55-77)

- **Photo:** the 45-degree run from the NW is on its drawn axis up to x ~466 (cuts at -45 deg: (458, 46.7) x-y 411.28,
  w 2.55 raw; (464, 52.7) x-y 411.51, w 2.79; drawn x-y 411.30). There it **bends to horizontal and enters TH1's ring
  from the west along y ~55.2**: vertical cuts (`cut B.Cu --angle 90 --len 6`) at x 468.5 / 469 / 469.5 / 470 /
  470.5 / 471 give centres y 54.94 / 54.96 / 55.10 / 55.19 / 55.24 / 55.27, widths 2.73 / 2.94 / 3.10 / 3.43 / 3.89 /
  4.27 raw (thin), flaring into the ring from x ~471 (5.44 at 472, 8.14 at 474, 11.14 at 476). The neck runs between
  the dark notch above it (bottom edge y ~52.5-53.5) and the dark gap below; the ring edge is at x ~478.
- **No copper on the drawn 45-degree line past x ~467:** the vertical cut at x 470 (+-9) finds only the plateau at
  y 55.19 (the drawn axis there is y 58.7). Rays from TH1's centre (508.62, 55.4) (`edges` from r 22 to 45) find the
  ring's outer edge at r 30.40 / 30.50 / 30.30 / 30.0 / 30.44 / 31.10 / 31.62 at 135 / 140 / 145 / 150 / 155 / 160 /
  165 deg (drawn ring r 30.6), i.e. no trace outside the ring there; the drawn track's outer edge would be at r 31.1 /
  31.3 / 31.6 / 32.2 / 33.1 / 34.4 / 36.0 at those angles. Cuts across the drawn line: at x+y 532.7 and 540.7 the
  photo copper starts at x-y 414.35 / 414.81, so the drawn track (x-y 409.2-413.4) lies wholly over bare laminate
  there (~1 mil clear of the copper); at x+y 548.7 it overhangs the ring's edge by 2.6 mil, at the tangent point by
  0.7 mil.
- **Drawing:** TBB002/2 runs on at 45 deg along the ring's SW edge to the tangent point (487.66, 76.36), then the stub
  TBB002/3 to (490.52, 73.50): ~23 mil of track where the photo has the ring's own edge or laminate, and it passes
  ~2.8 mil (estimate off the crop) from the tip of the west pour's lobe at (470.5, ~65).
- **Suggested change:** TBB002 path `..., [450.53, 39.23], [466.5, 55.2], [483.0, 55.2]` (replace the points
  (487.66, 76.36) and (490.52, 73.50); delete the stub). The corner is the measured diagonal (x-y 411.3) meeting the
  measured horizontal (y 55.2); the end lies inside the ring (the ring spans x 478.0-488.0 at that y), mirroring
  TBB003's start (534.2, 55.4) on the east side. Equally acceptable: y 55.4 (TH1's centre line, as TBB003/1), i.e.
  corner (466.7, 55.4), end (483.0, 55.4) (shift <= 0.45 on an 11-mil run).

## The brief's specific questions (all ok)

- **Trace at x 552.5 beside VCW018 (survey 4.84 raw at (556.2, 231)):** no join, a gap. `cut --dark` at x 556.5:
  4.86 raw at y 231 (design 4.96), 5.16-5.79 at y 228-234. The trace is on its axis (photo centres 552.35-552.62 over
  7 cuts, drawn 552.55). The drawn gap 5.43 is larger only because of the via: the B.Cu ring reads centre (567.44,
  230.80) d 16.52 (`circle`) against the drawn (567.6, 231.0) d 16.25. Not a track matter: ok.
- **Trace at x ~599 beside U2.B10 (survey 5.94):** no join, a gap of 5.85-6.18 raw (5.96 at the ball's centre line,
  design 6.06); trace centre 598.62 (drawn 598.61), ball (584.07, 90.07) d 14.57; drawn gap 5.87: ok.
- **L2.7 - VW016 link (survey 5.95 raw):** land edge (x 501.4) to ring (x 505.4) only 4 mil, the whole link is
  flare; narrowest 5.73 raw (cuts x 501.8-503.0: 5.74 / 5.73 / 5.79; 6.07 / 7.04 / 7.82 further on) = 5.6 design,
  <= 6.5 -> thin; drawn `w 3`; axis y 259.04-259.42 (drawn 259.28): ok.
- **Three off-45 diagonals** (line fit to cut centres along each, `cut --len 6`):
  - TH1 -> U2.D9 (TBB003/2, drawn 42.70 deg): fitted **43.11 +- 0.10 deg** (15 cuts, residual rms 0.04); offsets from
    the drawn axis -0.15..+0.09. An exact 45 with the best offset leaves a systematic residual of +0.38 .. -0.32 (rms
    0.22). The photo shows the off-45 angle consistently, but an exact 45 would stay within 0.4 mil: the drawn
    off-45 is justified (either is acceptable).
  - L5.5 -> U2.G9 second diagonal (TBB007/4, drawn 43.67): fitted **43.73 +- 0.07** (17 cuts, rms 0.06); drawn
    offsets -0.09..+0.09; an exact 45 leaves +0.38 .. -0.41 (rms 0.26). Same verdict as above.
  - CLK0 NE diagonal (TBB015/4, drawn -43.46): fitted **-43.38 +- 0.05** (17 cuts, rms 0.04); drawn offsets
    -0.07..+0.08; an exact 45 leaves -0.56 .. +0.50 (rms 0.34), above 0.5 at both ends: the photo clearly shows the
    off-45 angle. Drawn right.
- **TH1 / TH2 ends:** TH1 east (TBB003/1 ends at (534.2, 55.4), inside the ring): the neck reads y 54.96-55.19 at x
  545-548 (widths 3.5-4.6, flare), drawn 55.4: offset <= 0.44 on a 15-mil neck, ok. TH1 west: see W1. TH2 -> R8.2
  (TBB016): the trace's axis y 387.88 / 387.95 / 388.13 at x 501 / 505 / 508 (w 2.64-2.79 raw), drawn 387.88; it meets
  the ring at x ~492.6 (18.7 below the centre) with a flare on its upper side (x 490-500). The drawn end (487.2,
  387.88) lies in the ring's annulus (26.5 from the centre; the end cap clears the ring's edge by ~4 mil): ok.
- **Parallel verticals x 552.5 / 544.6 (y 228-237):** photo centres 544.25-544.68 (mean 544.60 at y 230.5-235) and
  552.48-552.54 (mean 552.52); the traces read 3.1-3.4 raw here. Photo gap (`cut --dark --len 3.5` at x 548.5):
  4.64 / 4.70 / 4.70 / 4.84 raw at y 230.5 / 232 / 233.5 / 235 (4.98 and 5.09 at 229 / 236.5 near the bends): mean
  4.72 raw = **4.82 design**. Drawn 544.5 / 552.55, gap 5.05: the centrelines are 0.10 / 0.03 off the photo's (within
  the 0.2 allowed to keep 5 mil). The drawn gap is not the photo's (4.82) only because of the 3-mil class width and
  that shift: ok.
- **Ends left on the measured axis:** U2.D10 (TBB006/4, axis x-y 430.45 measured / 430.48 drawn, D10's centre 0.37 off
  the axis, end (583.64, 153.16) inside the ball); U2.H10 (TBB017/4, measured offsets -0.14..+0.11 over 7 cuts, H10's
  centre 0.75 off the axis, end (583.37, 278.36) inside the ball); K10 -> J9 (TBB021, offsets -0.24..+0.08 over 5
  cuts, axis x+y 925.03 vs the balls' 925.79 = 0.54 off, both ends inside the balls). All three follow the rule (run on
  its axis, end inside the land on B.Cu): ok.

## Checked and found right (path, width, ends)

Per track: number of cuts, range of offsets from the drawn axis (mil), raw widths. Every corner is the meeting point of
two on-axis segments, so the corners sit at the photo's bends; all other segments are exactly 0 / 45 / 90 deg as the
photo shows.

| track | net, ends | cuts | offsets | raw widths | class |
|---|---|---|---|---|---|
| TBB003 | SHUTTER_B, TH1 -> U2.D9 | 24 (+15 fit) | -0.15..+0.28 (neck at TH1 -0.35..-0.45, flare) | 2.40-2.91 | thin ok |
| TBB005 | SHUTTER_A, (398, 107) -> east (x 631) | 27 | -0.31..+0.18 | 2.66-3.14 | thin ok |
| TBB006 | P2_5, R9.2 -> U2.D10 | 19 | -0.17..+0.19 (-0.33 in D10's flare) | 2.52-3.24 | thin ok |
| TBB007 | P2_6, L5.5 -> U2.G9 | 36 (+17 fit) | -0.35 (5 mil from a corner)..+0.28 | 2.51-3.22 | thin ok |
| TBB008 | P2_2, L5.6 -> VW004 | 10 | -0.08..+0.14 (-0.4 in the via's flare) | narrowest 3.89 | thin ok |
| TBB009 | U0_RXD, L5.7 -> VW007 | 5 | -0.12..+0.05 | 2.75-3.26 | thin ok |
| TBB010 | U0_TXD, L5.8 -> U2.G10 | 21 | -0.37 (last 13 mil into G10, aimed at its centre)..+0.20 | 2.73-3.20 | thin ok |
| TBB011 | P1_16, L2.5 -> U2.H9 | 26 | -0.25..+0.23 | 2.52-3.39 | thin ok |
| TBB012 | P1_15, L2.6 -> VW013 | 5 | -0.13..+0.24 | 2.61-3.13 | thin ok |
| TBB013 | P0_1, L2.7 -> VW016 | 11 | -0.24..+0.14 (-0.39 in the via's flare) | narrowest 5.73 | thin ok (above) |
| TBB014 | P0_0, L2.8 -> VW018 | 5 | -0.27..+0.10 | 2.65-3.42 | thin ok |
| TBB015 | CLK0, R4.2 side -> east | 19 (+17 fit) | -0.20..+0.10 | 2.54-3.13; diagonal 2.03-2.54 | thin ok |
| TBB016 | SHUTTER_A, TH2 -> R8.2 | 3 + flare | +0.00..+0.25 | 2.64-2.79 | thin ok |
| TBB017 | P1_17, R8.1 -> U2.H10 | 18 | -0.27..+0.21 | 2.37-2.98 | thin ok |
| TBB021 | CAM_RW, U2.K10 -> U2.J9 | 5 | -0.24..+0.08 | 2.55-2.73 | thin ok |
| TBA030/3 | +2V8, -> TP9 (x 470-480 in the box) | 4 | -0.22..-0.19 (then flare) | 2.65-3.10 | thin ok |

- CLK0's NE diagonal reads 2.0-2.5 raw, a little narrower than its horizontals (2.5-3.1); a signal trace of constant
  width, thin class: no change.
- **Dogbone necks / links** (narrowest reading along the neck, `cut` across it at 6 points): U2.C10 - VCW005 (TBB018)
  4.32 raw -> thin, drawn `w 3`; U2.F10 - VCW018 (TBB019) 9.27 -> wide, `w 9`; U2.K10 - VCW029 (TBB020) 5.16 (5.06
  design) -> thin, `w 3`; VCW033 - C26.1 (TBA039, GND) ring-to-land gap only 2.6 mil, all flare, narrowest 13.7 ->
  wide, `w 9` (a short land-via link inside the strip pour's group, drawn as a track per the rule). All ok.
- **Link axes:** L5.6 - VW004 y 145.53-145.75 (drawn 145.61), L5.7 - VW007 164.72-164.89 (164.84), L2.6 - VW013
  239.57-239.67 (239.70), L2.8 - VW018 278.43-278.80 (278.70); the short 45-degree stubs into VW004 / VW007 / VW016 lie
  inside the rings: ok.

## Completeness

- **Missing traces:** none. The whole box was scanned in five 140 x 105 tiles at zoom 7 (overlay on and off), the U2
  west column (x 545-605, y 105-355) at zoom 8, TH1's west side at zoom 12-24, TH2 / R8.2 and VCW033 / C26.1 at zoom
  18. The free balls U2.A10, B10, E10, J10 and the free ring VCW025 (CAM_ARESET_N) have no B.Cu copper; nothing else
  is undrawn except pours.
- **Extra tracks:** only the TBB002 tail in W1.
- **Undrawn pours / areas (for the zones step):**
  1. **Big west pour (GND)**, pieces inside the box (extents by eye off the crops, +-2):
     - west of L5 / R9 (x 465-473, y 40-200): the strip west of L5's lands and two lobes around R9.2 ending at
       (470.5, 60-68) and (472.5, 85-98);
     - the band above L2 (x 465-560, y ~190-215), between L5.8's run and L2.5's run;
     - the middle area (x ~510-590, y ~248-300) between the clearances of VW016 / VW018, the P1_16 run (y 262.7) and
       the P1_17 diagonal, joined down to the area x 465-555, y 295-345 around TP9 (clearance ring) with a lobe ending
       at (~505, 350) west of R8.1. In the box it touches no pad or via (dark clearances round VW013 / VW016 / VW018,
       TP9, R8.1, U2.H10);
     - the bottom-edge strip (x 465 -> 600+, y ~412-450, FID5 in its clearance), **joined to VCW033** on the via's
       south side (neck x ~580-588, y 408-420, ~7 wide) and **to C26.1's lower edge** (x ~602-609, y 411-420, 7-11
       wide).
  2. **GND area along the top edge** (x ~537 -> beyond 645, y ~26-57), joined to **VCW001** (604.8, 38.8), with lobes
     down between the row-A balls (e.g. to (568, 57)); clear of TH1's ring, U2.A10 / A9 and the SHUTTER_B run.

## trackcheck

`trackcheck.py C B.Cu --box 470 0 600 472`: 16 groups joined, 1 open (the GND pour group eastg29 + westg01 in 7 pieces,
incl. C26.1 + VCW033: pours for the zones step), 0 not drawn yet, **no EXTRA JOIN, no loose**. The photo supports this:
the open pieces are joined on the photo only through the pours listed above.

## Clearance

No B.Cu DRC item in the box. The parallel verticals (x 544.6 / 552.5, y 228-237): photo gap 4.72 raw = 4.82 design,
drawn 5.05 with the centrelines within 0.10 of the photo's (see above): ok.
