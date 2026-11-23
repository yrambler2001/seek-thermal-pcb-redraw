# Step 5 review: F.Cu tracks, north and west of the BGA -- review 1 (rfn)

Reviewer (independent): photos + drawing only, with `view.py` (overlay on), `items.py`, `measure.py` and
`trackcheck.py`, all on the shared build. Not opened: the decision files under `A/decisions/tracks/`, the
drafters' reports, the netlist readings in `A/netlist/`. Crops: `work\A\views\rfn\`.

Area: box W = x 0-180, y 0-725 (X1, C20 / C21, the decoupling caps C6 / C8 / C26 / C27, L8, R24, C1, the
BGA's west via column) and box N = x 180-645, y 0-75 (the top edge, the BGA's north via row). Traces that cross
a box border were checked on the part inside plus their ends.

Conventions: an offset is "photo centre minus drawn centreline", perpendicular to the track, in mil, with the
direction named. "raw" = the photo reading; design width = raw + 0.5 on F.Cu. Centrelines come from
`measure.py A cut F.Cu X Y --angle <across> --len 8..12` (batched at points spaced along each drawn segment),
widths from the same cuts and from `measure.py A width F.Cu ... --len 10`.

## Result in short

| check | result |
|---|---|
| drawn F.Cu tracks checked | 33 (25 in box W, 8 in box N), ~470 cuts |
| missing traces (plain trace on the photo, not drawn) | **0** (four GND via-to-pad links are left to the pour on purpose, see D1) |
| extra tracks (drawn, no copper under it) | **0** |
| width class | **all right**: thin tracks raw 1.8-3.0; wide necks / links raw 7.5 or more at their narrowest; own widths (BUCK_SW 6.9, VIN 6.4) within 0.2 of the measured mean |
| centreline | all runs within 0.5 except the borderline places in "ok, noted" (max 0.6, none above noise along a whole run) |
| corners / angles | every bend matches the photo (both neighbouring segments on the photo within 0.3); off-45 segments only on centre-to-centre necks / links (O5) |
| trackcheck box W | 17 joined, 3 open (F02, F03, F05: all pour pieces, list below), **0 EXTRA JOIN, 0 loose** |
| trackcheck box N | 7 joined, 0 open, **0 EXTRA JOIN, 0 loose** |
| DRC items in these boxes | none listed |
| **wrong** | **0** |
| **doubtful** | **1** (D1: GND via-to-pad links in the pour, drawn as track or left to the zone) |
| **ok, noted** | **7** (O1-O7) |

## Wrong

None.

## Doubtful

### D1. GND via-to-pad links of the four decoupling caps (box W, x ~53-55)

- **Places:** VU012 - C8.1 (54.2, 86.6), VU020 - C6.1 (54.2, 124.2), VU031 - C26.1 (54.2, 160.7), VU048 - C27.1
  (54.2, 200.0).
- **Photo:** each GND via is joined to its cap pad across the ~2.3-mil gap (via ring east edge ~53.0, pad west
  edge ~55.3) by a link that reads 13.3 / 14.3 / 13.4 / 13.5 raw at x = 54.2 (`cut ... --angle 90 --len 10`),
  exactly the kind of "very short link" the VDD side has (C8.2 - VU013 etc., drawn as `w 8.5` tracks TFN012-015)
  and the GND link VL001 - C20.1 (drawn, TFN016). Unlike those, these four vias also sit in the GND pour: each has
  a neck to the pour on its west side (raw 5.6 / 6.6 / 5.9 / 6.1 at x = 33).
- **Drawing:** nothing drawn (trackcheck: F02 pieces "no copper drawn: C8.1, C6.1, C26.1, C27.1, VU012, VU020,
  VU031, VU048").
- **Decision for the orchestrator:** either draw the four links as `w 8.5` short-link tracks (via centre to pad
  centre, y = 86.6 / 124.2 / 160.7 / 200.0 measured), or make sure the zone step's GND outline covers them
  (otherwise the pads stay unconnected, since a pad is joined only through this link; C8.1 also has a spoke
  to the pour on its north side). Both are consistent with the photo.

## Ok, noted

### O1. P2_9_P1_0 long top run y = 31.4 (TFW006/4, x 214.8-490.2): photo trace tilts ~0.25 degrees

- 46 cuts: photo centre 31.8-32.0 at x 218-254 (0.4-0.6 south), 31.4 +-0.15 at x 290-370, 30.8-30.95 at x
  451-487 (0.45-0.6 north). The parallel GND pour band above it tilts the same way (centre 19.54 / 19.12 /
  18.72 / 18.42 at x 220 / 300 / 380 / 470), and so do the clean BGA balls (E10 y 83.44, J10 y 83.04; A9 y
  115.36, K9 y 114.56, `circle`). So this is residual photo rotation near the top edge, not a slanted trace; the
  diagonals at both ends (TFW006/3, /5) are on the photo (offsets <= 0.31). The drawn horizontal is the best
  straight fit. **No change.**

### O2. GND neck U2.A4 -> VU057 (TFW013, part x 177-180)

- Fine cuts across the neck (`--angle 135 --len 7`): x - y = -85.98 (x 182), -85.44 (181), -85.28 (180), -85.28
  (179, narrowest, 8.76 raw), -85.11 (178), -84.67 (177, flare at the via). Drawn x - y = -85.97. So 0.0-0.4 at
  x 180-182 and 0.5-0.6 north-east at x 178-179 (0.9 at 177 in the flare). At the noise limit and only over ~3
  mil of neck; the end lies inside VU057's land (2.0 from its centre). **No change.** (The neck from U2.A5,
  TFW012, is on the photo at its narrowest: x + y = 427.04-427.05, drawn 427.02.)

### O3. BUCK_SW last piece into L8.2 (TFN022/4, x 47-55, y 666.65)

- Photo centre 666.05-666.33 at x 49-53.5 (0.35-0.55 north; a flare rises on its north side into the pad). The
  measured axis passes ~0.45 from the pad centre's y, so aiming the last segment at L8.2's centre follows the
  end rule. Rest of TFN022 on the photo: vertical x = 25 (13 cuts, <= 0.2 except 0.45-0.7 within 4 mil of the
  bend), both diagonals x + y = 632.3 / x - y = -619.6 to within 0.2. **No change.**

### O4. Own widths: BUCK_SW (TFN022, w 6.9) and VIN (TFN020, w 6.4)

- BUCK_SW raw: vertical 6.15-6.71 (13 cuts, mean 6.44), diagonal 5.81-6.31 (9 cuts, mean 6.06), `width --len
  10`: 6.68 / 6.58 vertical, 5.98 / 5.87 diagonal. Overall mean ~6.25 raw = 6.75 design (drawn 6.9).
- VIN raw: vertical 5.98-6.40 (mean 6.14), diagonal in box W 5.5-6.6 (mean 6.0); `width --len 10` 5.77 / 6.08 /
  6.12 / 5.95. Mean ~6.05 raw = 6.55 design (drawn 6.4).
- Both within 0.2 of the drawn value: below noise. Both read ~0.4-0.6 narrower on their 45-degree parts than on
  their vertical parts (same on both traces, so probably the measurement, not the copper). **No change.**
- VIN centreline: vertical x = 171.9 photo 171.5-172.0 (<= 0.38); diagonal (TFN020/1) in box W x + y = 815.3-
  815.5 vs drawn 816.1 (0.3-0.5 north-west); outside the box it runs into the L1.2 corner flare (offsets up to
  1.4 there, where the copper widens to 13-24). Fine.

### O5. Off-45 segments (all centre-to-centre, where the photo shows a flare-only link or neck)

- TFN021 VIN, VL068 -> C1.2 (171.9, 680.5) -> (153.3, 688.2), 22.4 degrees: the via ring and the pad corner
  merge (link 11.8-13.4 raw); there is no trace direction to follow. Cuts along it <= 0.56. Fine.
- TFW003 GND, U2.A2 -> VU078, 43.8 degrees; TFE026 VDD, U2.F10 -> VU011, 45.9 degrees: both necks measured on
  the drawn line within 0.45 (TFE026 narrowest 8.55 raw at (351.4, 75.2): wide). Fine.

### O6. Micro-segments at the via ends of the west dogbones

- TFN007/1 (0.012 mil), TFN008/1 (0.016), TFN006/1 (0.11), TFN005/1 (0.4), TFN009/1 (0.5): tiny stubs inside the
  via lands, between the exact-45 neck and the via centre. Harmless; the 45-degree neck could simply end at the
  via centre where the axis passes within 0.02 mil of it (TFN007, TFN008). Cosmetic only.

### O7. Track ends that do not name the via centre (inside the land, F.Cu)

- TFN010 VDD ends at (229.846, 63.854), 3.9 from VU003's centre (the neck's measured axis x - y = 165.74-166.29,
  drawn 165.99, so it does not aim at the via centre); TFW012 / TFW013 end 1.4 / 2.0 from VU057's centre. On F.Cu
  an end inside the land is enough. Fine.

## Checked and found right

Offsets are perpendicular, max over the clean cuts (cuts that land in a pad, via ring or flare excluded);
widths raw.

| track | net | what | cuts | max offset | raw width | class |
|---|---|---|---|---|---|---|
| TFN001 | XTAL2 | C21.1 -> X1.3, x 83.615 | 9 | 0.2 (photo 83.49-83.81) | 2.3-3.0 | thin, right |
| TFN002 /1-/9 | XTAL2 | X1.3 -> 45 -> y 320 -> 45 -> x 47.3 -> 45 -> y 401.9 -> 45 -> y 407.7 | 44 | 0.34 | 1.8-3.0 | thin, right |
| TFN003 | XTAL1 | X1.1 -> C20.2, x 122.935 | 9 | 0.2 | 2.3-2.6 | thin, right |
| TFN004 /1-/5 | XTAL1 | C20.2 -> y 382.7 -> 45 -> y 396.2 -> 45 | 12 | 0.23 | 2.0-2.6 | thin, right |
| TFN005 | J3_16 | VU010 -> U2.A10 neck | 9 | 0.6 (2 spots), else 0.3 | neck min 3.8 | thin, right |
| TFN006 | J3_20 | VU023 -> U2.A8 | 9 | 0.2 | min 3.6 | thin, right |
| TFN007 | SPIFI_SCK | VU033 -> U2.A7 | 9 | 0.3 | min 4.3 | thin, right |
| TFN008 | DBGEN | VU042 -> U2.A6 | 9 | 0.3 | min 3.6 | thin, right |
| TFN009 | GND | VL002 -> U2.A1 | 9 | 0.35 (x + y 552.5 vs 553.0) | min 8.6 | wide, right |
| TFN012 | VDD | C8.2 - VU013 link, y 86.3 | 13 | 0.2 | link 11.1-12.7 | wide (short link), right |
| TFN013 | VDD | C6.2 - VU021, y 123.4 | 10 | 0.2 (0.46 in the pad) | 11.3-12.7 | wide, right |
| TFN014 | VDD | C26.2 - VU032, y 160.2 | 10 | 0.17 | 11.6-12.3 | wide, right |
| TFN015 | VDD | C27.2 - VU049, y 199.4 | 10 | 0.28 | 11.1-12.9 | wide, right |
| TFN016 | GND | VL001 - C20.1, y 382.9 | 10 | 0.17 (0.6-0.8 inside the pad flare) | 11.3-12.5 | wide, right |
| TFN017 | GND | VU054 - C21.2, y 249.9 | 10 | 0.21 | 11.3-12.9 | wide, right |
| TFN018 | GND | R24.2 - VL046, x 153 | 8 | 0.27 | 7.7-8.4 | wide, right |
| TFN019 | GND | VL046 - C1.1, x 153 | 8 | 0.34 (0.69 at the via flare) | 7.5-8.6 | wide, right |
| TFN020 | VIN | L1.2 -> 45 -> x 171.9 -> VL068 | 27 | O4 | 5.5-6.6 | own 6.4, right |
| TFN021 | VIN | VL068 - C1.2 | 7 | 0.56 | 11.8-13.4 | wide, right (O5) |
| TFN022 | BUCK_SW | VL041 -> 45 -> x 25 -> 45 -> L8.2 | 45 | O3 | 5.8-6.7 | own 6.9, right |
| TFN023 | VDD | VL035 - L8.1, x 57.3 | 6 | 0.46 | 8.6-9.8 | wide, right |
| TFN024 | BUCK_FB | R24.1 -> y 563.9 -> 45 -> x 127.9 -> VL038 | 16 | 0.41 | 1.8-2.7 | thin, right |
| TFW003 (x < 180) | GND | U2.A2 -> VU078 | 9 | 0.45 | min 8.9 | wide, right |
| TFW012 (x < 180) | GND | U2.A5 -> VU057 | 9 | 0.02 at the narrowest | min 8.6 | wide, right |
| TFW013 (x < 180) | GND | U2.A4 -> VU057 | 15 | O2 | min 8.8 | wide, right |
| TFN010 | VDD | U2.C10 -> VU003 | 11 | 0.18 (one 0.66 on a bump) | 8.2-8.4 | wide, right |
| TFN011 | P2_5 | VU004 -> 45 -> x 273.4 | 4 | 0.16 | 2.3-3.5 | thin, right |
| TFN025 | DBGEN | VU002 -> x 563.1 | 6 | 0.25 | 2.5-2.9 | thin, right |
| TFW006 /1-/6 (y < 75) | P2_9_P1_0 | U2.B10 -> 45 -> x 204 -> 45 -> y 31.4 -> 45 -> x 507 | 67 | 0.3, long run O1 | 2.2-3.0 | thin, right |
| TFW018 /2-/3 | J3_8 | x 295.5 -> 45 -> VU005 | 16 | 0.46 (bend in the via flare) | 2.3-2.9 | thin, right |
| TFW019 /6-/9 | J3_6 | x 327.9 -> 45 -> y 44.8 -> 45 -> VU008 | 31 | 0.31 | 2.1-2.9 | thin, right |
| TFE017 /2-/3 | P1_17 | x 413.8 -> 45 -> VU007 | 5 | 0.2 | 2.3-3.3 | thin, right |
| TFE026 | VDD | U2.F10 -> VU011 | 11 | 0.45 | min 8.55 | wide, right |

- Ends: every track ends in the pad / via the photo shows it entering (checked on zoomed crops at every end in
  the boxes); the ends just outside (TFN002 at (189.7, 407.7), TFN004 at (191, 382.9), TFN011, TFN025, TFW018,
  TFW019, TFE017, TFW006 at (507, 351.8)) continue in further drawn segments of the same track. VIN TFN020 leaves
  L1.2 at its south-west corner as the photo shows.
- Isolated vias on F.Cu (no copper joins them, nothing drawn, right): VU075 (VDD), VL036 (BUCK_MODE), VL048,
  VL049 (GND), VL058 (VIN_LDO), VU006 (GND), VU002 and VU009 in anti-pads of the north-east pour.

## Undrawn pours / areas / islands (for the zones step)

1. **GND pour, north-west and west (reading F02).** x ~5-200, y ~15-300, with a west strip (x ~17-30) down to
   y ~335 and a piece x ~17-40, y ~300-335. Joins: VU001 (solid on its north and east), VU068 (west side),
   VU012 / VU020 / VU031 / VU048 (necks on their west sides, raw 5.6-6.6 at x 33), through them C8.1 / C6.1 /
   C26.1 / C27.1 (see D1; C8.1 also by a spoke on its north side), C21.2 (its north side joins the pour at x ~113-
   125, y ~235-240, and a west spoke at y ~247-254 runs to a 3.7-mil pour finger x ~100-104 that hangs from the
   pour at y ~222 and dead-ends at y ~264), and so VU054 (drawn link TFN017). The area between the VDD cap islands
   and the BGA via column (x ~130-165, y ~25-240) belongs to it.
2. **GND pour band along the top edge.** y ~15.5-23 (7.0-7.5 raw, centre 19.5 at x 220 -> 18.4 at x 470), from
   the north-west pour (widening at x ~190-200) to the north-east pour (x ~490). Joins no pad or via itself.
3. **North-east GND pour** x ~480-645, y ~15 to below 75: in box N it joins no pad / via; VU002 (DBGEN) and
   VU009 (TMS_SWDIO) sit in its anti-pads.
4. **GND pour piece west of the BGA (reading F05 open: [U2.A3, U2.B3, VU071] + [U2.A2, VU078]).** x ~140-183, y
   ~260-372: joins U2.A3 (west side, at x ~180-183, y ~298-310) and VU078 (west side).
5. **GND strip network east of H1 (reading F03: C13.1, H1.1, L7.1, VL013 not drawn).** x ~163-185, y ~440-626,
   widths 5-18: H1's ring joins it at x ~165-172, y ~478-485; R24.2 joins it on its east side (copper continuous
   x 158-176.5 at y 600-604); a 5-mil finger x ~171.7-176.7 dead-ends at y ~626, next to the VIN trace. VL013 is
   joined on its east side (beyond x 180), not to the strip below it (gap y 438-449 at x 179.7).
6. **GND area on VL028.** x ~20-55, y ~540-592, VL028 on its north tip; clear of VL035 (VDD) and VL041
   (BUCK_SW) by dark gaps.
7. **Isolated copper island** x ~24-39, y ~356-396, a rectangle with no pad or via (dead copper on the photo).

## Outside this review's scope (seen in passing)

- **VL009 (31.2, 410.45) has no land on F.Cu:** only the plated barrel shows (`circle`: rings d 5.3 / 8.6 centred
  (32.07, 409.5)), with laminate all around. Every other via in the box shows its 16-mil land.
