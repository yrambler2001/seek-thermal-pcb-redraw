# Step 5 review: F.Cu tracks, BGA east half (U2 F-K) -- review 1 (rfe)

Area: box x 328-480, y 75-375 (mil), U2 ball columns F..K. Tracks that cross the border are checked inside the
box plus their ends.

Reviewer (independent): photos and drawing only, with `view.py` (overlay on), `items.py`, `measure.py` and
`trackcheck.py` on the shared build. Not opened: the decision files under `A/decisions/tracks/`, the drafters'
reports, the netlist readings in `A/netlist/`. My crops: `work\A\views\rfe\`.

Conventions: an offset is "photo centre minus drawn centreline", in mil, perpendicular to the run. Widths are
raw photo readings (`measure.py cut` / `width --len 10`); design width = raw + 0.5 on F.Cu. For diagonals the
centre is given as x+y or x-y (as printed by `cut`).

## Result in short

| check | result |
|---|---|
| drawn F.Cu segments in the box | 53 (TFE001..TFE029, plus border-crossing TFS008/015/017/020, TFW005/007/016/017/019) |
| cuts | 288 batched perpendicular cuts at points every ~2.5 mil along every drawn segment (outside lands) + ~70 single cuts / fits |
| missing traces (plain trace on the photo, not drawn) | **0** |
| extra tracks (drawn, no copper under it) | **0** (every cut found copper under the drawn axis) |
| width class | **all right** (long thin runs raw 2.0-2.8; wide necks / VDD run raw 8.1-9.4; thin necks narrowest raw 3.1-4.5) |
| centreline | median offset <= 0.3 on all straight runs; 4 runs forced through a ball centre are 0.52-0.56 off (below) |
| trackcheck `--box 328 75 480 375` | 35 joined, 1 open (F15: K6, pour), **0 EXTRA JOIN, 0 loose** |
| DRC items in the box | none listed |
| **wrong** | **4, all borderline** (0.52-0.56 mil, just above the 0.5 limit; same cause) |
| **doubtful** | **0** |
| **ok, noted** | 5 |
| undrawn pours / areas | 1 (GND area VU045 - K6 - east pour) |

## Wrong (borderline: 0.52-0.56 mil, all the same cause)

In each case the run is drawn exactly through a U2 ball centre (named end, exact 0/45 degrees), but the photo's
copper axis passes ~0.5 mil to one side of that centre along the whole run, not only in the last bit inside the
land. The balls themselves are where they are drawn (`measure.py A rect F.Cu X Y --hint 13.7,13.7`: J7
(438.39, 177.99), K7 (469.64, 177.84), J4 (437.93, 272.12), G2 (374.80, 335.45), F2 (343.57, 334.87); free balls
G6, H7, J10, K9, H5, H4, G4, F7, F9 by `circle`: all within 0.3 of the drawing). The neighbouring free runs
(verticals, horizontals) read 0.0-0.1 off, so this is not a photo / registration bias. The offsets are at the
noise limit; if the orchestrator reads the "Ends" rule as letting the whole run aim at the named ball centre,
these four are acceptable as drawn. The suggested change keeps exact 45 degrees and the named ball: the corner
moves onto the measured axes, the run follows the axis to the point nearest the ball centre, and a sub-mil last
bit inside the land goes to the centre.

### W1. J3_19 diagonal TFE003/3, corner (422.7, 256.7) -> U2.J4 (438.236, 272.244)

- **Photo:** `measure.py A cut F.Cu X Y --angle -45 --len 4` at 1-mil steps from (424.5, 258.5) to (430.5, 264.5):
  x-y = 166.80 / 166.66 / 166.69 / 166.69 / 166.67 / 166.84 / 166.89, mean 166.75; widths 2.07-2.53 raw.
  The vertical TFE003/2 (x 422.7) reads x 422.78 (median of 26 cuts, offsets -0.28..+0.26).
- **Drawing:** x-y = 166.0 (through the J4 centre): the axis is **0.53 mil** off (photo to the NE); the corner
  is 0.7 mil too far south along the vertical (photo corner ~ (422.7, 256.0)). Seen on
  `tfe003_mark.png` (drawn outline's SW edge in laminate, NE edge inside copper).
- **Suggested:** path [..., (422.7, 193.3), (422.7, 255.95), (438.62, 271.87), U2.J4] (diagonal on x-y = 166.75;
  last bit 0.5 mil inside J4). Or accept as drawn.

### W2. P0_0 diagonal TFS017/1, U2.G2 (375.244, 335.236) -> corner (359.4, 351.08)

- **Photo:** cuts `--angle 45 --len 4` at 1-mil steps from (368.5, 341.98) to (361.5, 348.98): x+y = 709.93 /
  709.78 / 709.80 / 709.72 / 709.63 / 709.52 / 709.85 / 709.79, mean 709.75; widths 1.97-2.69 raw. The vertical
  TFS017/2 (x 359.4) reads 359.35 (median of 21 cuts).
- **Drawing:** x+y = 710.48: axis **0.52 mil** off (photo to the NW); corner 0.7 mil too far south (photo corner
  ~ (359.4, 350.35)).
- **Suggested:** path [U2.G2, (374.88, 334.87), (359.4, 350.35), (359.4, 402.1)] (diagonal on x+y = 709.75; the
  first bit 0.5 mil inside G2). Or accept.

### W3. USB0_VSSA diagonal TFS015/3, corner (329.31, 320.8) -> U2.F2 (343.748, 335.236)

- **Photo:** cuts `--angle -45 --len 4` at 1-mil steps from (330.5, 321.99) to (336.5, 327.99): x-y = 9.10 / 9.12
  / 9.33 / 9.25 / 9.58 / 9.29 / 9.24, mean 9.27; widths 2.18-2.63 raw. The horizontal TFS015/2 (y 320.8) reads
  320.80 (median of 13 cuts).
- **Drawing:** x-y = 8.51: axis **0.54 mil** off (photo to the NE); corner 0.76 mil too far west (photo corner
  ~ (330.07, 320.8)).
- **Suggested:** path [..., (330.07, 320.8), (344.13, 334.86), U2.F2] (diagonal on x-y = 9.27; last bit 0.5 mil
  inside F2). Or accept.

### W4. J3_19 horizontal TFE002/1, U2.J7 -> U2.K7 (y 177.756)

- **Photo:** cuts `--angle 90 --len 5` at x = 448, 450, 452, 454, 456, 458, 460: centre y = 177.21 / 177.27 /
  177.27 / 177.25 / 177.13 / 177.03 / 177.27, mean 177.20; widths 2.25-2.78 raw (446 and 462 are in the flares).
  `tfe002_mark.png` shows the band 176.0-178.4.
- **Drawing:** y 177.756 (the J7-K7 centre line): **0.56 mil** off (photo to the north). Both balls read at
  y ~177.8-178.0, so the trace really runs off their centre line.
- **Suggested:** this run is ball to ball, so a fix needs the run at y 177.2 with both ends inside the lands, e.g.
  [U2.J7, (438.79, 177.2), (469.18, 177.2), U2.K7] (0.8-mil 45-degree last bits inside the lands; TFE003/1 and TFE002/2 keep
  starting at the ball centres). Probably simplest to accept as drawn; listed because it is over the limit.

## Ok, noted

1. **Ball-to-ball diagonals just under the limit.** GND TFE006/1 U2.F6 -> U2.G5: 8 cuts `--angle -45 --len 4`
   from (352, 217.5) to (366, 231.5): x-y mean 135.04 vs drawn 134.50 -> **0.38 mil** (NE). J3_21 TFE001/1 U2.H8
   -> U2.J9: 8 cuts `--angle 45` from (416, 137) to (430, 123): x+y mean 552.45 vs 553.0 -> **0.39 mil** (NW).
   Below noise: ok. (Like W1-W4, these read to the north side (N, NE or NW) of the ball-centre lines: the traces
   between these balls run ~0.4-0.56 north of the ball centres on the real board.)
2. **J3_19 short link TFE002/2, U2.K7 -> VU040 (489.6, 174.3), -9.87 degrees.** The whole link is flare (K7 land
   edge to VU040 ring ~5 mil). Narrowest reading: `width F.Cu 478.5 176.3 --len 10` = 4.95, at 479.5 = 4.95, at
   480.5 = 5.91 (raw). 4.95 <= ~5 -> thin, and the other short links / necks in the area are thin: `w 3` right
   (at the class boundary). The narrow point's centre (479.57, 176.61) is 0.57 south of the centre-to-centre line;
   both ends are named centres of a flare link, so fine.
3. **P0_1 TFE007/1 starts at (374.8, 366.7) inside U2.G1, not at its centre.** The vertical axis reads x 374.79
   (median of 10 cuts) and passes 0.44 from the drawn G1 centre (375.244; photo `rect` centre 374.95, 366.77).
   By the wording of the "Ends" rule (axis within ~1 mil) G1 could be named; electrically identical (the end is
   inside the land, trackcheck joined). Harmless either way.
4. **Corners rounded to 0.1 mil leave three segments 0.03-0.04 degrees off 45** (`draw.py` lists > 0.02):
   P1_17 TFE017/1 U2.H10 -> (413.8, 76.2) is -45.032 (exact: (413.8, 76.21)); TDO_SWO TFE020/1 U2.H3 ->
   (421.9, 288.6) is -44.962 (exact on y 288.6: (421.88, 288.6)); J3_10 TFE005/5 (486.6, 255.4) -> U2.K4 is
   135.041 (exact: (486.6, 255.38), corner just outside the box). Cosmetic only.
5. **Dogbone necks (ball centre -> via centre)** are 0.2-2.1 degrees off 45 because the vias are where they were
   measured; both ends named, as the rules want. Mid-neck cuts: offsets -0.40..+0.36 on all 26 necks (two
   flare-side cuts read -0.56 / -0.58: TFE028/1 at (349.7, 246.5), TFE010/1 at (475.6, 309.5); their mid-neck cuts
   read -0.20 / +0.03).

## Checked and found right

Per run: number of cuts, offset median (range), raw width median (range). All cuts `measure.py A cut F.Cu`
perpendicular to the run, `--len` = w/2 + 4.5, ends and flare cuts included in the range.

- **Long thin runs (w 3):**
  - J3_19 TFE003/2 vertical x 422.7, y 193.3-256.7: 26 cuts, +0.08 (-0.28..+0.26; -1.06 / -0.47 only at the
    two corner points), w 2.47 (2.03-2.99).
  - J3_19 TFE003/1 diagonal U2.J7 -> (422.7, 193.3): 6 cuts, +0.17 (+0.08..+0.30), w 2.32. Corner from the
    measured axes ~ (422.78, 192.97): 0.33 from the drawn corner, ok.
  - TDO_SWO TFE020/2 horizontal y 288.6 -> VU067: 22 cuts, -0.04 (-0.24..+0.39), w 2.21 (2.02-2.68).
    TFE020/1 diagonal U2.H3 -> corner: 5 cuts, -0.26 (-0.28..-0.26), w 2.41. Corner from axes ~ (421.55, 288.56):
    0.35 off, ok.
  - J3_10 TFE005/2 horizontal y 224.6 from VU053: 6 cuts, -0.05 (-0.18..+0.46); TFE005/3 diagonal to (486.6,
    233.3): 5 cuts, +0.21 (-0.13..+0.45), w 2.76; TFE005/5 diagonal (486.6, 255.4) -> U2.K4: 6 cuts, +0.19
    (+0.05..+0.22), w 2.54. Corner (477.9, 224.6) vs axes ~ (477.55, 224.55): ok.
  - TCK_SWCLK TFS020/1 U2.H2 -> (423.4, 351.9): 6 cuts, -0.31 (-0.53..+0.34), w 2.26; TFS020/2 vertical x 423.4:
    8 cuts, 0.00 (-0.63..+0.25), w 2.31; TFS020/3 diagonal: 15 cuts, -0.03 (-0.59..+0.11), w 2.45.
  - P0_0 TFS017/2 vertical x 359.4: 21 cuts, -0.05 (-0.45..+0.25), w 2.34.
  - P0_1 TFE007/1 vertical x 374.8: 10 cuts, -0.01 (-0.45..+0.08), w 2.39.
  - USB0_ID TFS008/1 vertical x 343.75 from U2.F1: 14 cuts, +0.07 (-0.30..+0.16), w 2.66.
  - USB0_VSSA TFS015/2 horizontal y 320.8 (in box x 328-329.3 plus the run west of it): 13 cuts, 0.00, w 2.25.
  - P1_17 TFE017/2 vertical x 413.8 -> TFE017/3 to VU007: cuts at y 70 / 72 / 74 read x 413.76 / 413.89 /
    413.67, w 2.2-2.5; TFE017/1 from U2.H10: x+y 489.52-489.56 vs 490.01 (0.32 off), ok. The photo shows the
    same diagonal - vertical - diagonal shape.
  - P2_9_P1_0 TFW007/4 + 007/3 (U2.H1 -> (415.5, 375.49) -> (415.5, 378.9)): the short vertical jog is on the
    photo (cuts at y 376.5 / 377.2 / 378.0: x 415.60 / 415.56 / 415.67); diagonal 2 cuts -0.06 / +0.27.
  - Border runs: SPIFI_CS TFW016/2 x 328.1: 9 cuts, +0.08 (-0.23..+0.44); J3_6 TFW019/6 x 327.9: x 328.05 /
    327.98 / 327.88 at y 78 / 82 / 86.
- **Wide (w 8.5):** VDD TFW005/1 y 266.1 into U2.F4 (in-box part x 328-336): 5 clean cuts, -0.15 (-0.24..-0.04),
  raw 8.11-8.40 -> design 8.6-8.9, wide right. It ends at (343.75, 266.1), the axis point nearest the F4 centre
  (axis 6.1 from it, inside the land): right by the "Ends" rule.
  Wide necks (narrowest raw / mid offset): GND TFE027/1 F8-VU026 8.48 / +0.10; VDD TFE026/1 F10-VU011 8.65 /
  -0.20; GND TFE023/1 G8-VU027 8.68 / -0.03; GND TFE014/1 J3-VU073 8.45 / -0.19; VDD TFE009/1 K5-VU060 8.37 /
  +0.06; GND TFE004/1 J6-VU045 8.34 / -0.09. All wide by the neck rule.
- **Thin necks (w 3)**, narrowest raw / mid offset: TFE029/1 F3-VU072 3.74 / -0.32; TFE028/1 F5-VU058 3.62 /
  -0.20; TFE025/1 G3-VU066 3.14 / +0.36; TFE024/1 G7-VU037 4.12 / +0.07; TFE022/1 G9-VU015 4.44 / -0.05;
  TFE021/1 G10-VU014 3.63 / +0.15; TFE019/1 H6-VU052 3.76 / -0.05; TFE018/1 H9-VU016 3.55 / -0.05; TFE016/1
  J1-VL003 3.94 / 0.00; TFE015/1 J2-VU082 3.59 / -0.17; TFE013/1 J8-VU028 4.24 / +0.11; TFE012/1 K1-VL004 3.93 /
  -0.25; TFE011/1 K2-VU083 3.78 / -0.04; TFE010/1 K3-VU074 3.77 / +0.03; TFE008/1 K8-VU038 3.82 / +0.14;
  TFE006/2 G5-VU059 3.69 / -0.21; TFE005/1 J5-VU053 4.14 / -0.10; TFE001/3 VU017-K10 3.55 / -0.11; TFE001/2
  J9-VU017 4.14 / -0.24; VBUS TFW017/1 E3-VU065 (in box only its VU065 end) 4.47 / -0.10. All <= 4.6 raw: thin
  (the extra neck width is teardrop).
- **Ends and joins:** every drawn end lies on the pad / via the photo shows the copper entering (checked on the
  crops at zoom 9-14); every in-box run ends at a named ball / via centre, a corner, or (TFW005, TFE007) inside
  the land on its axis. trackcheck: 35 groups joined, 0 EXTRA JOIN, 0 loose; the only open group is F15 (GND:
  U2.J6 + VU045 drawn, U2.K6 joins through the undrawn area below).
- **Balls with no copper on F.Cu** (no net, plain lands on the photo): F9, F7, G6, G4, H7, H5, H4, J10, K9.
  GND via VU081 (390.9, 350.5): ring only, no F.Cu copper joined (plain ring on the photo).
- **Completeness:** box scanned in 8 tiles of 84 x 84 mil at zoom 9 (`--overlay auto`) plus border strips at
  zoom 6 and zoom 10-14 close-ups; also 8 horizontal profile cuts across the whole box width (y 125, 160, 195,
  230, 260, 290, 320, 350): every copper plateau they crossed is a drawn trace, a ball, a via ring or the area
  below. No undrawn plain trace, no drawn track without copper.

## Undrawn pours / areas (for the zones step)

1. **GND area east of U2 column K, around (454-500, 183-275).** VU045 (454.2, 193.3) is joined to U2.K6
   (469.7, 209.3) by a broad copper area (cut at 45 degrees through (462, 200): > 19.7 wide), and K6 by a wide
   strap to the east (cut x = 476: copper y 204.5-213.6) into a pour at x ~478-498 (cut y = 200: copper
   484.0-498.4) that runs south outside the box, east of the J3_10 trace x 486.6, to y ~275. Touches in the box:
   VU045, U2.K6 (and U2.J6 through the drawn wide neck TFE004/1). Not touching VU053 / the J3_10 trace (dark gap
   above y 224.6 at x 476: copper ends at 213.6).

No other pour, island or odd-shaped piece in the box.
