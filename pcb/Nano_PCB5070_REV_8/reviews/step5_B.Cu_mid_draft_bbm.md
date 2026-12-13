# Board D step 5, B.Cu mid: drafter bbm's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/B.Cu/mid.yaml`, 21 entries TBM001-TBM021. No PROBLEM line, readback 0 differences; trackcheck
all 17 owned groups joined, 0 extra joins, 1 loose (TBM021, expected until the zones).

## Drawn (raw widths)

- g24 (TBM001 VU041 -> R3.6, TBM002 branch to C19.2, TBM003 R3.6 -> VL040 along the right edge): thin 2.9-4.3; the run
  below U5.8 has two small real steps (2.0 / 2.7 mil).
- g25 TBM004, g26 TBM005, g28 TBM008, g29 TBM009, g30 TBM010, g31 TBM011, g32 TBM012: thin ~2.8-3.9.
- g27: TBM006 VL008-R3.4 link (ring 0.7 from the land, neck narrowest 7.5-7.7) mid 7.4; TBM007 the necks R3.4-R3.3-
  R3.2-R3.1 (narrowest 7.06-7.52) mid.
- g44 TBM013, g45 TBM014, g50 TBM020, g51 TBM019, g52 TBM015, g53 TBM016, g57 TBM017, g58 TBM018: thin (g50 / g51
  3.3-4.1).
- **TBM021 (GND, part of the g02 pour):** the strip y 502.6 (x ~317-356) plus the diagonal x+y ~819.6 down to the copper
  round VL041: constant width 3.8-4.1 -> thin; a trace, not fill (5.6 from g53 where the pour keeps 8.25). Both ends ~3
  mil inside the pour: loose until the zones.

## Left for zones

- g03: the pour round VL005 / VL012 with R22.1's E / W / S spokes, the 23-wide band W2 (x+y ~763), VL042 (its ring
  overlaps J3.24: no track needed).
- g02: the region below R4 (x 340-475, y 500-530) and its finger x ~445.
- g01: the right frame down to its tip (627, 423).

## Unsure

- Deliberate off-45: the g28 / g29 corner at (502-513, 494-508): both have a steep parallel section at ~66 deg, drawn
  at that angle (TBM008 seg 5, TBM009 seg 6); a 0 / 45 / 90 corner left only 1.9 between them (photo 5.0-5.4).
- Small real jogs drawn: g44 0.9 at ~(222, 650) (g45 beside it does not step); g28 1.3 at y ~477; g31 1.2 at y ~471;
  g50 bends round VL060 / VL056 at (341-344, 650-669); g51 a short horizontal y 661.1 x 306-312; g45's horizontal jog
  at y 642.4.
- Averaged: g45's long diagonal (halves differ 0.58 across at x ~275; drawn the mean); g52 / g53 horizontals drift
  0.3-0.6 W -> E (both, photo); a blob on g24's upper edge at (242-247, 305-308).
- g24 leaves R3.6 and g25 leaves R3.7 across the land's top-right corner: start points only 0.3-0.9 inside the land.

## Checks (DRC)

42 clearance pairs below 5 involve these tracks, drawn 3.33-4.98; photo gap measured at each. Trace-trace: within ~0.4
(g44 / g45 4.31 / 4.30; g50 / g51 4.42 / 4.17-4.55; g31 / g29 4.40 / 4.57; g57 / g58 4.42 / 4.51). Trace-ring: photo
0.6-1.2 wider (drawn 3.83-4.46, photo 4.7-5.5; rings read small toward close tracks). Land corners: g24 at U5.8's
bottom-left corner 3.33 / 5.78, g45 at C19.1's corner 3.77 / 5.31 (rounded photo corners). Step 8; no centreline moved.
