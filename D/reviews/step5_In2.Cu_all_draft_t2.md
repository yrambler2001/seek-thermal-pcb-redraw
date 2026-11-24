# Board D step 5, In2.Cu: drafter t2's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/In2.Cu/all.yaml`, 18 entries T2001-T2018. Every owned trace group (g02-g17) joined, no extra
joins, no draw.py PROBLEM lines.

## Drawn (raw widths; design = raw - 0.4)

- **Thin `w: 3.5`** (mostly 3.3-4.8 raw), one entry each: g02 T2001 J3_6, g03 T2002 J3_8, g04 T2003 J3_16, g05
  T2004 J3_23, g06 T2005 P2_9_P1_0, g07 T2006 SPIFI_MOSI, g08 T2007 J3_7, g09 T2008 U0_RXD, g10 T2009 J3_20, g11 T2010
  J3_3, g12 T2011 DBGEN, g13 T2012 P2_2, g14 T2013 I2C0_SDA, g15 T2014 BUCK_MODE, g16 T2015 J3_12.
- g02 bends east to x 538.5 round VU035's pad (y 191-211) on the photo (not in the reading's note; a straight version
  shorted to VU035's pad).
- g15 at the user's point (290.5, 468.2): no via; the photo gap trace-to-pour below 6.19 raw; drawn trace edge to that
  pour edge 7.0.
- g17 (VBUS): T2016 the first leg from VL073 at its own width `w: 5.2` (10 readings 5.19-5.93 raw, mean 5.62 -> 5.2;
  the survey's 5.1 is 0.1 lower); T2017 the wide part `w: 9.4` (9.3-10.9 raw), starting ~13 mil north of VL078 where
  the photo shows a 9.7-raw parallel-sided piece, through VL078 and VL079 into VL044.
- g01 T2018 (GND): the "finger" at x ~566.2 (y 231-488) between the g08 and g11 traces is a plain 4.2-raw trace (gaps
  5 raw to g08, 7 raw to g11: narrower than pour fill would leave): drawn as a track ending ~3 mil inside the pour at
  each end; `loose` in trackcheck / `track_dangling` in DRC until the zones join it.

## Not drawn (zones step)

- g01 main pour (25 vias): top band, left / right edge strips, the area x 543-579 y 140-195 with the necks beside
  VU012's anti-pad, the strip at x ~545.7 (y 205-265; ~7-raw gaps both sides, as pour fill), the area x 506-548 y
  300-500, round VL043 and VL056-VL058, the strip holding VL052, the lower-left and lower-right areas. The diagonal strip
  x+y ~1052 below the finger is borderline (constant 7.3-8.0 raw, pour-like gaps): left to zones (could be a mid-class
  GND trace).
- Pour islands g18 (VU061, VU046), g19 (VU024, VU027), g20 (VU057, VU058), g21 (VL009, VL015), g22 (VL003, VU067,
  VL012).
- Not owned: VL005's island has a strip at y ~415.9 reading 3.6-3.9 raw between g10 and g06 (looks like a trace).

## Unsure

- Steps that may be photo seams (each drawn as a short jog following the photo, flagged in its note): g03 at x 210.5 y
  67 (1.4 mil); g04 at x 320.5 y 311-313 (1.7); g12 at x 324.5 y 303-304 (0.8); the wide VBUS at x 480-486 y 638-644
  (2.75 in x+y, ~1.95 sideways). At x ~320 the laminate colour also changes, but other traces crossing x 320 do not
  step.
- g09 at (490.8, 131): follows VU016's pad ring with a 1.65-mil kink.
- g05's end at VU028: the axis passes 8.6 mil from the via centre; ends at (409.8, 170.4) and joins the centre with a
  horizontal segment.

## Checks

- DRC (no shorts): trace vs via pads that the tracks join drawn 2.66-3.75 where the photo shows 3.75-4.86 raw (the drawn
  18.2 pads reach 1-2 mil beyond the photo's pad edges, which look shaved or offset near traces): VU016/g09,
  VL025/g02, VU060/g12, VU059/g04, VL002/g10, VU049/g12, VU009/g06, VU035/g02, VU021/g02, VU047/the GND finger. Trace
  vs trace: g06/g10 4.35, g04/g12 4.35, g12/g13 4.40 drawn (photo 3.83-4.02 raw = 4.2-4.4 design). g07 vs VU044's pad
  4.95.
- trackcheck In2.Cu (g01-g22): 16 joined (g02-g17), 0 open, 0 extra joins, 1 loose (T2018, expected); g01 and g18-g22
  not drawn (zones).
