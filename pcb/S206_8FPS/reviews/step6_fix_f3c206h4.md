# S206_half step 6 fix f3c206h4: U4.2 on CAM_FRAME (the user's S3c answer 2a, 2026-12-03)

Fixer f3c206h4 (Opus), brief: the user's S3c answer 2a (out/review_sensors/s3c_choices.html). The netlist change
(nets.yaml, netlist/agreed/B.Cu.yaml B1 -> B12, names_sc206.yaml) was made by the orchestrator first; this fix draws it.
The agent's report, as given:

Answer 2a is applied. U4.2 is now drawn on CAM_FRAME through a thin track to R6.1, and it no longer joins the GND pour.
The private build has no PROBLEM line, DRC unconnected is 0 (U5.15 excluded, EX01), and DRC shows the same 3 errors as
the frozen s3c build.

**1. New track TB056** (`decisions/tracks/B.Cu/main.yaml`, placed after TB026)
- CAM_FRAME, `w: 3`, path `[U4.2, [440.53, 440.605], R6.1]`: straight up, then 45 deg up-left. Both ends name the pad
  centres.
- Vertical part: 16 cuts at y 444-474 put the centre at x 440.57; U4.2's centre is 440.53.
- Diagonal part: 8 cuts across it put the centre at x-y -0.23; through R6.1's centre it would be -0.075, 0.11 mil away.
- Width: raw mean 2.64 on the vertical part and 2.52 on the diagonal, about 2.85 design: the halves' thin class 3
  (2.75 raw), not an own width. This matches the sister S304_half's TB066 (thin, ends in the lands).

**2. GND join removed**
- `JB28` deleted from `joins/bcu.yaml`, with a comment where it was.
- In ZB01 the old hole 8 and the left part of hole 9 (x 441.95-452) are deleted, so the drawn band-to-strip join is
  gone; the pour's track rule (6.0) now makes the channels.
- Hole 9 keeps its W3 part; its left side moved into the track's channel at x 445.
- The band's 45-deg end is not kept as a traced hole: edgeline measurements put it at x-y -11.55 raw and the other
  band's facing edge at +11.0 raw, i.e. 6.49 and 6.44 design from the strip, the same channel on both sides: the track
  clearance, not a free edge.
- The R7.1 / U4.1 corner of the old hole 8 is covered by the land and track clearances; no fill appears there.
- New hole 8 (in the old one's place, so holes 9-14 keep their numbers): without JB28's pocket the rounded land
  clearances left a GND point between U4.1 and U4.2 (zonecheck extra 20.2 mil^2, 3.5 thick) and filled U4.2's
  lower-right corner (6.4 mil^2). On the photo the pour edge below U4.1-U4.3 is one straight line at raw ~513.3 (16
  cuts) -> 513.2 design, turning 45 deg to (450.03, 515.23) into U4.3's pocket. Both extra-copper spots are gone.

**3. Teardrops**: no per-pad entry needed. U4.2's top: drawn 8.49 / 7.16 / 5.83 / 4.91 vs the photo's 7.16 / 6.02 /
4.84 / 4.46 at y 484.3 / 484 / 483.5 / 483 (rms 0.84, better than the class's own fit 1.71). R6.1's corner: drawn
4.44 / 4.02 / 3.64 / 3.35 vs the photo's 5.21 / 4.15 / 3.50 / 3.12.

**4. Notes**: TB056, ZB01 and the JB28 comment carry `FIXER f3c206h4 (2026-12-03, the user's S3c answer 2a)` with the
numbers.

**Checks**
- DRC: the same 3 as the frozen s3c build (H1 annular, 2 F.Cu stubs); 0 unconnected (EX01).
- trackcheck B.Cu: 33 groups joined, 0 open, 0 extra joins, 0 loose; B1 joined without U4.2, B12 with U4.2.
- innercheck: 13 joined, 0 extra joins (the frozen s3c build and f3c206h3's build also give 13).
- zonecheck, box 400-490 x 400-520: before (f3c206h3) 4 missing (44 mil^2) / 28 extra (287 mil^2); now 2 missing (20
  mil^2, both old, x 474-487) / 30 extra (243 mil^2). The whole B.Cu layer 51 / 387 -> 49 / 389.

**Small differences left** (the rounded ends where the pour meets the new track, zoom-level): the band above ends at
y ~433 vs the photo's round bottom at raw 431.35 (extra 4.9 mil^2, 1.8 thick); the finger above R7.2 ends at x ~447.6
vs the photo's tapering tip at raw 448.5 (7.4 mil^2, 1.8 thick; before, hole 9 cut it at 452); the left band's end 4.1
mil^2, 1.5 thick.

**Doubtful**: "the GND band beside it a free pour edge" read as "the band ends without a join and the rule makes its
edge". Tracing the band's round bottom at y ~431.5 would be one small extra hole. (Orchestrator: not traced; the
differences are below 1x, the user's no-over-polishing rule.)

Crops: `work/S206_half/views/f3c206h4/` (after_wide_fill.png, after_wide_lines.png, after_r61corner_z50.png,
after_tips_lines.png, after_u4gap_lines.png, zc_after.png, before_wide.png, bare_wide.png).
