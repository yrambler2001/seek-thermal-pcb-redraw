# Board B step 5: B.Cu far-west drafter ba (2026-12-01, wave 1)

Opus; ~335k tokens, 147 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/B.Cu/far_west.yaml`, 35 entries TBA001-TBA035; crops `work\B\views\ba\chk_*.png`.

No PROBLEM line; no clearance error or short involving these tracks; trackcheck: every owned trace group joined, the
pours open.

Drawn (raw; design = raw + 0.2):

| group | drawn | class |
|---|---|---|
| westg05 | Q1.2 -> VW015 -> R28.2, the R28.2-C28.2 link | thin (3.77-4.60) |
| westg06 | VW005 -> R28.1 neck | thin (4.34-4.39) |
| westg07 | TP3 -> VW013, VW013 -> C17.2, the C17.2-C5.2 link, VW013 -> R2.3 | mid (6.76-7.65) |
| westg08 | U1.1 -> VW018 | wide (8.79-8.86) |
| | VW018 -> C7.1 | mid (7.99-8.13) |
| | C7.1 -> TP9 | thin (3.86-4.51) |
| westg09 | C4.2-C16.2, C16.2 -> TP2, TP2 -> VW022 | wide (8.96-9.55) |
| | TP2 -> R2.2 | mid (7.04-7.29) |
| westg10 | C3.2-C15.1, C15.1 -> VW024, the TP1 branch | wide (8.98-9.71) |
| | VW024 -> R2.1 | mid (6.87-7.55) |
| westg11 | TP4 -> VW016 | thin (4.15-4.57) |
| westg16 | U1.3-C14.1, U1.4-L27.1, C14.1-L27.1 | thin by the short-link rule (narrowest 6.15-6.2) |
| westg01 | VW009 -> C16.1, C4.1-C3.1, C3.1 -> VW029 | wide (9.2-9.9) |
| | C5.1-C17.1 | mid (7.16-7.43) |
| | Q1.3 -> the copper area round Q1.1 (ends ~3 inside it) | thin (3.67-4.20) |
| | C28.1 -> VW007 | thin (6.88-7.09) |
| westg02 | VW012-U1.2, the U1.2-U1.5 bridge, VW008-C27.1, VW010-R22.1, R22.1 -> C14.2 | wide (8.95-10.6) |
| westg03 | VW023-C7.2 | wide (9.31-9.91) |

Left for the zones step:
- westg01 (the west GND pour): the spokes / joins of J3 / VW003, VW007, VW009, VW011, VW014, VW028, C28.1 (N, S), Q1.3,
  C16.1 (W, E, S), C5.1 (N, W), C17.1 (W), C4.1 / C3.1's sides; the copper area round Q1.1 (x 62-90, y 296-320) with its
  broad curved neck to VW021 (narrowest 8.0 raw); the N1 strip; the region y 373-380, the column x 197-210 and the
  bottom band with VW030, VW031, C15.2.
- westg02 (the J4 / U1 pour): J4's west end and its neck x 425-432, VW002's S neck, VW004's joins, the lobes to VW008 /
  VW010.
- westg03 (GND pour piece): the strip x 389-401 (11 wide at the top, 6.3 lower), C7.2's N / E spokes, the dead-end band
  y 320-332 out to x ~505, the arc round TH2, the lower region and bottom band with VW033.
- westg08: the comb-shaped band at R2.5-R2.8's right ends (x 393-406, y 228-284) and its broad join to U1.1 (y 259-271).
- westg12: VW032 inside J5's land; J5's east end joins the region x 315-358, y 383-445: no track.

Unsure:
- U1.1-VW018 vs VW018-C7.1 (x 418, y 277-300): on one line, but 8.8 vs 8.0 raw: one wide, one mid (maybe one width in
  the original).
- The three VIN_LDO links U1.3-C14.1 (470-484, 240.8), U1.4-L27.1 (470-484, 266.3), C14.1-L27.1 (495.4, 250-258): each
  has a straight middle at a constant 6.15-6.3 raw, fitting neither thin nor mid: drawn thin as the brief says; an own
  width ~6.4 (0.16 mm) would match the photo better.
- TP2-VW022 (309-320, 326-342): east then 45 deg into the via (the centre-to-centre line at 16 deg would put the upper edge
  2-4 too low).
- C28.1-VW007 (154-162, 152): one straight segment at -7.7 deg (the photo's straight neck on the centre line): the only
  off-45 note for this file, meant; its width at the thin / mid boundary.
- U1.2-U1.5 bridge (424-438, 240-254): a wide 45-deg link (a small zone would also be reasonable).
- R22.1 -> C14.2 (504-535, 198-237): both ends broad flares; the band could be pour fill between clearances.
- Smaller: the C16.2 -> TP2 jog (266-276, 321-330) one 45-deg step; VW024 -> R2.1's rounded bend (360-377, 353-369) one
  45-deg step (the photo's arc up to ~3.7 off it at y 352); the VW021-Q1.1 neck left to zones (could be a land-to-via
  link).

Checks: `draw.py B --work ba --drc` readback 0; one track_dangling at TBA025's end inside the area round Q1.1 (waits for
the zone); other errors elsewhere (In2 / In3 / F.Cu gaps, U3's lands). trackcheck (12 groups): 8 joined, 4 open (g01,
g02, g03, g08: pours), 0 EXTRA JOIN, 0 loose. Overlay checked along every trace.
