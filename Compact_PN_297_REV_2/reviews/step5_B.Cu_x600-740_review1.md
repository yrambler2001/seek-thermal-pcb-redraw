# Board B, step 5, B.Cu review: box x 600-740, y 0-473 (reviewer rbc, review 1)

Area: U2's columns 9-6 (and the column-10 dogbones just west of the box, for information), the dogbones to the VCW
vias, H6-VCW026-J6-K6, K7-VCW028, F5-VCW023, C26 / C24, and the long runs entering U2 from the west between its rows.
Frozen review build `rv5b`; photos and drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`).
Design = raw + 0.2 (B.Cu); gaps design = raw - 0.2. "Offset" = measured photo centreline minus drawn centreline,
perpendicular to the track, in mil. Cuts: `measure.py B cut B.Cu X Y --angle <across> --len 6..10`, 1-4 mil apart
along each run; narrowest neck readings also with `measure.py B width B.Cu X Y --len 8..9` (free direction).

## Result

- **wrong: 0**
- **doubtful: 0**
- **ok: everything drawn in the box** (31 track segments of 25 traces / links), details below.
- `trackcheck.py B B.Cu --work rv5b --box 600 0 740 473`: 20 groups joined, 1 open (the bottom GND pour, zones step),
  **0 EXTRA JOIN, 0 loose**.
- Completeness: no plain trace on the photo is undrawn, no drawn track lies off copper (tiles 150 x 100 at zoom 6 with
  overlay over the whole box, zoom 9-12 crops at H6-K6, C26 / C24, the top pour, the K-row strip).
- Clearance: the orchestrator's DRC lists nothing in this box; the brief's tight spot at (622.2, 224.6) measured below.

## Checked and found right

### Long runs between U2's rows (the brief's drift question)

| track | in the box | offset (cuts) | width raw (design) | verdict |
|---|---|---|---|---|
| USB0_RREF TBB009/5, y 224.58 (R22.2 -> F3) | x 600-740 | 36 cuts, 4 mil apart: -0.16 .. +0.21; 20-mil window means -0.05 / -0.02 / +0.02 / +0.04 / -0.01 / +0.03 | 3.84-4.36 (4.04-4.56) | ok, thin |
| CAM_DATA0 TBB013/4, y 369.65 (VW026 -> K2) | x 600-740 | 35 cuts: -0.23 .. +0.27; window means x 600-660 -0.13, 660-700 -0.08, 700-740 +0.11 | 3.84-4.42 (4.04-4.62) | ok, thin |

Whole runs (for the drift question): USB0_RREF x 565-792: -0.30 .. +0.29 (mean -0.16 west of x 600, ~0 in the box,
+0.11 at x 743-792); CAM_DATA0 x 579-803: -0.30 .. +0.29 (mean -0.21 west of x 600, +0.12 at x 743-803). The slow drift
is ~0.3 end to end; **every cut stays within 0.5 of the drawn y**: drawing at the mean is right.
Their ends (outside the box, for information): F3 diagonal TBB009/6 offsets -0.20 .. -0.40, width 3.95-4.31 raw, no
neck-down step; K2 diagonal TBB013/5 offsets -0.12 .. +0.12, width 4.23-4.66 raw, no step.

**Gaps at (622.2, 224.6)** (`cut --dark --angle 90 --len 20`): to F9 5.41 raw (5.21 design), to G9 4.73 raw (4.53
design); the trace there 4.09 raw, centre y 224.55 (drawn 224.58). Drawn gaps: 5.60 to F9, 6.19 to G9. The difference
is G9's land, not the trace: on the photo G9 reads d 16.09 with its centre at (622.09, 240.00), 0.6 above the drawn
ball (`circle`, rms 3.5 px, irregular edge), so its top edge sits ~1.6 higher than drawn. The other balls along this run
scatter the same way (raw gaps F8 5.56 / G8 4.99, F7 4.46 / G7 5.32, F6 4.61 / G6 5.13 at x 653.7 / 685.2 / 716.7):
the photo's ball edges vary by ~+-1 around U2's grid lands. The trace is on its centreline: nothing to change in step 5
(the tight spots are for step 8).

### Escape traces from U2's balls (neck-down rule, near and far)

| trace | near the ball, raw | farther, raw | path | verdict |
|---|---|---|---|---|
| A8 -> VCW005 CAM_PCLK (TBB020) | diagonal 3.88-4.05 (mean 3.97) | horizontal 3.94-4.43 (mean 4.17) | horizontal y 67.18: 19 cuts x 616-637, measured 67.07-67.26 (mean 67.18). Diagonal: 11 cuts across + 11 horizontal / vertical cuts: x+y 704.70-704.78 mid-run against drawn 705.34, i.e. the photo's diagonal runs **0.44 up-left** of the drawn one, which aims at A8's centre (Ends rule: within 1 mil of the centre, shift < 0.5); the photo's bend therefore sits at ~(637.5, 67.2), drawn (638.16, 67.18). West end (606.3, 67.18) inside VCW005's ring, 1.82 stub to its centre | ok, thin all along (no 3.2-3.7 step); the 0.44 is just under the 0.5 limit |
| SHUTTER_A -> D8 (TBB006/2-3) | diagonal 3.97-4.38 | horizontal 4.03-4.57 | horizontal y 130.1, 25 cuts x 600-637: -0.05 .. +0.22; diagonal x-y measured 507.32-507.38 vs drawn 507.55 (0.15 across); photo bend (637.46, 130.12) vs drawn (637.65, 130.10) | ok, thin all along |
| SHUTTER_B -> D9 (TBB003/11-13) | diagonal 3.95-4.31 | horizontal 4.04-4.55 | horizontal y 161.48 (x 582-605): -0.09 .. +0.13; diagonal x+y measured 767.23-767.62 (mean 767.43) vs drawn 767.54; photo bend (605.9, 161.5) vs drawn (606.06, 161.48); the diagonal passes 0.56 from D9's centre and joins it by a 0.56 stub | ok, thin all along |
| VCW026 -> K6 GND (TBC015/1-2) | diagonal 4.11-4.57 | vertical 3.88-4.22 | vertical x 700.8: 20 cuts y 300-317, measured x 700.60-700.95 (mean 700.7); diagonal x-y measured 381.65-381.85 vs drawn 381.57 (0.1 across); photo bend ~(700.7, 319.0) vs drawn (700.8, 319.23); ends at K6's centre and VCW026's centre | ok, thin all along (no step) |

### Dogbones and short links (narrowest neck reading -> class)

Cuts across each neck at 0.7-mil steps between the land and the ring (6-8 per neck), plus `width` (free direction) at
the narrowest spot for H6, E7, C6, F5, J6. All are one segment ball / land centre -> via centre; the off-45 angles
come from the via positions (allowed).

| link | net | narrowest raw (design) | drawn | axis offset in the neck |
|---|---|---|---|---|
| A7-VCW006 TBC001 | SPIFI_SCK | 5.63 (5.83) | thin | +0.14 .. +0.24 |
| A6-VCW007 TBC002 | DBGEN | 5.92 (6.12) | thin | +0.20 .. +0.30 |
| B8-VCW010 TBB017 | SPIFI_SIO3 | 5.55 (5.75) | thin | -0.07 .. +0.01 |
| B7-VCW011 TBC003 | SPIFI_SIO2 | 5.82 (6.02) | thin | +0.11 .. +0.24 |
| B6-VCW012 TBC004 | RESET_N | 5.84 (6.04) | thin | +0.13 .. +0.24 |
| C8-VCW009 TBB018 | GND | 9.21 (9.41) | wide | -0.47 (at the ball's flare) .. +0.25 |
| C7-VCW014 TBC005 | SPIFI_MISO | 6.34 (6.54) | thin | +0.04 .. +0.26 |
| C6-VCW015 TBC006 | VDD | 6.51 (6.71) | thin (right: below 7.2, not one of the wide VDD links) | -0.38 .. +0.29 |
| D7-VCW019 TBC008 | SPIFI_MOSI | 5.89 (6.09) | thin | -0.05 .. +0.04 |
| D6-VCW016 TBC007 | I2C0_SCL | 5.79 (5.99) | thin | -0.15 .. -0.31 |
| E7-VCW018 TBC009 | SPIFI_CS | 6.54 (6.74) | thin | -0.09 .. +0.16 |
| E6-VCW020 TBC010 | I2C0_SDA | 5.73 (5.93) | thin | -0.15 .. -0.36 |
| G8-VCW024 TBB019 | GND | 9.26 (9.46) | wide | -0.01 .. +0.42 |
| H6-VCW026 TBC013 | GND | 6.28 (6.48) | thin | +0.12 .. +0.55 (the neck's axis ~0.45 up-left of the ball-via line; all flare, named ends: ok) |
| VCW026-J6 TBC014 | GND | 10.37 (10.57) | wide (right; not in the survey's list of wide dogbones, but the photo reads wide all along: 10.4-11.5 raw; the drawn edges stay 1.5 inside the photo's notch at (704.5, 300.5)) | +0.3 .. +0.6 (flare) |
| K7-VCW028 TBC011 | BUCK_MODE | 5.87 (6.07) | thin | -0.23 .. +0.13 |
| VCW023-F5 TBC012 | CAM_CTRL | 5.96 (6.16) | thin | -0.15 .. +0.13 |
| C26.2-VCW030 TBC016 | VDD | 10.00 (10.20), at x 663-664 (land and ring ~1.5 apart, all flare) | wide | centre y 395.3-395.4 |
| VCW031-C24.1 TBC017 | GND | 11.10 (11.30), at x 713.5 | wide | centre y 395.3-395.7 |

Column 10 (just west of the box, for information): A10-VCW001 6.31 raw, B10-VCW004 6.19, C10-VCW008 (VDD) 6.03: all
thin, as drawn.

### Ends and joins

Every track ends in the pad / via the photo shows it entering (ball / land / via centres, or inside the ring with a
short stub: VCW005 1.82, D9 0.56). No dead ends, no pour exits in the box. VCW002, VCW003, VCW022, VCW032, VCW033
carry no B.Cu trace on the photo and have none drawn.

## Undrawn copper (for the zones step)

1. **Top-edge GND pour, west piece**: x ~617-683, y ~23.8-36.8 (cut at x 650), two pointed lobes down to y ~47-48 at
   x ~643 and ~668 between the A-row balls; joined to **VCW002** (611.8, 31.7) by a neck at x ~617-625; touches no ball
   in the box. **VCW003** (VDD, 694.9, 31.0) sits in the clearance gap east of it.
2. **Top-edge GND pour, east piece**: from x ~726 eastward, y ~23.8-40.3 (cut at x 735), a lobe at x ~735-750 running
   down towards **A5** (GND, outside the box).
3. **K-row GND strip**: x ~570-~690, y ~339-359.8 (cuts at x 605 / 638 / 670: 20.6-21.1 wide), straight bottom edge,
   pointed teeth up between K10 / K9 / K8 (no-net balls, in its clearance), stepped east end at x ~685-692 by
   **VCW028**'s clearance; joined to **VCW027** (GND, 561.9, 350.3, outside the box) by a neck at x ~568-575; touches
   nothing in the box.
4. **Bottom GND pour**, y ~376-440 across the box: joins **C26.1** (relief: broad west join at y ~388-400, east spoke
   y ~392-398, south spoke x ~610-617; clearance above it), **VCW031** (solid at its south side, x ~700-712, y ~402-410),
   and **VCW029** (outside the box, by a neck at x ~588-595); **C24.1** joins it only through the drawn VCW031 link.
   Pockets: C26.2 + VCW030 (VDD), VCW032 (SPIFI_CS), VCW033 (SPIFI_MISO). Pour spikes: x ~634-640 (y ~374-395, between
   the C26 lands), a finger at (683-690, 402-410), a spike at x ~742-746 (y ~380-405, east of C24.1). This is the open
   group in trackcheck ([C19.2, VCE035] + [C24.1, VCW031] + C26.1 + VCE032 + VCW029).

## Suggested changes

None.
