# Board D step 8d: teardrops fitted to D's own flares, drafter td8's report (2026-11-25; saved by the orchestrator)

Teardrops on for board D, sized to the original's own flares. Last private build: readback check 0 differences, no
PROBLEM line, `teardrops: 423 teardrop fill pieces`; DRC 0 violations, 0 unconnected, 12 excluded as decided; trackcheck
unchanged on every copper layer (F.Cu 108, In1 1, In2 22, In3 18, In4 3, B.Cu 72 joined; 0 open, 0 extra joins; loose only
the 6 islands ZF02, ZI202, ZI302, ZI303, ZB02, ZB03); no teardrop cut back by a clearance (all 423 teardrop zones have a
fill; the largest unfilled part of an outline outside its own land is 0.1 mil^2, the 1-mil minimum-width rounding).

D's flares are small: a thin track is ~2 mil wider than the track half a mil from the land edge, back to the track width
2.5-3 mil out (smaller than on A). KiCad's default teardrops are 3-9 mil too wide on D.

## Decided values

`board.yaml teardrops:` one size in mil per class: both ratios 1.0, so the mil caps (max_length / max_width) set the size;
all curved, `prefer_zone: false`; filter_ratio 0.9 and two_segments KiCad's defaults.

| class | applies to | values | drawn size |
|---|---|---|---|
| via | all vias | max_length 3.5, max_width 8 | 8 wide at the ring, 3.5 long from the ring edge, concave; 9.4 tracks get none |
| round | U2's balls (d 16.8), U6 (d 10.1), J1.2-J1.10 (d 35.2) | max_length 3.5, max_width 10.5 | 10.5 wide at the ball (U6 10.1), 3.5 long |
| rect | every other land (J3, R3, L2 / L5, U5, X1, U7, U3, J1.1, P1, U1) | max_length 3.5, max_width 9 | min(land, 9) wide, 3.5 long |

Footprint classes (top-level `teardrops:` in the footprint file), land types where 5.2-9.4 tracks are the majority:

| footprint | values | drawn size |
|---|---|---|
| SMD0402_P34, _P36, _P39, _P39_C25 | ratios 1.0, max_length 2.5, curved, prefer_zone false | the land's width (23.1 / 19.8 / 19.9 / 18.97), 2.5 long |
| WSON6_2x2_P0.65_EP (U4) | ratios 1.0, max_length 1.5, max_width 13, straight, prefer_zone false | 12.88 (the land) x 1.5; the exposed pad 13 x 1.5 |
| SMD0805_P63 (L8) | max_length 2, max_width 14, straight, prefer_zone false | 14 x 2 (one junction only: weak evidence) |

No class: U1 (its thin tracks get worse with any class, the wide ones do not change), P1 (no class made a visible
difference on its 9.4 fingers), R3 / J3 (thin tracks are the majority).

## How the flares were measured

- Junctions: every track end inside a land or via of the drawn board (514; 513 with an exit point): the point where the
  track's centreline leaves the drawn land / via, `s` = the distance along the track from there; for a via with a
  trimmed ring the outline is the ring plus its round pad zone.
- Cuts: the photo copper width across the track at s = -3 ... 16 in 0.5 steps, with measure.py's own profile and
  `cut_width` code, one Otsu threshold per junction over +-20 mil, the layer registration applied (a script only batched
  these cuts; nothing extracted from the photos). Design = raw + the layer offset (F.Cu / B.Cu 0, In2 -0.4, In3 -0.7).
  Cross-check: `measure.py D cut B.Cu --at 303.2,631.496 ... --angle 0 --len 20` at VL054 (TBS002) 5.60 / 4.92 / 4.42 / 3.89
  / 4.00 / 3.73 at s 0 / 0.5 / 1 / 2 / 3 / 10, the same as the batch.
- Drawn: the read-back copper of each build (lands, vias at their per-layer size, tracks, zone fills, teardrop fills) cut
  at the same lines. Comparison: rms of drawn - photo over s -2 ... 7 (vias), -0.5 ... 5 (balls), 0.5 ... 6 (lands and
  links); a cut used only up to where other drawn copper enters it; a junction counts only with >= 1.5 mil of track
  outside the land.
- 449 junctions compared: 214 at vias (F.Cu 88, B.Cu 66, In2 31, In3 29; 51 on trimmed rings), 78 at U2's balls, 157 at
  lands; groups: thin / 5.2 / mid / wide track classes, dogbones, short links (< 12 mil between two lands: the whole link
  is flare), off-centre ends (a stub inside the land). Excluded 3: U5.6 (the track runs along the land's corner), R3.6 /
  R3.7 (the track leaves the land diagonally at its corner; KiCad draws none either).

## The original's flares and the drawing

Group means of design widths at s 0 / 0.5 / 1 / 2 / 3 / 4 (last build; at s 0 on a land the cut runs along the land's
edge: read s 0.5 there).

| group | n | photo | drawn |
|---|---|---|---|
| vias, thin, outer rings | 41 | 6.3 / 5.3 / 4.7 / 3.9 / 3.6 / 3.5 | 6.4 / 5.4 / 4.8 / 3.9 / 3.6 / 3.5 |
| vias, thin, inner pads 18.2 | 32 | 5.9 / 4.9 / 4.2 / 3.6 / 3.5 / 3.5 | 6.1 / 5.3 / 4.7 / 3.9 / 3.6 / 3.5 |
| vias, thin, trimmed outer rings | 16 | 5.7 / 4.9 / 4.4 / 3.7 / 3.5 / 3.4 | 4.9 / 4.3 / 4.0 / 3.6 / 3.5 / 3.5 |
| vias, thin, trimmed inner pads | 16 | 6.2 / 5.2 / 4.4 / 3.4 / 3.3 / 3.4 | 5.1 / 4.2 / 3.8 / 3.5 / 3.5 / 3.5 |
| via dogbones (via end) | 24 | 6.1 / 5.4 / 5.0 / 4.5 / 4.2 / 4.0 | 5.5 / 4.9 / 4.5 / 4.0 / 3.9 / 4.2 |
| vias, 9.4 tracks | 16 | 10.1 / 9.8 / 9.6 / 9.5 / 9.3 / 9.3 | 9.6 / 9.6 / 9.5 / 9.5 / 9.4 / 9.4 |
| U2 escape traces | 29 | 6.2 / 5.3 / 4.6 / 3.6 / 3.4 / 3.4 | 6.2 / 5.4 / 4.7 / 3.9 / 3.6 / 3.5 |
| U2 dogbones (ball end) | 24 | 6.4 / 5.2 / 4.5 / 4.0 / 4.1 / 4.5 | 6.1 / 5.3 / 4.7 / 4.0 / 3.8 / 4.0 |
| rect lands, thin | 43 | 6.8 / 5.3 / 4.7 / 3.7 / 3.5 / 3.5 | 7.0 / 5.2 / 4.6 / 3.9 / 3.6 / 3.5 |
| 0402, thin | 16 | 8.4 / 6.0 / 4.8 / 3.6 / 3.3 / 3.2 | 15.7 / 7.1 / 5.1 / 3.7 / 3.5 / 3.5 |
| 0402, 7.4 | 9 | 12.3 / 9.8 / 9.7 / 8.9 / 8.7 / 8.2 | 14.1 / 9.7 / 9.7 / 9.0 / 8.8 / 7.4 |
| 0402, 9.4 | 8 | 12.6 / 11.4 / 10.6 / 9.7 / 9.4 / 9.3 | 14.7 / 11.0 / 10.1 / 9.6 / 9.4 / 9.4 |
| land -> via links, 9.4 | 22 | 13.9 / 12.2 / 11.3 / 10.7 / 10.5 / 9.6 | 15.6 / 11.3 / 10.0 / 9.5 / 9.4 / 9.4 |
| U4, 7.4 / 9.4 | 5 | 11.5 / 10.5 / 9.5 / 8.3 / 7.6 / 7.7 | 14.8 / 10.8 / 9.3 / 7.9 / 7.9 / 7.9 |
| rect lands, 7.4 | 8 | 9.9 / 8.9 / 8.3 / 7.6 / 7.6 / 7.4 | 7.9 / 7.4 / 7.4 / 7.5 / 7.4 / 7.4 |
| P1 fingers etc., 9.4 | 8 | 11.0 / 10.7 / 10.2 / 9.6 / 9.5 / 9.4 | 9.4 everywhere |

- Vias: the same flares on all four layers (5.6-6.9 at s 0); rings with and without a flat look the same; 9.4 tracks show
  essentially no flare at vias.
- Lands: thin flares look the same on vias, balls and every land type; the original's excess with 7.4 / 9.4 tracks at
  lands is about the same in mil as with thin tracks (+2 at 0.5, +1.2 at 1). KiCad sizes a teardrop by the land, not the
  track: hence the wide-track land types' own classes.

## The fit

54 private builds (KiCad's defaults, no teardrops, a mil-cap grid length 1.5-5 x width 5.5-10 curved and straight, a fine
grid, ratio classes, footprint-class alternatives, prefer_zone true / false). Cells: the mean over junctions of the
per-junction rms of drawn - photo / the mean difference.

| set | vias (163) | balls (57) | rect thin (60) | 0402 thin (19) | 0402 wide (46) | lands 7.4 / 9.4 (76) | vias 7.4 / 9.4 (71) |
|---|---|---|---|---|---|---|---|
| no teardrops | 1.01 / -0.5 | 1.36 / -0.9 | 0.95 / -0.5 | 1.08 / -0.4 | 1.37 / -1.0 | 1.15 / -0.8 | 0.70 / -0.4 |
| KiCad's defaults | 3.47 / +3.1 | 4.34 / +4.2 | 4.08 / +3.8 | 9.72 / +9.5 | 5.03 / +4.8 | 4.04 / +3.9 | 2.88 / +2.7 |
| best straight caps | 0.72 (2.5 / 7) | 0.74 (1.5 / 8.5) | 0.58 (2.5 / 5.5) | | | | |
| ratios, curved | 0.71 (0.2 / 0.5) | 0.73 (0.2 / 0.6) | | | | | |
| decided, prefer_zone true | 0.68 | 0.72 | 0.53 | 0.61 | 1.06 | 0.91 | 0.66 |
| **decided** | **0.68 / -0.1** | **0.72 / -0.1** | **0.51 / 0.0** | **0.61 / +0.2** | **0.95 / -0.6** | **0.84 / -0.5** | **0.61 / -0.2** |

- KiCad's defaults are far off: on a via the whole ring wide (15.82) and 7.9 long: 10.2 / 9.6 / 9.2 / 8.1 at s 0 / 0.5 / 1
  / 2 vs the photo's 6.3 / 5.3 / 4.7 / 3.9 (4-5 too wide); on 0402 lands with thin tracks 17.3 / 16.5 / 14.9 vs 6.0 / 4.8 /
  3.6 at s 0.5 / 1 / 2 (11 too wide); on L8 the whole 47.6 land wide.
- The optimum is flat: vias length 3-4 x width 7-9 all 0.68-0.70; balls 3.5 x 9-11 0.717-0.732; rect 3-3.5 x 8.5-9.5
  0.53-0.55; the decided values in the middle; per-junction noise ~0.4-0.6.
- Curved fits slightly better than straight (and looks like the original's concave flares). Mil caps over ratios: with
  ratios the inner pads (18.2) would get 15 % larger flares than the outer rings, the photo shows them slightly smaller;
  J1's 35.2 pads would get 3.5x larger flares.
- 0402 class: with only the board's rect class the 0402 types score 0.60 thin / 1.35 wide; ratio 1, length 2.5, curved
  0.61 / 0.95 (best of: length 2 / 3 / 3.5 thin 0.62 / 0.96 / 1.42, wide 1.15 / 1.03 / 1.05; width ratio 0.8 thin 0.60, wide
  1.17; mil caps 14 / 16 x 3 curved thin 0.70 / 0.81, wide 1.22 / 1.13; straight 12 x 1.5, 14 x 2, 16 x 3 thin 0.95-3.2).
- U4 class: straight 12.88 x 1.5 0.71 on 5 wide junctions (rect class 1.33; curved 12.88 x 3 / 3.5: 1.02 / 0.96).

## D's own features

- **Trimmed rings (`dia_layers` + pad zone):** KiCad anchors the teardrop on the via's own smaller pad on that layer and
  measures its length from that pad's edge (it knows nothing of the round pad zone): 0.4-1.4 (outer) / 0.8-2.1 (inner) of
  the teardrop lies inside the pad zone, the visible flare 0.7-1 narrower than the photo at s 0-1 (rms 0.54 outer, 0.80
  inner); some trimmed inner vias show almost nothing outside the pad zone (VL013, VL049, VL025 on In3 / In2, rms 1.0-1.2).
  No track leaves through a flat, so a teardrop never meets a flat. Crops `fin_via_trim_B_VL054.png`,
  `fin_via_trim_In2_VL033.png`.
- **Pad-in-zone joins (`prefer_zone`):** with KiCad's default (true), KiCad 10 still draws teardrops on vias in pours but
  skips lands lying in a zone of their own net, including lands overlapped by a trimmed via's pad zone: C6.1, C8.1, C20.1,
  C26.1, C27.1, R24.1, C1.2, U2.K6 in ZF01; C14.2, U1.2, U1.5, U4.7 in ZB01; R8.1, R9.1, R9.2 beside the pad zones of
  VU005-VU008. The photo shows the same flares there; with prefer_zone false the 0402 -> via links improve from rms 2.1-2.6
  to 1.4-1.8, DRC stays 0. Where a pour already surrounds the land the teardrop adds nothing (`fin_pourlink_C27_VU039.png`).
- **No flare on the photo:** 9.4 tracks at vias and U2's balls (9.1-9.9 at s 0.5): the drawing has none (the via cap 8 is
  below the track width, the ball's 10.5 shows almost nothing); J3.17, U1.3, U1.4, U3.1, U7.10 (7.4 tracks): none drawn; a
  few thin ones get the class's small flare (~+1 at s 0.5): U2.H2, U2.E7, U2.B1, U2.G2, L5.5, L5.8, C3.2, X1.3 (TFW001),
  U7.1.

## Known compromises (rms >= 1, 76 junctions; all in the CSV)

- Trimmed rings: drawn 1-3 narrower at s 0-1 (VL036 B.Cu, VL013 / VL049 In3, VL025 In2).
- Off-centre track ends (a stub inside the land): VU037 In3, VL029 / VL076 B.Cu, VU035 In2, VL019 / VL048 In3: the photo has
  a one-sided fillet 5-8 wide out to s ~2-3; KiCad draws none or a small one (rms 1.1-2.9); VU037 In3 as on A.
- Short 9.4 links 0402 -> via: the whole link is flare (12.2 / 11.3 / 10.7), drawn ~1-1.5 narrower in the middle (rms
  1.2-1.8: C6, C8, C26, C27, C10, C20, C14); R25.1 rms 3.9 (the cut runs into VU056); L2.5 / C25.1 no teardrop drawn.
- 7.4 tracks on rect-class lands: R3.1 / R3.4 (photo 10.9 / 12.9 at s 0.5) and U4.4's TBW023 get no visible flare.
- Single junctions: X1.3 (TFW002) photo 10.7 at s 0.5 vs 6.0 drawn; L5.4 / R2.2 thin links photo 11.3-11.4; U2.G9 / D8 / D6
  escape flares 6.7-8.2 vs 5.3; VL004 / VL006 / VU066 dogbones: the neck reads 5-6 on the photo, 3.9 drawn; FB1.2 (TFS001):
  the cut runs along the FB1.2-U3.1 band (not a flare comparison, rms 4.9).
- zonecheck (no teardrops -> final): MISSING F.Cu 33 -> 28 blobs (225 -> 198 mil^2), B.Cu 37 -> 34 (326 -> 304), In2 86 -> 85,
  In3 99 -> 99; EXTRA unchanged on F.Cu / In2 / In3, B.Cu 99 -> 110 (797 -> 861 mil^2): 4-6 mil^2 slivers 1.4-2.0 thick at
  0402 land corners (R19, C23.1, C19.2, R26.1, C12.1, R6.1: the land-wide teardrop fills the corner rounding the etch left;
  the lands are drawn square), at P1.A6 / A7 (the thin track near the finger's side: the teardrop sticks out 0.7) and at
  FB3.2 (TBW025 from VL069: the diagonal link enters the land's corner, the land-wide teardrop fans ~5 up the land's side
  over bare laminate, +8 mil^2 at (137.7, 695.4)).
- Caught and fixed: U4's class without a width cap drew a 38.6 x 1.5 strip along the exposed pad's edge (EXTRA 15.5 mil^2):
  `max_width: 13` (`chk_U47_B.png` before, `chk_U47_B_after.png` after).

## Files and crops

- `D/decisions/board.yaml`: only a new top-level `teardrops:` block (via / round / rect / note). A top-level `teardrops:`
  line in `footprints/SMD0402_P34.yaml`, `SMD0402_P36.yaml`, `SMD0402_P39.yaml`, `SMD0402_P39_C25.yaml`,
  `WSON6_2x2_P0.65_EP.yaml`, `SMD0805_P63.yaml`; nothing else changed (m38's `model:` keys untouched; trial lines in
  `P1.yaml` / `X2SON4_1x1.yaml` removed again). The part-own models on C4 / C13 / C22 / C5 / C12 build as library
  variants and keep their land type's teardrops (checked on their junctions).
- Shared files: trial `teardrops:` lines were written by a small script that re-read each file just before writing,
  changed only that one line and refused if anything else differed (CRLF line endings, as most files there).
- Crops `work\D\views\td8\`: `fin_via_B_VL001.png`, `fin_via_In3_VL073.png`, `fin_via_trim_B_VL054.png`,
  `fin_via_trim_In2_VL033.png`, `fin_ball_U2K8.png`, `fin_dogbone_VU062.png`, `fin_rect_R38.png`, `fin_0402_R19_C23.png`,
  `fin_U4.png`, `fin_pourlink_C27_VU039.png`, `chk_FB32_B_fill.png`, `chk_R19_C23_B.png`, `chk_P1A6A7_B.png`,
  `chk_U47_B_after.png`; KiCad's defaults `def_*.png`; U4's uncapped class `chk_U47_B.png`; bare photo `photo_*.png`.
- Per-junction numbers (449: photo and drawn at s 0 / 0.5 / 1 / 2 / 3 / 4, flare length, rms, max, teardrop / trimmed /
  pour flags): `work\D\views\td8\td8_junctions.csv` (a generated folder: a full redraw overwrites it).

## Orchestrator's decisions (2026-11-25)

Adopted as drafted (no separate review: the fit is quantitative over 449 junctions, the drawn flares within ~0.5-0.95 rms
of the photo per group, KiCad's defaults 3.5-9.7). The known compromises stay (KiCad's teardrop model cannot draw a
one-sided fillet or anchor on a pad zone; zoom-level).
