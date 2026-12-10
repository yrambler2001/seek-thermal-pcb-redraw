# Step 5 review: B.Cu tracks, north band (U5, top edge, under the BGA) -- review 1 (rbn)

Reviewer (independent): photos + drawing only, with `view.py` (overlay on), `items.py`, `measure.py` and
`trackcheck.py`, all on the shared build. Not opened: the decision files under `A/decisions/tracks/`, the
drafters' reports, the netlist readings in `A/netlist/`. Crops: `work\A\views\rbn\`.

Area: box x 0-645, y 0-250 (mil). Traces that cross the box border (TMS_SWDIO and RESET_N to the south-west,
SPIFI_CS and +2V8 at U5.1 / U5.8, P2_2 to VU058) were checked on the part inside plus their ends.

Conventions: an offset is "photo centre minus drawn centreline", perpendicular to the track, in mil.
"raw" = the photo reading; design width = raw - 0.4 on B.Cu, design gap = raw gap + 0.4. Centrelines come from
`measure.py A cut B.Cu X Y --angle <across> --len 10` (batched at points every ~10 mil along each drawn segment,
each with this layer's registration at the point, plus extra cuts at bends, ends and via exits), widths from the
same cuts and from `measure.py A width B.Cu ... --len 10`; gaps from `cut ... --dark` and `width ... --dark`.

## Result in short

| check | result |
|---|---|
| drawn B.Cu tracks checked | 13 tracks, 62 segments (TBN001-008, TBM001, TBM017, TBM018, TBM026, TBM028), ~260 batched cuts + ~80 targeted cuts |
| missing traces (plain trace on the photo, not drawn) | **0** (two necks left undrawn are doubtful, D1 / D2) |
| extra tracks (drawn, no copper under it) | **0** |
| width class | **all right**: every thin track reads 2.2-3.9 raw along its runs (local 4.1-4.8 only in flares at lands / vias); the two wide links read 8.5 / 9.4 raw at their narrowest (design 8.1 / 9.0) |
| centreline | every run within 0.5 of the photo except isolated readings at bends / flares and two long runs with a slight photo tilt (O6); mean offset per track 0.08-0.20 |
| corners / angles | every bend matches the photo (both neighbouring segments within 0.3); off-45 segments only on the two centre-to-centre wide links (O7) |
| ends | all ends in the pad / via the photo shows; SCK ends inside U5.6 at the axis point nearest the centre (axis 10.4 from the centre, end 1.5 inside the land edge) |
| trackcheck box | 13 joined, 2 open (g01 GND pour group, g16 R8.2 / C3.1 + VU008 neck), 4 not drawn yet (g21, g26, g28, g30, two members each; members not printed, probably the undrawn land-via necks / U5.4-VU026 piece listed at the end), **0 EXTRA JOIN, 0 loose** |
| DRC items in the box | 5 clearance items checked: all match the photo (O1-O5); the two land-corner ones come from the drawn square land corners |
| **wrong** | **0** |
| **doubtful** | **2** (D1, D2) |
| **ok, noted** | **8** (O1-O8) |

## Wrong

None.

## Doubtful

### D1. C25.1 - VU011 (VDD) neck, not drawn (x 346-358, y 52-60)

- **Photo:** C25.1's land and VU011 (land bottom 51.7, ring top 58.8) are joined by a solid neck that leaves the
  land's bottom-left part and runs diagonally down-right into the via ring: west edge straight (from ~(346, 52) to
  ~(355, 62)), east edge concave. Narrowest reading 9.3-9.6 raw (`width B.Cu --at 352,54 --at 353,55.5
  --at 354,57 --at 355,58.5 --len 10`: 9.61 / 9.27 / 9.57 / 9.46), horizontal width ~8 raw at y 55.
- **Drawing:** nothing drawn; the drawn land and ring are 7 mil apart, so C25.1 and VU011 are not joined
  (probably one of the "not drawn yet" groups).
- **Why doubtful:** it is an odd-shaped neck like VU003 / VU007 / VU008 (zones), but also a short solid
  land-to-via link like VU001 - C24.1 (TBM028) and U5.8 - VU055 (TBM026), which are drawn as `w 8.5` tracks.
- **Suggestion:** either draw it as a `w 8.5` link from C25.1 to VU011 (narrowest 9.3 raw = 8.9 design, wide
  class), on the neck's axis (~(351, 55) at mid-length; the centres are 9 apart in x so it needs a 45-degree part),
  or list it for the zones step with VU003 / VU007 / VU008. Either is consistent with the photo; choose the
  same way as for the other land-to-via necks.

### D2. VU045 (GND) neck from the U5-centre GND pour, not drawn (x 437-446, y 193)

- **Photo:** the GND pour finger under U5 (x ~340-437, y ~182-200) narrows at x ~437 to a short neck into
  VU045's ring: `cut B.Cu --at 434..446,194 --angle 90 --len 10`: 13.1 / 9.7 / 7.5 / 7.0 / 6.9 / 7.4 / 8.1 raw at
  x = 434 / 436 / 438 / 440 / 442 / 444 / 446, centre y 192.9-193.1 (VU045 centre 193.3). About 7 mil long.
- **Drawing:** nothing drawn; DRC lists VU045 as dangling.
- **Why doubtful:** it reads like a constant-width piece (6.9-7.4 raw = 6.5-7.0 design) between a pour and a
  via, so it could be "a trace leaving a pour" (drawn from VU045 to ~3 mil inside the pour edge), but it is very
  short and flares at both ends, so it can as well be the pour's own neck.
- **Suggestion:** leave it to the zones step with the pour (simplest), or draw a short track VU045 -> (434, 193.0)
  with width wide (raw ~7, "very short link" rule) or own width 6.7. Orchestrator's choice.

## Ok, noted

### O1. DRC: SPIFI_SIO3 track vs U5.3's land (SPIFI_SIO2), drawn gap 2.76

- Track TBN006/5 (diagonal x-y = 166.2): photo centre x-y 166.25 at (304.8, 138.6)
  (`cut B.Cu 303.26 140.08 --angle 135 --len 8`), width 2.99 raw: on the centreline.
- Photo gap: 5.21 raw along the 135-degree line through the drawn land corner (`cut ... --dark`), narrowest
  4.60 raw = **5.0 design** at (301.5, 140.5) (`width B.Cu 301.5 140.5 --dark --len 8`, cut 141 deg). The photo's
  land corner is rounded (radius ~3); the drawn land has a square corner (301.76, 141.58), which makes the 2.76.
- No track change. The violation comes from the square land corner.

### O2. DRC: SPIFI_SCK track vs U5.4's land (GND), drawn gap 4.48

- Track TBN005/6 (y = 85.6): photo centre 85.60-85.77 along x 235-312 (offsets +0.17 .. -0.15).
- Photo gap below the track (`cut B.Cu X 89.3 --angle 90 --len 6 --dark`): 4.47 / 4.85 / 4.18 / 3.84 / 4.42 raw
  at x = 275 / 280 / 285 / 290 / 295 (4.2-5.3 design); the narrowest spot is a ragged bump of the land's top
  edge (reaches up to ~91.0 at x ~285-292, the drawn edge is 91.58). Wider (5.6-7.9) away from the land.
- Drawn 4.48 is the photo's gap within noise: original design, no change.

### O3. DRC: VU041 (P2_2) and VU029 (U0_RXD) vs U5.6's land (not tracks)

- VU041: narrowest photo gap 6.89 raw = **7.3 design** (`width B.Cu 518.23 161.3 --dark --len 10`), 7.32 raw
  along the via-to-corner line. Drawn 4.76 only because of the square land corner.
- VU029: narrowest photo gap 4.72 raw = **5.1 design** (`width B.Cu 518.82 139.6 --dark --len 10`, cut 131.5
  deg), 5.71 raw along the via-to-corner line. Drawn 4.92: the same within noise, original design.
- Nothing to change on B.Cu tracks.

### O4. DRC: top-edge track J3_8 vs C25.1's land (VDD), drawn gap 4.73

- Track TBN001/3 (y = 26.5): photo centre 26.63-26.72 at x 340-361 (+0.13 .. +0.22).
- Photo gaps track to land below (`cut B.Cu X 30.3 --angle 90 --len 5 --dark`): C25.1 4.72 / 4.60 / 4.24 / 3.83
  / 4.45 raw at x 343-358 (4.2-5.1 design); C25.2 3.8-4.6; R8.1 3.4-4.4; C3.1 2.9-4.5 raw. Original design.

### O5. DRC: via VU003 (VDD) vs track TMS_SWDIO (TBM018/7), drawn gap 4.75

- Photo gap ring-to-track: 4.38 / 4.51 / 4.70 raw at x = 232 / 232.6 / 234, narrowest 4.29 raw = **4.7 design**
  (`width B.Cu 232.6 71.6 --dark --len 6`). TMS centre 75.69 at x 232.6 (drawn 75.6). Original design.

### O6. Slight photo tilt along the two long east-west runs near the top

- TMS_SWDIO TBM018/9 (y = 82.0, x 341-552): photo centre 82.28-82.35 at x 345-386, 81.97-82.08 at x 396-447,
  81.37-81.84 at x 450-545 (dense cuts every 5 mil, `--len 4`), i.e. ~0.8 mil over 200 mil (~0.23 deg),
  north to the east.
- J3_8 TBN001/3 (y = 26.5): +0.13 .. +0.24 at x 340-391, -0.23 .. +0.14 at x 401-463, -0.15 .. -0.53 at x 473-514.
- Both are drawn horizontal at the mean; a horizontal line fits every reading within 0.5 except two single ones
  (-0.63 at (505, 82), -0.53 at (514, 26.5)). The F.Cu reviewer saw the same tilt on the top run there. No change.

### O7. Off-45 segments on the two wide centre-to-centre links

- TBM028 (VU001 -> C24.1, GND, -0.2 deg): photo link centre 43.20-43.37 at x 179-184 (drawn 43.0-42.93, ~+0.3);
  narrowest 8.47 raw at x 180 (8.1 design: wide, just inside the class). The link sits in the GND pour (C24.1 has
  thermal-like spokes up / right / down, VU001 too); drawn as a track as the brief says.
- TBM026 (U5.8 -> VU055, +2V8, -1.6 deg, mostly at the box border): photo link centre 249.66-250.25 at x 519-528,
  drawn line 249.6-249.9 there (within 0.3); narrowest 9.39 raw at x 525.5 (9.0 design: wide). A horizontal run at
  y ~249.9 plus a stub to VU055 would avoid the off-45 segment, but the present line is inside the photo's link
  everywhere: no change needed.

### O8. Short pieces aimed at land centres (within the end rule)

- J3_8 leaving R9.2 (TBN001/1, x 313.6-320): photo centre 42.37-42.54 (drawn 42.8, -0.3 .. -0.4) over a 6-mil
  piece that aims at R9.2's centre.
- SPIFI_SIO3 TBN006/1 (VU024 -> (217.8, 115.5)): -0.35 / -0.40 over the free run, -0.57 at the bend; the via-end
  rule keeps the 45-degree line through VU024's centre (axis ~0.4 from it). No change.

## Checked and found right

| track | net | segments | cuts (free run) | max / mean offset | raw width (free run) |
|---|---|---|---|---|---|
| TBN001 | J3_8 (R9.2 -> top edge -> C3.2) | 4 | 25 (23) | 0.53 / 0.19 (O6, O8) | 2.8-3.6 |
| TBN002 | J3_6 (R8.2 -> C3.1) | 2 | 4 + 7 extra | 0.2 / 0.2 | 2.8-3.3 |
| TBN003 | SPIFI_MISO (VU035 -> U5.2) | 4 | 8 + 2 | 0.32 / 0.16 | 2.7-3.3 |
| TBN004 | SPIFI_SIO2 (VU034 -> U5.3) | 4 | 9 + 12 | 0.30 / 0.09 | 2.8-3.8 |
| TBN005 | SPIFI_SCK (VU033 -> U5.6) | 11 | 48 + 7 | 0.34 / 0.11 | 2.8-3.8 |
| TBN006 | SPIFI_SIO3 (VU024 -> U5.7) | 10 | 38 + 2 | 0.64 at a bend / 0.12 | 3.0-3.9 |
| TBN007 | SPIFI_MOSI (VU022 -> U5.5) | 2 | 4 + 6 | 0.25 / 0.12 | 3.1-3.9 |
| TBN008 | P2_2 (VU041 -> VU058, inside part) | 8 | 30 + 2 | 0.33 / 0.11 | 2.6-3.4 |
| TBM001 | RESET_N (VU043 -> south, inside part) | 3 | 9 + 2 | 0.19 / 0.08 | 2.8-3.2 |
| TBM017 | SPIFI_CS (U5.1 -> VU051) | 2 | 6 | 0.29 / 0.15 | 3.0-3.5 |
| TBM018 | TMS_SWDIO (VU009 -> south-west, inside part) | 10 | 71 + 19 | 0.53 / 0.16 (O6) | 2.2-4.1 |
| TBM026 | +2V8 (U5.8 -> VU055) | 1 | 4 + 12 | O7 | narrowest 9.39 |
| TBM028 | GND (VU001 -> C24.1) | 1 | 2 + 6 | O7 | narrowest 8.47 |

- Bends checked with cuts on both neighbouring segments near the corner, plus 20x crops at the SIO2 jog
  (TBN004/3: photo jog between x ~249.5 and 253.5, drawn 249.7-253.13), the MOSI exit from VU022 (vertical
  486.7-487.0 measured, diagonal x+y 601.1-601.3 vs 600.94), the SCK entry into U5.6 (diagonal x+y 635.9-636.2
  vs 636.3), the J3_8 entry into C3.2 and the R8.2 - C3.1 link (centre 41.92-42.04 vs 41.79).
- Lone vias with no B.Cu trace (photo shows a bare ring, anti-pad or ring in a pour opening): VU002, VU010, VU014,
  VU015, VU016, VU017, VU018, VU023, VU025, VU028, VU029, VU036, VU037, VU038, VU040, VU042, VU044, VU046, VU050,
  VU052, VU053, the VDD column VU013 / VU021 / VU032 / VU049 (anti-pads in the GND pour) and the right column
  VU019 / VU030 / VU039 / VU047.
- Scanned the whole box in 10 tiles of 132 x 128 at zoom 6 and the via field under the BGA (x 150-480, y 85-250)
  in 6 tiles at zoom 8.5, plus 12-22x crops at every doubtful spot: no other plain trace.

## Undrawn pours, areas, islands and necks (for the zones step)

1. **West GND pour** (x ~5-147, y ~20-250 and on south; plus a strip along the top edge y ~15-28 from x ~20 to
   a point at ~(335, 18), a vertical strip at x ~210-216 down to y ~75, and a finger at x ~283-290 from the top
   strip down to y ~67 between R9.1 and R9.2). Joins: VU012, VU020, VU031, VU048 (4-spoke thermals), VU001 and
   C24.1 (spokes; their link is drawn, TBM028), VU054 at the south border. Anti-pads (not joined): VU013, VU021,
   VU032, VU049 (VDD), VU010 (J3_16). Its south-east part (x ~130-185, y ~205-245) belongs to it too.
2. **U5.4 GND piece** (x ~226-330, y ~92-125): surrounds U5.4's land and runs down-right into VU026's ring
   (merged). Not seen joined to any other pour on B.Cu. VU025 (GND) next to it is NOT joined (dark ring).
3. **U5-centre GND pour** (x ~335-470, y ~100-205, west edge along SCK x ~355): joins VU027 (thermal spokes) and
   VU045 (through the neck of D2). Anti-pads: VU037 (U0_RXD), VU028, VU038 at its edges.
4. **East GND pour** (from the top edge x ~520-640, y ~14-35, down the east side x ~600-640 to y ~110, then
   x ~530-625, y ~85-250 and on south): joins VU056 (direct neck from the north, x ~606-620, y ~232-242).
   Anti-pads: VU002 (DBGEN), VU009 (TMS_SWDIO, trace from the west only), VU018, VU029, VU041, VU046.
5. **Land-to-via necks along the top row** (land bottom to via ring, broad, odd-shaped): VU003 - C24.2 (VDD,
   drawn gap 0.4), VU004 - R9.1 (P2_5, drawn touching), VU005 - R9.2 (J3_8, drawn overlapping), VU006 - C25.2
   (GND, drawn overlapping; this pair is an island not joined to a pour), VU007 - R8.1 (P1_17, drawn gap 0.2;
   neck 11.5-16.9 raw at y 51.6-53), VU008 - R8.2 (J3_6, drawn gap 1.2; neck 9.7-14.6 raw), and VU011 - C25.1
   (VDD, D1).
6. **VU045 neck** from pour 3 (D2).

## Files

Crops in `work\A\views\rbn\` (t_*.png tiles, bga_*.png, and c1 / c2 / c3, gndlink, v2v8, c25n, r8c3, mosi,
sck_u56, sio2jog, r92, vu010, vu037, vu056, u54_none, top_left_auto, top_mid_auto, mid_*, left_*, right_*).
