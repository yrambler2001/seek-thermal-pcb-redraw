# Board D step 5, B.Cu west: drafter bbw's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/B.Cu/west.yaml`, 41 entries TBW001-TBW041. All 16 owned groups joined (trackcheck), 0 extra
joins; no PROBLEM line, readback 0 differences. Raw widths in mil.

## Owned groups

- g22 (VSSA): TBW001 R26.1-C12.2 link mid (6.9-8.2); TBW002 C12.2 -> VL011 mid (7.0-8.0).
- g23 (VDDA): TBW003 R25.2-C12.1 link mid (7.1-7.7; the reading's 9.6 was a slanted cut); TBW004 C12.1 -> VL010 wide
  (9.0-10.1).
- g33: TBW006 R6.2 -> VL001 thin (2.9-3.75); TBW007 VL001-U6.A1 neck thin (narrowest 4.43).
- g34: TBW008 R7.2 -> VL002 thin; TBW009 U6.B1-VL002 neck thin (3.0-3.5).
- g35 (+2V8): all four runs read 4.7-6.2 (no class): own widths TBW010 the x ~42 strip R7.1 -> R6.1 5.4, TBW011 R6.1
  -> C5.1 5.0, TBW012 U6.A2 -> C5.1 5.4, TBW013 C5.1 -> VL028 5.1 (pooled ~5.2: one width for the net is the
  orchestrator's call).
- g36: TBW005 VU056 -> R25.1 wide (link 15.3-15.9 across a 1.7 gap).
- g37: TBW014 VL032 -> R1.2, TBW015 VL032 -> U4.2 thin.
- g38: TBW016 VL053 -> U4.1 mid (7.24-7.5).
- g39: TBW017 VL045 -> C23.1, TBW018 C23.1-R19.1 wide (9.1-9.5).
- g40: TBW019 VL047 -> U4.3, TBW020 VL047 -> C23.2, TBW021 C23.2-R19.2 wide (9.1-9.7).
- g41: TBW022 U4.5-U4.4 bridge mid (7.0-7.2); TBW023 U4.4 -> FB3.1 mid (6.7-7.8); TBW024 FB3.1 -> VL072 wide (ring
  overlaps the land).
- g42: TBW025 VL069 -> FB3.2 mid (7.45-7.8). g43: TBW026 VL068 -> J3.23 thin. g68: TBW027 VL078 -> P1.A4 wide. g69:
  TBW028 R5.2 -> P1.A5 thin. g70: TBW029 VL075 -> P1.A1 wide (9.2-10.4), TBW030 VL075 -> R5.1 thin.

## g01 (GND) plain-trace parts drawn

- TBW031 the band y 505-509.5 thin; TBW032 the R_57 band to VL003, own width 6.6; TBW033 one thin track: the trace x
  ~170.5, the dip under VL068 and the band y ~706; TBW034 the band y ~739 thin.
- TBW035 / TBW036 / TBW037: thin GND traces not in the reading's note (y 300.2 under R25; strips x 75.6 and x 59.5).
- TBW038 / TBW039: U4.7's fingers x 66 (dead end as on the photo) and x 91.6, thin.
- TBW040 (U4.6-U4.7) and TBW041 (R1.1-VL059): short mid links.

## Left for zones

- U6.B2's E / S spokes (5.8-7.6); the band y 404-411 (pour fill between via clearances); the VU057 / VU058 island; the
  trunk x 184-194 (varying-width neck between the VL072 / VL073 clearances); the GND finger under R7.2 / beside U6 (x
  60-121, y 330-355, 3.3-8.3 wide, sloped, ending (121.4, 354.9)); the dead-end blob x 90-106 y 300-311; U4.7's x ~91
  wedge (tip (105, 594)); the thermal spokes of C24.1, R26.2, C5.2, R1.1, C19.1, VL059, U4.6's W / S spokes.

## Unsure

- (215.7, 350-355): TBW002 has a 3.4-mil jog (the parallel g23 trace runs straight there): drawn; could be damage.
- TBW032 (170-200, 325-356): may be pour fill between g22 / g23 (~7.7 gap each side); kept as a track so VL003 stays
  joined.
- TBW040 / TBW041 may be relief spokes rather than links (TBW041 was listed among the thermal spokes in the brief).
- TBW033: the curve under VL068 drawn as a 28.8-deg segment and a V at (190.4, 716) inside the trunk; a 60-deg piece at
  (218-226, 706-720): both angles on the photo, intended.
- TBW003 near (102.5, 292): the corner overhangs R25.2's bottom edge by ~1.2 over ~3 mil.

## Checks

- Off-45 segments only where meant. trackcheck loose only TBW031, 033, 034, 035-037 (GND pour pieces, until the zones).
- DRC (drawn / photo): TBW010 vs R6.2 3.54 / 3.4-3.96; TBW002 vs TBN009 4.30 / 4.0-4.1; TBW038 / 039 vs U4 lands
  4.39-4.82 / 4.06-5.6 (the original's spacing); TBW015 vs C23.1 3.91 / 4.57, TBW001 vs R25.2 4.84 / 7.0 (land corners
  read rounded); TBW002 vs VL003 4.36-4.53 / 5.2-6.9, TBW033 vs VL068 4.64 / 5.4-5.8 (rings read small on that side).
