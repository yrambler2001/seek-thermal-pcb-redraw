# Board D step 5, B.Cu north: drafter bbn's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/B.Cu/north.yaml`, 16 entries TBN001-TBN016. No PROBLEM line; trackcheck 16 of 18 owned
groups joined (g08 / g16 by overlap), g20 / g21 not drawn (pours), 0 extra joins, 0 loose. Raw widths in brackets.

## Drawn

- **Wide links `w: 9.4`, one segment land centre -> via centre** (g04-g07, g09: the ring partly overlaps the land,
  solid copper between): g04 C24.2-VU004 (14.9-15.2), g05 R9.1-VU005 (15.0-15.3), g06 R9.2-VU006 (15.1), g07 C25.1-VU007
  (10.9-12.3), g09 R8.1-VU008 (14.7-15.6), g19 U5.8-VU064 (9.2-9.3; land-to-ring gap 5.8).
- **Thin `w: 3.5`:** g06 R9.2 -> y 63.05 -> C3.2 (2.6-3.3); g10 R8.2-C3.1 link y 80.58 and C3.1 -> VU002 (2.6-3.7); g11
  VU012 -> y 111.23 -> x 147.98 -> VU066 (2.9-3.7, one 2.5); g12 VU032 -> x 183.49 -> y 119.0 -> U5.6 (3.0-3.7); g13
  VU023 -> U5.7 (3.0-3.5) with a real 1.2-mil dip under VU028's ring at x 414-429; g14 VU033 -> U5.3 (3.1-3.7) with a
  real 3.4-mil jog at x ~249; g15 VU034 -> U5.2 (3.0-3.6); g17 VU050 -> U5.1 vertical x 294.1 (3.3-3.6); g18 VU059 -> y
  303.6 under U5.1 -> x 309.3 -> VU051 (3.0-3.9; the y 303.6 run reads 4.1).

## Not drawn

- g08 (C25.2, VU003): the via sits deep in the land's edge (centre 1.7 outside it), no waist: no link needed (joined).
- g16 (U5.5, VU016): via in the land.
- g20 GND island x 280-480 y 120-178: U5.4 by a 17.5-wide band on its S side and an E spoke (5.8-6.8, y 138.3);
  VU015 / VU027 solid; no plain trace.
- g21 GND island x ~253-460 y 192-235: VU045 / VU046 solid; a lobe west to x ~253 (y 197-207) under U5.3. Its neck to
  VU061 is a cross-shaped pour strip between the cut-outs of VU043 / VU044 / VU051 / VU052, only 2.9-3.5 wide at x
  ~341.4 (y 225-239) and 2.7-3.6 at x ~339.7 (y 253-271): **the zones step must keep it** (the island's only join to
  VU061, at or below a 3-mil min width; else a track).
- g01 in the area: pour fill only: fingers from the top band between the top-row lands at x 210.3 (3.7), 247.2 (3.3,
  ends y ~97), 281.9 (2.65, ends y ~103) (gaps 5.4-7.9 to the lands: fill); a dead-end finger at (548-560, ~103)
  between the g10 / g11 traces; the broad right-hand region (VU038, VU065 solid).

## Unsure

- Every land-to-via link on the centre-to-centre line: the six off-45 notes (0.8-17.3 deg) are meant.
- TBN004 starts on R9.2's centre, 0.55 off the measured axis y 80.6 (run ~7 mil outside the land).
- g11's end at VU066 kept on its axis, 2.7 from the via centre, inside the ring, at (232.61, 323.79).
- g11's long run at y ~111 drifts 0.35 over 350 mil with no visible step: drawn straight at the mean.

## Checks

- No PROBLEM line; 23 segments within 0.02 deg (rounding); readback 0 differences; none of the 3 track_dangling mine.
- DRC clearance (drawn / photo; smaller drawn only where a ring / land reads smaller on the photo; step 8): g11 vs rings
  VU004 4.87 / 4.99, VU005 4.47 / 4.72, VU006 4.37 / 5.03, VU007 3.97 / 5.35 (ring ~1.4 small toward the trace), VU008
  4.67 / 5.14, VU048 4.89 / 5.06; g11 vs g12 4.27 / survey 4.14-4.32; g12 vs VU023 4.95 / 4.97, VU013 4.55 / 5.25; g13
  dip vs VU028 4.2 / 5.13; g13 vs VU025 4.24 / 4.50; g13 vs U5.4 corner 4.30 / >= 4.73 (rounded), U5.3 corner 4.85 /
  >= 5.07; g06 vs R8.1 / R8.2 4.51 / 4.64-5.30; g10 vs C3.2 corner 4.19 / 5.39; g18 vs U5.1 4.44 / 3.4-3.6 (land reads
  ~0.7 larger).
