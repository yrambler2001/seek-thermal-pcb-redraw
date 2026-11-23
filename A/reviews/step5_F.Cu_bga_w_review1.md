# Step 5 review: F.Cu tracks, BGA west half (U2 columns A-E) -- review 1 (rfw)

Area: box x 180-328, y 75-375 mil (U2 balls A1 .. E10). Reviewer (independent): photos + drawing only, with
`view.py` (overlay on), `items.py`, `measure.py` and `trackcheck.py`, all on the shared build. Not opened: the
decision files under `A/decisions/tracks/`, the drafters' reports, the netlist readings in `A/netlist/`.

Conventions: an offset is the photo centreline minus the drawn centreline, perpendicular to the track, in mil.
For diagonals I quote the `x+y` / `x-y` that `measure.py cut` prints (a change of 1.0 in x-y is 0.71 mil
perpendicular). "Raw" = width read on the 4TopNoMask photo; design width = raw + 0.5 (F.Cu offset), so a
photo gap reads 0.5 wider than the design gap.

## Result in short

| check | result |
|---|---|
| drawn tracks with a part in the box | 41 entries, 54 segments (thin `w 3` and wide `w 8.5`) |
| missing traces (plain trace on the photo, not drawn) | **0** |
| extra tracks (drawn, no copper under it) | **0** (no cut on a drawn track found laminate) |
| width class | **all right** (thin raw 2.0-3.0; wide raw 7.2-8.9; dogbone necks by their narrowest reading) |
| centreline | ~300 cuts (175 in a 3-mil batch along every free run, ~130 targeted, edge-line fits on 3 runs); every track's mean offset <= 0.45 except W1 (single cuts up to 0.55 at bends / flares) |
| trackcheck `--box 180 75 328 375` | 32 joined, 1 open (F05, closed by the west GND pour outside the box), **0 EXTRA JOIN, 0 loose** |
| DRC items given | both **ok**: the photo shows the same gap |
| **wrong** | **1** (USB0_VSSA diagonal from U2.D3, 0.74 mil off) |
| **doubtful** | **0** |
| **ok, noted** | 6 (two DRC items, one borderline centreline, two zoom-only remarks, the F05 open) |

## Wrong

### W1. USB0_VSSA, diagonal U2.D3 -> (297.82, 320.8) (the south-east branch from D3)

- **Photo:** the trace runs 45 degrees from D3 to a bend onto the horizontal at y 320.8. Its axis is
  **x-y = -21.95**: 7 cuts at 135 deg from (286, 309) to (295, 318) (`measure.py A cut F.Cu ... --len 5`) give
  x-y -22.17 / -22.18 / -22.15 / -21.93 / -21.61 / -21.81 (the first cut, at the land flare, -23.37, left out);
  `edgeline` on both edges: NE edge through (291.84, 312.16) at 46.2 deg, SW edge through (292.23, 315.77) at
  43.7 deg, mid-line x-y -21.93, raw width 2.3. The 3-mil batch gives offsets -0.58 / -0.60 / -0.62 / -0.97
  (all to the north-east). The horizontal part is right (8 cuts on y 320.8: -0.11 .. +0.12), so the photo bend
  is at about **(298.85, 320.8)**.
- **Drawing:** one exact-45 segment from the D3 centre, x-y = -22.98 -> the whole 24-mil run lies **0.74 mil
  south-west** of the photo axis, and the corner is ~1.0 mil west of the photo bend. (The photo axis passes
  ~0.7 mil from D3's drawn centre, ~0.9 from the photo land centre measured with `rect --hint 14,14`
  (280.82, 304.03); so only the bit inside the land should aim at the centre.)
- **Suggested:** keep the D3 end, put the run on the measured axis and step to the centre inside the land:
  `path: [U2.D3, [281.79, 303.74], [298.85, 320.8], ...]` (a 1.0-mil horizontal stub inside the land, then exact
  45 degrees on x-y = -21.95 to the bend; the horizontal y 320.8 unchanged). Nothing else is near (the closest
  copper is the SW branch of the same net), so no clearance change.

## Clearance items from the DRC list

### C1. J3_8 / J3_6, side by side near (288-300, 100-110): drawn gap 4.76 -- ok

- The two close parts are the parallel diagonals J3_8 (D9 -> bend (295.5, 100.02), x+y 395.52) and J3_6
  ((297.4, 109.1) -> (307.8, 98.7), x+y 406.5); they overlap for ~5 mil along.
- **Photo** (5 cuts at 45 deg through (295.5-297.5, 103.5-105.5), `--len 8`, plus the same with `--dark`):
  centres x+y 395.26-395.62 and 406.44-406.65, centre distance 7.68-7.97 (mean 7.84; drawn 7.76); **raw gap
  5.09-5.40 (mean 5.23) -> 4.6-4.9 design (mean 4.73)**; raw widths 2.2-2.8 (thin).
- The drawn gap is the photo's gap. No change.

### C2. USB0_DM (wide, E2 -> south) passing U2.D1 near (288-297, 357-367): drawn gap 4.70 -- ok

- **Photo** (cuts at 0 deg through (292, 364 / 365.5 / 366.73 / 368 / 369.5), `--len 16`; `--dark` at x 290):
  D1 land east edge ~287.9; DM trace centre x 296.58-296.72 (drawn 296.6), raw width 7.4-8.1; **raw gap D1-DM
  4.99-5.22 -> 4.5-4.7 design**.
- The drawn gap is the photo's gap (the photo is if anything a little tighter). No change.
- Same place, other side (not in the list, probably a different rule for the USB pair): DM to U2.E1 is drawn
  **4.55** (E1 west edge 305.40, DM east edge 300.85). Photo (`cut ... --dark` at x 302.5): raw gap 4.60 at
  y 366.7, 4.80 at 368.5, 5.34 at 365 -> 4.1-4.8 design. The photo is this tight too: ok.

## Ok, noted

1. **SPIFI_CS diagonal U2.E7 -> (328.1, 193.61)** (TFW016): photo axis slightly north-east: 6 cuts give x-y
   134.56-135.35 (drawn 134.50), rising towards the bend; edge-line fit of both edges: mid-line x-y 135.09
   (0.42 mil off), edges at 46.9 / 46.6 deg. The vertical below is right (x 327.95-328.29 at y 198-210). Mean
   offset 0.42, 0.5-0.55 only near the bend: at the noise limit, **no change needed** (if touched: bend at
   (328.1, 193.0)).
2. **USB0_DM start inside U2.E2** at (315.6, 338.6): the photo trace leaves E2 off-centre (axis x+y 654.1,
   4.7 mil from the ball centre) and the end is the axis point nearest the centre, as the rules ask. Because
   axis offset + half width (4.74 + 4.25) exceeds the land radius, the round end sticks out of the land by
   up to ~2 mil on the south-east side around (318.5-320, 338-342), where the photo is laminate. Zoom-only,
   inherent to an end on that axis, and teardrops will reshape the junction: no change suggested.
   (USB0_DP start inside E1 at (315.5, 366.73): the same effect, 0.6 mil, negligible.)
3. **A4 -> VU057** (TFW013, wide): in the neck the photo axis is 0.4-0.5 mil north-east (x-y -85.28 / -85.44,
   drawn -85.97; -84.67 at the via flare). At the limit, no change.
4. **trackcheck F05 open** ([U2.A3, U2.B3, VU071] + [U2.A2, VU078], GND): inside the box these are not joined
   (a laminate channel from (176, 337) to (183, 322) and a notch at (183-195, 322-333) separate them). Just
   west of the box a large GND pour (x ~143-182, y ~267-375) joins A3 (through a lobe at y ~296-312) and VU078
   (at x ~165-172, y ~340-355). So the open is the expected one for the zones step.
5. C1 and C2 above.

## Undrawn pours / areas (for the zones step)

| place | what it touches |
|---|---|
| west GND pour, x ~143-183, y ~267-375 (only its east edge, x 180-183, is in the box) | U2.A3 (merges with the land's west side) and the area under the A3 -> VU071 link (x 180-195, y 305-322, so VU071 and, via its link, U2.B3); outside the box VU078 (U2.A2's via). Not U2.A4, A2's land or their links (dark gaps 3-4 mil). |
| west lobe, x <= 182, y ~80-118 | nothing in the box (>= 3 mil dark gap to U2.A10, its neck, and U2.A9) |
| west lobe, x <= 182, y ~205-246 | nothing in the box; its south end comes close to VU057 / the A5 link at (165-172, 243-246), outside the box: for the west reviewer |
| U2.E4 + VU064 (VDD) | land and via ring overlap directly (centres 13.2 apart): joined without a track, nothing to draw |
| (outside, north) copper finger x 184-193, y 55-68 | above the box; for the north reviewer |

The A3 -> VU071 link itself is a plain wide trace (straight NE edge: `edgeline` 44.4 deg, raw width 8.6-9.2 in
the free part, offsets -0.30 .. +0.01) with the pour merging on its south-west side near A3: the drawn
TFW001 is right; the zone will cover the rest.

## Checked and found right

All cuts are `measure.py A cut F.Cu` across the track (the batch: every 3 mil along every free run, `--len 9`;
widths also with `width --len 10`). Offsets in mil (perpendicular), raw widths.

| track (net) | cuts | offset | raw width | notes |
|---|---|---|---|---|
| J3_8: D9 -> NE -> N x 295.5 | 7 + 7 | -0.28 .. +0.14 | 2.1-2.9 | bend (295.5, 100.02) right |
| J3_6: D8 -> NE -> N x 297.4 -> NE -> E y 98.7 -> NE -> N x 327.9 | 26 | -0.36 .. +0.16 (-0.56 at the D8 flare) | 2.1-3.0 | all 5 bends at the photo bends; horizontal y 98.49-98.82 |
| P2_5: D10 -> NW -> N x 273.4 (part y > 68) | 5 | x 273.25-273.51; x-y 197.74 (drawn 197.49) | 2.2-2.7 | |
| P2_9_P1_0: B10 -> NW (to y 69.5) | 4 | x-y 134.22-134.62 (drawn 134.50) | 2.0-2.5 | |
| SPIFI_MOSI: D7 -> SE -> S x 296.7 -> VU050 | 10 | -0.34 .. +0.15 | 2.0-2.8 | bend (296.7, 193.7): photo ~193.4, fine |
| SPIFI_CS: E7 -> SE (to the bend) | 10 + 2 fits | -0.30 .. -0.55 | 2.2-2.7 | see "ok" 1 |
| J3_14: E8 -> VU036 | 6 | -0.03 .. -0.49 | neck min 3.0 | thin right |
| VBUS: E3 -> VU065 | 13 | -0.07 .. -0.42 | neck min 3.56 | thin right (neck rule; flare 4-7) |
| USB0_VSSA: D3 -> SW -> S x 265.2 -> SW | 4 + 5, 15, 3 | -0.29 .. +0.35 | 2.1-2.7 | SW diagonal x+y 584.0-584.3 (drawn 584.5); bend (265.2, 319.3) right; lower diagonal x+y 637.85-637.99 (drawn 637.9) |
| USB0_VSSA: horizontal y 320.8 | 8 | -0.11 .. +0.12 | 2.0-2.3 | its diagonal: W1 |
| USB0_VDDA3V3: D2 -> D1 -> S x 280.76 | 6 + 3 | -0.16 .. +0.26 | 2.2-2.6 | |
| USB0_DM: E2 -> SW -> S x 296.6 -> SE -> S x 301.3 | 4 + 8 + 1 + 2 | -0.19 .. +0.31 | 7.2-8.2 (mean ~7.7 -> 8.2 design) | wide right (low end of the class); bends right |
| USB0_DP: E1 -> S x 315.5 | 4 | x 315.44-315.63 | 7.6-7.9 | wide right |
| XTAL2: C1 -> SW | 2 + 3 | 0.18-0.36 (x+y 615.48-615.74, drawn 615.99) | 2.3-2.5 | |
| XTAL1: B1 -> SW | 2 + 3 | 0.26-0.37 (x+y 583.98-584.13, drawn 584.50) | 2.0-2.5 | |
| thin dogbones B8, B7, B6, C7, C4 (SIO3, SIO2, RESET_N, MISO, TMS_SWDIO) | 6 each | -0.35 .. +0.26 | neck min 3.70 / 3.78 / 3.51 / 3.50 / 3.25 | thin right |
| thin dogbones A10, A8, A7, A6 (J3_16, J3_20, SCK, DBGEN) | 3 each | x-y within 0.1-0.7 of drawn (<= 0.5 perp.) | neck min 3.54 / 3.52 / 3.69 / 4.03 | thin right |
| wide dogbones C10, C9, C8, C6, D4, C2, B2, B3, A3, A5, A4, A2, A1 | 3-6 each | -0.30 .. +0.38 (A4 see "ok" 3; A1 0.35-0.47) | neck min 8.2-9.0 | wide right |
| GND bar D5 -> D4 | 6 | -0.07 .. -0.26 | 8.2-8.9 | wide (upper end) |
| VDD bar E5 -> E4, branch east y 266.1 | 4 + 3 | -0.08 .. -0.34; -0.19 .. -0.25 | 8.55-8.7; 8.33-8.46 | branch ends on the bar's axis |

- Angles: every longer run is exact 0 / 45 / 90 degrees as on the photo. The off-45 segments in the box are the
  single-segment dogbones from a ball centre to a via centre (the vias do not sit exactly on the ball
  diagonals, 42-47 degrees); the photo necks follow those lines.
- Ends: every track ends in the land / via the photo shows it entering; the two wide USB tracks end inside E2 /
  E1 on their axis (axis 4.74 / 3.25 mil from the ball centre), as the rules ask.
- Balls with no F.Cu trace on the photo and none drawn: A9, B9, E9, E10, D6, E6, B5, C5, B4, C3.
