# Board D step 5, F.Cu mid: drafter fm's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/F.Cu/mid.yaml`, 16 entries TFM001-TFM016. No PROBLEM or off-45 lines for the file, readback 0
differences; trackcheck 16 of 17 owned groups joined (g17 open: a zone), 0 extra joins, nothing loose.

## Drawn (raw widths; F.Cu offset 0)

| group | tracks | class (raw) |
|---|---|---|
| g03 | TFM001 D2-D1-C4.2; TFM002 FB4.2-C13.2 link; TFM003 C13.2-C4.2 link | mid 7.4 (7.0-8.0) |
| g07 | TFM004 F2-D3; TFM005 D3-FB6.2 (runs west out of the area) | thin 3.5 (2.9-4.05) |
| g10 / g11 (USB pair) | TFM006 E2-U3.7; TFM007 E1-U3.6 | thin 3.5 (3.1-4.3) |
| g12 / g13 / g14 | TFM008 G2-L2.8; TFM009 G1-L2.7; TFM010 H1-VL025 | thin 3.5 (2.8-4.1) |
| g18 / g19 | TFM011 L2.2-VL064; TFM012 L2.3-VL060 | thin 3.5 (3.06-4.3) |
| g90, g100, g102 | land-to-via necks TFM013, TFM014, TFM016 | thin 3.5 (narrowest 4.32 / 3.76 / 3.80) |
| g101 | TFM015 VL023-L2.5 (ring and land solidly merged) | wide 9.4 (narrowest ~11) |

## Not drawn (zones step)

- g17 (U3.4, U3.5, VL041): an irregular GND copper area, not a trace: VL041 inside U3.5, the area east of VL041 (x
  345-373, y 532-575), a band 6.2-10.4 wide bending round VL048, U3.4's join to that band at y 580-588 and a dead-end
  area x 310-357 y 614-640.
- g89, g91, g99: the via ring overlaps the land (VL035 on FB4.1, VL037 on R2.1, VL036 in L2.1): no track needed (as
  board A's F39); trackcheck / KiCad treat them as joined.
- g01 parts: no plain GND trace. The strip between the L2 rows (y 493.4, x ~353-437, 5.6-6.4 wide) is pour fill (7.5-7.8
  from the lands on both sides = the pour's gap round the other L2 lands, 6.96-7.74); as a track it would be its own
  width ~5.9. C13.1 / C4.1 south spokes (5.9-6.7) and U3.8's north join (5.8-5.9): thermal spokes. The strip east of U2
  (x ~493-522): wavy edges round the vias, pour fill.

## Unsure

- TFM007's start at E1 (300.5, 408-416): the axis passes 8.6 from the ball centre (just outside the ball): a 2-mil
  45-deg stub joins it in.
- U3.7 / U3.6 at y 533-536: both axes end 1.5-1.6 outside the lands: a 45-deg stub into each land.
- TFM010: axis 2.5 from H1's centre and 1.8 from VL025's: kept on the measured axis.
- TFM014: the neck centre slants 425.6 -> 426.0: drawn vertical at 425.8.
- TFM005 enters FB6.2 at ~(143-149, 454-460) through a 45-deg bend.
- TFM011: both jogs are real copper (3.5 at y 614-617, 6.4 at x 340-346).
- TFM012: the vertical drawn at L2.3's x (0.32 from the measured axis); the diagonal moved 0.15 so VL065 / VL058 keep
  5.04 (photo 5.23 / 5.06); the horizontal on its axis y 663.81 (snapping to VL060's y would narrow the gap to TFM011
  below the photo's).
- g101: the wide class comes from a flared joint; the narrowest ~11 is itself uncertain.

## Checks (DRC)

37 clearance pairs of these tracks, drawn 4.11-4.81; the photo reads under 5 at every one (3.0-5.0): the original's
dense layout, for step 8. USB pair to each other 4.5-4.7 drawn / 3.9-4.6 photo; TFM006 vs C4.1 / C4.2 4.11 / 3.0-4.4;
TFM006-D1 4.50 / 4.30; TFM006-E1 4.63 / 4.19; TFM008-G1 4.31 / 3.95-4.96; TFM005-C1 4.50 / 4.2-4.3; TFM007 vs VL024 /
VL033 4.62 / 4.95 / 4.82; g18 / g19 vs VL036, VL056, VL060, VL043 and each other 4.42-4.81 / 4.03-4.97; TFM005-TFW001
4.6 / ~4.5. Drawn ~0.5 tighter than the photo in two places, not from the traces: TFM004 vs E2 (the photo's E2 top
edge 0.6 lower than the drawn ball), TFM011 vs VL060 (ring reads 15.58 across vs 15.82 drawn).
