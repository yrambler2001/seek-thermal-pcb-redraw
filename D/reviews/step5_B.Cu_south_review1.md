# Board D, step 5: B.Cu tracks, south area -- independent review (reviewer rcs, 2026-11-24)

Shared build only (`items.py`, `view.py`, `measure.py`, `trackcheck.py`; no `--work`, no `draw.py`). I did not open the
track decision files, the drafters' reports or the netlist readings. Box: x 198-645, y 575-935 (mil). B.Cu offset 0, so
raw = design for widths and gaps. "off" = photo centreline minus drawn centreline, measured across the track. Noise
0.5 mil.

**Tracks in the box (drawing):** TBS001-TBS027 (all of them); the parts of TBM013 (J3_21), TBM014 (J3_19), TBM019
(J3_15), TBM020 (J3_9) with y > 575; the last few mil of TBM015-TBM018 (inside the J3.22 / J3.18 / J3.8 / J3.6 lands);
the parts of TBW026-TBW030, TBW033, TBW034 with x > 198. 42 tracks, 132 segments touch the box.

**Method.** The box in 95-mil tiles at zoom 8 with the overlay (18 tiles), every link / neck / bend / jog at zoom 14-30
with and without the overlay. **373 automatic cuts** across 98 segments, every ~6 mil along each, at points taken from
the drawing (single `cut`-style profiles, +-10 mil, perpendicular to the drawn segment; points within 3 mil of a land or
ring left out). Plus **~200 targeted cuts** (links and necks at 1-mil spacing, all exits from lands, the jog, the hook,
corners, every clearance spot with `cut --dark` / `width --dark`), `rect` on J3.1 / J3.22 / J3.24, and **ray scans on 11
via rings** (ring-edge radius every 7.5 deg over +-45 deg around each close track, and all round for reference).
Free cuts: median |off| 0.09, p90 0.26; 3 above 0.5 (the DP corner of finding W1 and two spots of the A4 VBUS feed at
0.52 / 0.53, see "Path").

## Summary

- **wrong: 2** (both small, shape only, no connection or class change): W1 the USB_DP_CONN 90-degree corner at (304.1,
  762.3) is a 45-degree chamfer on the photo; W2 the DP hook into VL076 (place (f)) is a 45-degree segment on the photo.
- **doubtful: 0.**
- **ok: all eight judged places (a)-(h)** (12 links / spots, numbers below) and every other track: no missing trace, no
  extra track, every class fits.
- trackcheck (`--box 198 575 645 935`): 30 groups joined, 3 open (g01 / g02 / g03: the GND pours, zones step), **0 EXTRA
  JOIN**, 2 loose (TBW033, TBW034: GND pieces into the undrawn pour Z2; the photo supports both).
- Clearance: on every DRC spot at a via ring the photo gap is larger than drawn (4.7-5.4 against 4.2-4.5) because the
  photo **rings are cut back flat towards the close track** (7.0-7.35 from the centre instead of 7.91); the tracks sit on
  their photo axes. Track-to-track gaps match the drawing (4.0-4.9 against 4.3-4.7). See "Notes for the orchestrator".

## Findings

### Wrong

**W1. USB_DP_CONN corner at (304.09, 762.30), TBS014/1 -> TBS014/2 (DP from VL076 to P1.A6).** Drawn: a sharp 90-degree
corner (left along y 762.30, then down x 304.09). Photo: a straight 45-degree chamfer. Cuts at 45 deg across it
(`measure.py D cut B.Cu --at 302.59,763.8 --at 303.09,763.3 --at 303.59,762.8 --at 304.59,761.8 --at 305.09,761.3
--at 305.59,760.8 --angle 45 --len 5`): centres x+y 1069.45 - 1070.02 over a 4.2-mil stretch (x-y -461.2 .. -455.2),
width 4.2-4.5; the drawn corner has x+y 1066.39, so the photo centreline passes **2.3 mil inside** the drawn corner;
along the corner's diagonal the photo's outer edge is at the drawn centre point (304.18, 762.39) while the drawn round
corner reaches 1.75 further. The two legs are right (top run y 762.13-762.56 at x 309-324; vertical x 304.09 off
-0.45..+0.07). **Change:** replace the corner point by `[307.40, 762.30], [304.09, 765.61]` (chamfer centreline x+y
1069.70, legs 3.3 mil). No new clearance: the chamfer moves away from every other-net item.

**W2. USB_DP_CONN hook into VL076, TBS013/14-16 (place (f)).** Drawn: left along y 774.40 to (338.0, 774.4), up x 338.0
to 765.2, 45-degree stub to VL076 (335.1, 762.3). Photo: the horizontal run is right (y 774.17-774.48 at x 340-343), but
the trace then turns **up-left at 45 degrees** and meets the ring at its bottom, nearly below the centre. Cuts at 135
deg across it (`--at 339.3,773.7 --at 338.6,773.0 --at 337.9,772.3 --angle 135 --len 4`): x-y -434.77 / -434.85 /
-434.69, width 4.0-4.2; horizontal cuts at y 771.5 / 771.0: centre 337.12 / 337.0 against the drawn x 338.0 (0.9-1.0 off;
at y 772.5-773.9 the drawn path is 0.25-0.5 off). The photo's corner centre (338.81, 773.59) is 1.1 mil inside the drawn
corner. The 45-degree line passes 5.4 mil from the via centre (far off, more than 1/3 of the radius), so by the "Ends"
rule the run ends where it meets the ring and a short stub joins the centre. **Change:** `..., [343.40, 774.40],
[339.60, 774.40], [335.10, 769.90], VL076` (45-degree run on x-y = -434.8 to the ring's bottom edge, then a vertical
stub of 7.6 inside the ring). Gaps unchanged (the DM run at y 782.57 stays 4.67 away from the horizontal part).

### The judged places (a)-(h)

**(a) VL064-J3.13 (TBS006) and VL065-J3.5 (TBS008), drawn mid: ok.** The photo ring runs straight into the land with no
neck at all. Horizontal cuts at the junction (`cut --angle 0 --len 9`, y 681-685): VL064 9.07-9.62, VL065 8.81-9.05;
the land a few mil lower: J3.13 8.61-8.85 (y 687-690), J3.5 7.89 (a stain on its left edge) and the neighbouring lands
J3.3 8.47-8.96, J3.11 8.47-8.59. Centres 311.2-311.7 (drawn 311.63) and 374.4-374.8 (drawn 374.74). So the narrowest
reading of the "link" is the land itself; the drawn ring and land already overlap by 0.7 mil. A track of any width up to
the land's (8.55 drawn) gives the same copper; mid stays inside the land and ring everywhere, a wide 9.4 would stand
0.4 out of the drawn land on both sides for 14 mil. Read literally the rule (narrowest >= 8.5 -> wide) would say wide,
but there is no link of its own to measure here: **keep mid** (or use the land's own width 8.55). No change.

**(b) U1.4-U1.3 bridge at (538, 721.75), TBS019 (mid, U-shape with 45-degree legs): ok, a plain band.** Vertical cuts
(`cut --angle 90 --len 7`): x 535 / 537 / 538.9 / 541: centre 721.53 / 721.93 / 721.81 / 721.63, width 7.20 / 6.94 /
7.62 / 7.38 (mid, raw 7.1-7.5); towards the lands it widens like a flare (x 533: 8.96, x 531: 10.5, x 543: 8.37, x 545:
10.18). The drawn outline matches the photo edges within ~0.2: bottom edge 725.45 drawn vs 725.4-725.6 photo (x 535-545),
top edge 718.05 vs 717.93-718.0, and the photo points (528.9, 722.5) / (530.4, 724.0) lie exactly on the drawn legs'
outline (3.70 from their axis). Horizontal cuts y 722.5 / 724 / 725: 528.9-548.0, 530.4-546.4, 533.4-545.4. Not pour /
odd copper: the track reproduces it; no zone needed.

**(c) U1.3 -> VL070 (TBS020, wide), C2.2 -> VL063 (TBS022, wide), VL063 -> U1.1 (TBS023, mid): ok, all three classes
right.** Vertical cuts (`cut --angle 90 --len 10`):
- U1.3 -> VL070 (land edge 558.5, ring 560.7): x 559 / 559.6 / 560.2 / 561: 9.74 / 9.01 / 8.70 / 8.65, centre 709.3 ->
  708.8 (drawn 708.9). Narrowest 8.65 -> wide (>= 8.5; just above the limit, and like its neighbours: VL070 -> C14.1 9.23-
  9.51 at x 576-577, centre 708.55-708.64, VL066 -> C14.2 10.05).
- C2.2 -> VL063 (land edge 496.7, ring 497.5): x 497.5 / 498 / 499: 10.11 / 10.18 / 10.30, centre 673.4 / 673.2 / 672.8
  (drawn 673.0 there) -> wide. The drawn segment is 2.3 deg off horizontal ((486.76, 673.45) -> VL063); harmless (a
  horizontal at y 672.7 from inside C2.2 would do the same), not a finding.
- VL063 -> U1.1 (ring 513.3, land 519.35): x 514-518: 8.52 / 8.38 / 8.12 / 7.93 / 8.24, narrowest 7.93 at x 517 -> mid
  (6.5-8.4); centre 672.3-672.5 (drawn 672.7).

**(d) J3.2 -> VL043, TBS027 (mid, one segment at 23 deg): ok.** `width B.Cu --len 9` along the neck: (409.5, 590.8)
7.21 at 133.75 deg, (410.0, 591.3) 7.33, (410.5, 591.7) 7.87, (411.5, 592.2) 8.22, (412.0, 592.5) 8.59. Narrowest 7.2-7.3
(where the land's lower-right corner meets the ring) -> mid. The drawn axis passes the narrowest section's centres
(409.54, 590.75) / (410.11, 591.18) within 0.0 / 0.15; further towards the ring the photo centres drop 0.5-0.8 below the
axis because the ring lies lower (flare). Upper edge at x 413: drawn 588.2, photo ~588.6.

**(e) Jog in J3.12 -> VL050 at x 258-261, y 603-606 (TBS001/9-11): ok, real and well placed.** Vertical cuts every mil
(`cut --angle 90 --len 6`): x 254 / 256 / 257: 606.37 / 606.28 / 606.03 (drawn 606.35); x 262 / 264: 603.02 / 603.08
(drawn 603.25); between, 605.60 (x 258), 604.99 (259), 604.10 (260), 603.55 (261) against the drawn 45-degree step
605.97 / 604.97 / 603.97 / 603.25. Widths 3.2-3.9 (4.1-4.7 at the step itself).

**(f) VL051 -> VL076 trace's end:** see **W2** (wrong, small).

**(g) U1.5 -> U1.2 neck (TBS026, thin), U1.2 -> VL066 (TBS024, wide), VL066 -> C14.2 (TBS025, wide): ok as tracks; part
of the copper at VL066 is pour-like (zones list Z6).**
- U1.5 -> U1.2 neck: cuts at 45 deg: 5.75 / 3.88 / 3.77 / 7.32 at x-y -136.9 / -134.9 / -132.9 / -130.9; `width` at
  (549, 683): 3.71. Narrowest 3.7-3.9 -> thin. Centre x+y 1231.80-1232.06 (drawn 1231.90).
- U1.2 -> VL066 (land edge 558.5, ring 562.2): the copper between is a **solid area**: vertical cuts x 559 / 560 /
  561.5 / 563 span 668.4-684.3 / 668.8-685.6 / 668.9-688.2 / 668.5-691.1 (16-23 tall, taller than the ring), with a
  **tail 8.5-12 wide hanging below VL066** to y ~691 (horizontal cuts y 684 / 687 / 689: x 558.7-570.7 / 561.1-570.5 /
  561.9-570.4). By the rule a short solid land-to-via link is drawn as a track (wide fits: the joint is far wider than
  8.5); the drawn wide track covers y 669.5-678.9, the rest (below it and the tail) is a small GND area for the zones
  step.
- VL066 -> C14.2 (ring 578.0, land 579.4): x 577 / 578 / 578.8: 10.05 / 11.48 / 13.12, centre 673.9-675.3 -> wide.

**(h) VL057 -> J3.17, TBS012 (mid): ok.** Cuts at 135 deg at (264, 655.3) ... (276, 667.3): width 7.49 / 7.37 / 7.37 /
7.27 / 7.25, x-y -391.24 .. -391.56 (drawn -391.30: off 0.0-0.2); vertical part x 280.12 / 280.02 (drawn 280.152), width
7.35 / 7.62. Mid (raw 7.1-7.5).

### Other links and ends checked (all ok)

- **J3.4 -> VL046 (TBS005, thin, 5 deg off vertical, centre to centre):** neck 4.98-5.12 (`width` 5.12 / 5.10) -> thin
  (<= 5.5); centres 389.38 / 389.53 / 389.20 / 389.14 at y 592.5 / 594 / 595.5 / 596.5 against the drawn 389.11 /
  388.98 / 388.84 / 388.75 (0.27-0.55, all flare).
- **J3.10 -> VL048 (TBS004, thin):** vertical part x 342.87-343.04 at y 593-596 (drawn 343.17), width 3.5-4.2; the
  45-degree part reads x+y 941.2-941.7 against the drawn 942.70 (0.85 up-left) over the last ~5 mil before the ring. The
  photo line passes 0.85 from the via centre, so the drawn segment aims at the centre as the "Ends" rule asks: ok.
- **VL062 -> J3.1 (TBS010, thin):** 3.5-mil link, narrowest 4.84 (5.24 at the ring edge) -> thin; x 405.6-405.9.
- **VL058 -> J3.3 (TBS009), VL060 -> J3.11 (TBS007), VL056 -> J3.7 (TBS011/5; TBS011/1 below VL056 reads x
  355.40-355.42, drawn 355.30), the J3 lower-row stubs TBM013/5, TBM014/9, TBM019/12, TBM020/10:** horizontal cuts at y 677 / 679 / 681: within 0.0-0.47 of the drawn x (the 1.8 at
  J3.7 y 677 is the 45-degree corner), widths 3.3-4.0 (4.3-5.1 at the land flare). TBS009 / TBS007 end on their photo
  axes 0.6 / 1.7 mil from the via centres, inside the rings: fine on B.Cu.
- **Exits from the J3 upper lands:** J3.12 (TBS001/1-2): the diagonal x+y 922.33-922.90 (drawn 922.77); J3.20
  (TBS003/2): x+y 851.73-852.46 (drawn 852.15); J3.16 / J3.10 / J3.4 as above.
- **VL051 (TBS013/1):** x-y -106.34 / -105.97 (drawn -106.20); ends at the axis point nearest the centre (2.55 off).
- **VL075 -> R5.1 (TBW030):** y 753.23-753.43 (drawn 753.60), width 3.4-4.0.
- **VL077 stub (TBS016) and VL076 stub (TBS013/16):** wholly inside the rings / the DM corner; the photo ring of VL077
  merges with the DM corner (323.3, 782.6).
- **Track ends on P1:** A1 / A4 / A5 / A6 / A7 / A9 / A12 feeds end inside their fingers; the DP and DM traces join A6 /
  A7 at the fingers' top corners (the photo shows the same).

## 1. Completeness

**Missing traces: none. Extra tracks: none** (every one of the 373 cuts found copper under the drawn track; every plain
trace seen in the tiles is drawn). Unconnected lands with no trace on the photo either: J3.14, P1.A2 / A3 / A8 / A10 /
A11 / S2; VL044 and VL073 (VBUS) sit in closed gaps with no B.Cu copper.

**Undrawn pours / areas / islands (for the zones step):**

| # | place | what | joins (in this box; spoke widths read by eye) |
|---|---|---|---|
| Z1 | x ~365-640, y 575-878 | the main GND pour (east). Fingers: west tip at (365, 657) between VL056 and VL058; a strip x 377-420 down to y ~878 (joined through a neck ~8-10 wide at (408-418, 738-748) between the USB pair's clearance and VL074's); a strip x 437-490 down to y ~873 above P1.S2 | VL052 (solid), VL071 (solid), C2.1 (spokes N and S ~6 wide at x 485-491, W ~10 wide at y 713-723, between four dark corner blocks; E side solid into the pour at VL071), C14.2 (spokes N at x 584-594, E at y 666-680, S ~4 wide at x 590-594; W side through VL066). Clear of VL044 (VBUS), VL051 / VL055 and the USB pair, C2.2 / VL063 / U1.1 (+2V8), U1.3 / U1.4 / VL070 / C14.1 (VIN_LDO), VL074 + the A12 feed, VL079 + the A9 feed, J3_15 / J3_9 |
| Z2 | x 225-345, y 714-760 | GND pour below J3's lower row, with a finger x 298-306 (6.5-7 wide at y 830-870, rounded end at y ~880) down between the CC and DP feeds | **J3.17** (its land runs on at full width from y 710 to 718 into the pour), the GND traces TBW033 (enters at (226, 720)) and TBW034 (at (227, 732)) to the west. Clear of every other J3 lower land, R5.1, R5.2, VL073 |
| Z3 | x 198-228, y 650-692 | the west region's copper reaching into the box (west drafter's area) | no pad / via of this box (gap to J3.23 and its trace) |
| Z4 | x 222-258, y 770-884 | **floating island** between the A1 and A4 feeds | nothing: gaps >= 6 to R5.1, VL078 (8.7), both feeds, P1.A2 / A3 |
| Z5 | x 333-356, y 792-883 | **floating island** between the DM and A9 feeds | nothing: gaps to the DM run, both feeds, P1.A8 |
| Z6 | x 558-571, y 668-691 | GND area at the U1.2 / VL066 joint: the copper below the drawn wide link and a tail 8.5-12 wide hanging below VL066 to y ~691 | U1.2, VL066 (and C14.2 through the link) |

## 2-3. Path and width (every track in the box)

| track | net / class | cuts | off (min .. max) | width raw (median, range) | verdict |
|---|---|---|---|---|---|
| TBS001 | J3_12 thin | 22 + 12 | -0.44 .. +0.11 | 3.41 (3.12-4.34) | ok |
| TBS002 | J3_16 thin | 5 | -0.09 .. +0.50 | 3.37 (3.19-3.54) | ok |
| TBS003 | J3_20 thin | 12 + 4 | -0.15 .. +0.07 | 3.30 (3.03-3.96) | ok |
| TBS004, TBS005, TBS007, TBS009, TBS010, TBS011 | J3 lower / upper links, thin | 3-8 each | see "Other links" | 3.3-4.2 | ok |
| TBS006, TBS008 | J3_13 / J3_5 mid | 9 + 8 | <= 0.4 | (a) | ok |
| TBS012 | GND mid | 4 + 7 | -0.13 .. +0.19 | 7.37 (6.98-7.74) | ok (h) |
| TBS013 | USB_DP_CONN thin | 44 + 15 | -0.25 .. +0.30 | 3.56 (3.12-4.05) | ok except the hook (W2) |
| TBS014 | USB_DP_CONN thin | 22 + 13 | -0.45 .. +0.11 (corner -0.78) | 3.8-4.0 (3.22-4.80) | ok except the corner (W1) |
| TBS015 | USB_DM_CONN thin | 62 | -0.38 .. +0.36 | 3.73 (3.22-4.37) | ok |
| TBS016 | USB_DM_CONN thin | - | inside ring | - | ok |
| TBS017 | VBUS wide | 14 | -0.01 .. +0.38 | 9.55 (9.20-9.91) | ok |
| TBS018 | USB_GND_CONN wide | 16 | +0.04 .. +0.48 | 9.28 (8.74-9.83) | ok |
| TBS019 | VIN_LDO mid | 1 + 12 | (b) | 6.94-7.62 middle | ok |
| TBS020-TBS025 | links (c) / (g) | ~35 | (c) / (g) | (c) / (g) | ok |
| TBS026 | GND thin | 5 | <= 0.15 | 3.7-3.9 neck | ok |
| TBS027 | GND mid | 25 | (d) | 7.2-8.6 | ok |
| TBM013 | J3_21 thin | 20 + 3 | -0.50 .. +0.07 | 3.58 (3.23-4.87) | ok |
| TBM014 | J3_19 thin | 20 + 3 | -0.26 .. +0.20 | 3.65 (3.24-4.01) | ok |
| TBM019 | J3_15 thin | 32 + 3 | -0.18 .. +0.24 | 3.55 (3.07-4.56) | ok |
| TBM020 | J3_9 thin | 30 + 3 | -0.19 .. +0.18 | 3.65 (3.32-4.66) | ok |
| TBW026 | J3_23 thin | 4 | -0.04 .. 0.00 | 3.53 (3.36-3.95) | ok |
| TBW027 | VBUS wide | 16 | +0.11 .. +0.53 | 9.51 (9.07-10.03) | ok (see below) |
| TBW028 | USB_CC thin | 19 | -0.20 .. +0.38 | 3.65 (3.36-4.14) | ok |
| TBW029 | USB_GND_CONN wide | 16 | -0.17 .. +0.29 | 9.53 (9.10-10.27) | ok |
| TBW030 | USB_GND_CONN thin | 4 | 0.17 .. 0.37 | 3.4-4.0 | ok |
| TBW033, TBW034 | GND thin (loose) | 9 | -0.10 .. +0.25 | 2.97-4.38 | ok |

- The thin class fits everywhere (306 free cuts: median 3.60, p10 3.28, p90 4.01; the higher single readings are
  flares at lands / rings or scratches). Wide feeds 9.07-10.27 (median 9.50), mid 6.94-7.74: no trace clearly wider or
  narrower along its run.
- TBW027/2 (the A4 VBUS feed, x 270.35 = P1.A4's centre): the photo axis reads 269.99 on average (off +0.36 mean, 0.47-
  0.53 at y 845-882): at the noise limit for a 9.5-wide trace on a grainy background; not a finding.
- Bends: all 45-degree bends sit on the photo's (cuts within 3 mil of each corner within 0.5); the only 90-degree
  corners are W1, W2 and the DM corner at VL077 (inside the ring's flare).

## 4. Ends and joins

`trackcheck.py D B.Cu --box 198 575 645 935`: 30 groups joined; open: g01 (J3.17 + VL057 apart from the other GND vias:
through Z2 and the west pour), g02 ([C2.1, VL071] + [C14.2, U1.2, U1.5, VL066] + VL041 + VL052: through Z1), g03 (J3.24 +
VL042 + R22.1 / VL005 / VL012, north): all pours of the zones step. **No EXTRA JOIN.** Loose: TBW033 (GND, from the west
round below J3.23's trace into Z2 at (226.17, 720.5)) and TBW034 (GND, along y 738.2 into Z2 at (227.2, 731.6)): both
traces are on the photo (off <= 0.25, thin) and end 2-5 mil inside Z2's edge (`edges` along both: no edge between the
trace and the pour). Every other track ends in the pad / via the photo shows it entering.

## 5. Lands, rings and balls beside tracks (every other-net object with a drawn gap < 5.5)

Vias: single profiles (a small batch of `cut`-style measurements) from the via centre towards the track's nearest axis point (perpendicular to the track) and ray
scans every 7.5 deg (radii in mil from the drawn centre; drawn ring 7.91). Lands: profile through the land's nearest
drawn point towards the track.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VL043 | GND | 0 deg (E) | TBM019/4 J3_15 | 7.32 / 7.91 | 4.98 | 4.37 | cut back along -15..+55 deg: 7.03-7.38, 7.6-8.2 beyond |
| VL043 | GND | 45 deg (SE) | TBM019/5 J3_15 | 7.04 / 7.91 | 5.09 | 4.35 | same flat arc |
| VL046 | +2V8 | 90 deg (S) | TBM019/6 J3_15 | 7.12 / 7.91 | 5.05 | 4.32 | flat chord: 7.12-7.26 at +-8, 7.40-7.53 at +-15, 7.65-7.98 at +-22..30 |
| VL048 | J3_10 | -135 deg (NW) | TBS001/2 J3_12 | 7.25 / 7.91 | 5.34 | 4.43 | flat: 7.25-7.28 at 0..+8, 7.6-7.7 at +-15, round beyond |
| VL048 | J3_10 | -115 deg | TBS001/1 J3_12 | 7.72 / 7.91 | 5.95 | 5.36 | edge of the flat |
| VL049 | J3_20 | -128 deg (NW) | TBS001/10-11 J3_12 | 7.26 / 7.91 | 5.28 | 4.31 | cut back along -150..-25 deg (7.2-7.6) where J3_12 wraps round it |
| VL049 | J3_20 | -90 deg (N) | TBS001/9 J3_12 | 7.23 / 7.91 | 5.27 | 4.39 | same |
| VL049 | J3_20 | -45 deg (NE) | TBS001/8 J3_12 | 7.51 / 7.91 | 4.51 | 4.39 | same, less (7.5-7.8) |
| VL050 | J3_12 | 90 deg (S) | TBS003/7 J3_20 | 7.06 / 7.91 | 4.97 | 4.17 | flat: 7.06-7.15 at +-8, 7.2-7.5 at +-15 |
| VL050 | J3_12 | 135 deg (SW) | TBS003/6 J3_20 | 7.70 / 7.91 | 4.85 | 4.81 | round |
| VL050 | J3_12 | 180 deg (W) | TBS003/5 J3_20 | 8.28 / 7.91 | 5.08 | 5.28 | round, reads larger |
| VL050 | J3_12 | -135 deg (NW) | TBS003/4 J3_20 | 8.14 / 7.91 | 5.02 | 5.01 | round, reads larger |
| VL054 | J3_16 | 0 deg (E) | TBS001/3 J3_12 | 7.14 / 7.91 | 5.02 | 4.24 | cut back along -20..+155 deg (6.9-7.6), following J3_12 round its E / S / W |
| VL054 | J3_16 | 45 deg (SE) | TBS001/4 J3_12 | 7.12 / 7.91 | 5.09 | 4.21 | same |
| VL054 | J3_16 | 90 deg (S) | TBS001/5 J3_12 | 7.13 / 7.91 | 5.10 | 4.21 | same |
| VL054 | J3_16 | 135 deg (SW) | TBS001/6 J3_12 | 7.17 / 7.91 | 5.27 | 4.28 | same |
| VL056 | J3_7 | 180 deg (W) | TBM020/6 J3_9 | 7.28 / 7.91 | 4.94 | 4.45 | flat: 7.28-7.35 at +-8, 7.3-7.6 at +-15 |
| VL056 | J3_7 | -135 deg (NW) | TBM020/5 J3_9 | 7.49 / 7.91 | 5.09 | 4.75 | slightly cut (7.5-7.7) |
| VL056 | J3_7 | -90 deg (N) | TBM020/4 J3_9 | 7.99 / 7.91 | 5.02 | 5.14 | round |
| VL057 | GND | 135 deg (SW) | TBM014/8 J3_19 | 7.31 / 7.91 | 4.72 | 4.46 | flat: 7.26-7.32 at 0..-8, 7.5-7.7 at +-15 |
| VL057 | GND | -118 deg (NW) | TBS003/7-8 J3_20 | 7.90 / 7.91 | 5.83 | 5.09 | round |
| VL060 | J3_11 | 0 deg (E) | TBM020/8 J3_9 | 7.33 / 7.91 | 4.89 | 4.28 | cut back along -15..+60 deg (6.9-7.5), J3_9's vertical and jog |
| VL060 | J3_11 | 25 deg | TBM020/9-10 J3_9 | 7.38 / 7.91 | 5.38 | 4.53 | same |
| VL060 | J3_11 | -135 deg (NW) | TBM019/9 J3_15 | 7.67 / 7.91 | 5.00 | 4.80 | slightly cut (7.5-7.7 over +-8), round beyond |
| VL064 | J3_13 | -90 deg (N) | TBM019/10 J3_15 | 7.24 / 7.91 | 5.35 | 4.54 | cut back along -155..-55 deg (7.2-7.6) where J3_15 passes |
| VL064 | J3_13 | -135 deg (NW) | TBM019/11 J3_15 | 7.25 / 7.91 | 5.26 | 4.44 | same |
| VL077 | USB_DM_CONN | -90 deg (N) | TBS014/1 USB_DP_CONN | 7.05 / 7.91 | 4.75 | 4.24 | flat chord: 7.03 at 0, 7.25-7.4 at +-8..15, 7.5-7.7 at +-22 |
| VL077 | USB_DM_CONN | 180 deg (W) | TBS014/2 USB_DP_CONN | 8.15 / 7.91 | 4.69 | 5.15 | round, reads larger |
| J3.1 | J3_1 | bottom-right corner, 45 deg | TBS013/9 USB_DP_CONN | corner 0.9 inside the drawn corner (along 45 deg); `rect`: right 410.11 / bottom 709.89 vs 410.47 / 710.21 | 5.26 | 4.23 | rounded corner |
| J3.22 | J3_22 | bottom-right corner, 45 deg | TBS003/2 J3_20 | corner 0.77 inside | 4.40-4.94 | 3.61 | rounded corner |
| J3.22 | J3_22 | bottom edge, 90 deg | TBS003/3 J3_20 | bottom 592.4 (`rect`, 9 profiles; 592.8 at x 248.5) vs 591.65 drawn: 14.6-15.0 vs 13.85 from centre | 3.63-3.71 at x 249, 4.2-4.6 at x 246 / 252 | 4.84 | reads longer (bulged bottom) |
| J3.24 | GND | bottom-right corner / bottom | TBS003/3-4 J3_20 | bottom 590.9-591.1 vs 591.65 (13.1-13.3 vs 13.85); corner 1.6 inside | 5.3-6.0 | 4.84 | reads shorter, rounded corner |
| P1.A6 | USB_DP_CONN | top-right corner, 0 deg | TBS015/14 USB_DM_CONN | the DP trace covers the corner: copper edge at x 317.25 = the DP trace's edge (drawn 317.21) | 4.28-4.34 (the DP-DM gap) | 5.29 (corner; tracks 4.38) | as drawn (trace flare) |
| R5.1 | USB_GND_CONN | top-left corner, -135 deg | TBW034/2 GND | corner 1.4 inside | 6.70 | 5.26 | rounded corner |
| U1.5 | GND | lower-right edge, 45 deg | TBS020/1 VIN_LDO | edge as drawn (-0.06) | 5.00 (to U1.3's chamfer, drawn 4.72; the track's end lies inside U1.3) | 5.47 | as drawn |

Reference: the same rings read 7.9-8.5 on average all round away from close tracks (VL046 7.91, VL048 7.92, VL049 8.13,
VL050 8.16, VL057 8.16, VL077 8.14).

## 6. Clearance (the orchestrator's DRC list; raw = design on B.Cu)

| DRC item | drawn | photo gap (command) | note |
|---|---|---|---|
| J3.22 vs track J3_20, near (264.4, 587.8) | 3.61 | 4.40-4.94 at the land's corner (`width --dark` (253.5, 594) 4.40, (254.5, 593.5) 4.68) | corner rounded 0.77; but **3.63-3.71 at x 249** between the land's bottom middle and the horizontal run (drawn 4.84 there): the land reads 0.75-1.15 longer, see Notes |
| track J3_12 vs via VL048 | 4.43 | 5.34 | ring cut back (7.25) |
| J3.24 (GND) vs track J3_20, near (237.0, 598.2) | 4.83 | 5.3-6.0 (`cut --dark` x 236: >= 5.3; `width --dark` (236.5, 594.8) 6.0) | land shorter, corner rounded |
| track J3_15 vs via VL043 (GND) | 4.35 / 4.37 | 5.09 / 4.98 | ring cut back |
| track J3_12 vs track J3_20, near (248.6, 606.4) | 4.61 | 4.48 / 4.80 / 4.73 (`cut --dark --angle 90` x 249 / 251 / 253) | as drawn |
| track J3_12 vs via VL049 (J3_20) | 4.31-4.39 | 5.28 / 5.27 / 4.51 | ring cut back |
| track J3_15 vs track J3_9, near (346.4, 618.8) | 4.42-4.47 | horizontal 4.44-4.73 (x 355-412); diagonals 4.44, 4.48 / 4.58; verticals x 433.7 / 441.7: 4.02-4.42 (y 580-600) | as drawn (the verticals 0-0.4 narrower: both traces read 3.6-3.9 there) |
| track J3_15 vs via VL046 (+2V8) | 4.32 | 5.05 | ring cut back |
| track J3_19 vs track J3_21, near (210.9, 627.8) | 4.31-4.67 | verticals 4.20-4.86 (y 580-624), diagonal 4.10-4.39, at TBM014/7 4.47 | as drawn |
| track J3_20 vs via VL050 (J3_12) | 4.17 | 4.97 | ring cut back |
| track J3_9 vs via VL056 (J3_7) | 4.45 / 4.75 | 4.94 / 5.09 | ring cut back |
| track J3_19 vs track J3_20, near (225.4, 642.4) | 4.54-4.62 | 4.85 / 4.62 (horizontal), 4.32 / 4.38 (diagonal) | as drawn |
| track J3_19 vs via VL057 (GND) | 4.46 | 4.72 | ring cut back |
| track J3_15 vs via VL060 (J3_11) | 4.80 | 5.00 | ring slightly cut back |
| track J3_12 vs via VL054 (J3_16) | 4.21-4.28 | 5.02-5.27 | ring cut back round the whole arc |
| track J3_7 vs track J3_9, near (344.2, 653.6) | 4.36 | 4.38 / 4.35 / 4.42 (y 660 / 664 / 667) | as drawn |
| track J3_9 vs via VL060 (J3_11) | 4.28 / 4.53 | 4.89 / 5.38 | ring cut back |
| track J3_12 vs track J3_15, near (305.9, 661.1) | 4.33-4.37 | 4.63 / 4.05 (horizontal), 4.69 / 4.48 / 4.37 (diagonal) | as drawn |
| track J3_15 vs via VL064 (J3_13) | 4.44-4.56 | 5.26-5.37 | ring cut back |
| J3.1 vs track USB_DP_CONN, near (418.9, 710.2) | 4.23 | 5.26 (`width --dark` (412.3, 712.3)) | land corner rounded 0.9 |
| track USB_DM_CONN vs track USB_DP_CONN, near (380.0, 741.4) | 4.33-4.67 | along the pair 4.16-4.58 (21 spots from the legs at VL051 / VL055 to the VL077 corner); **3.66-4.18 on the final verticals** x 315.5 / 323.3 (y 800-885, drawn 4.38) | as drawn; on the verticals both traces read 3.9-4.0 (top of the thin class) |
| track USB_DP_CONN vs via VL077 (USB_DM_CONN) | 4.24 | 4.75 | ring cut back (7.03) |

## Notes for the orchestrator (not track findings)

1. **Via rings cut back towards close tracks.** On all 11 vias in the box that a drawn other-net track passes closer than
   ~4.8, the photo ring is flattened on that side to 7.0-7.35 from the centre (drawn 7.91) over about +-15-25 deg (a
   chord), and along a 90-180 deg arc where J3_12 / J3_15 wrap round VL049, VL054, VL064 and VL043; where the drawn gap is
   >= 5.0 the same rings are round (7.7-8.3). The photo gaps there are 4.7-5.4 (mostly ~5.0), the drawn ones 4.2-4.5,
   while the tracks sit on their photo axes (within 0.2-0.5). So the original kept about 5 mil by trimming the via pad;
   the DRC clearance errors at these vias come from the round rings, not from the tracks. Not a track change; how to
   treat them (DRC exception, local clearance, custom ring shape) is the orchestrator's call. Same at the lands: J3.1,
   J3.22, J3.24 and R5.1 have rounded corners (0.8-1.6 inside the drawn corners).
2. **J3.22's bottom edge reads 0.75-1.15 lower than drawn** (`rect`: 592.42; `edgeline`: 591.8-592.8, bulged in the
   middle) and J3.24's 0.6-0.75 higher (590.8-591.1): so the photo's narrowest J3.22-J3_20 gap (3.6, under the land's
   middle) is at a different spot from the drawing's (3.61 at the corner, 4.4-4.9 on the photo). A land / footprint
   matter (step 3), the J3_20 trace is right (598.13-598.38 against 598.24).
3. The bridge U1.4-U1.3 (b) is reproduced by the drawn track; it does not need the small zone DRAFTING.md mentions for
   board A's U1.4-U1.3.

## What I checked and found right

All 42 tracks / 132 segments in the box: 373 automatic cuts on 98 free segments and ~200 targeted ones (every link,
neck, land exit, the jog, both 90-degree corners, the bridge, all 11 close via rings and 7 close lands, the 22 DRC spots).
Every centreline within noise except W1 / W2; every class right: thin signal traces (J3_7 .. J3_23, the USB pair, CC,
TBW030, the GND pieces TBS026 / TBW033 / TBW034), mid TBS006 / TBS008 / TBS012 / TBS019 / TBS023 / TBS027, wide P1
feeds TBS017 / TBS018 / TBW027 / TBW029 and the U1 / C14 / C2 links TBS020-TBS022 / TBS024 / TBS025. All ends in the pads
/ vias the photo shows, no EXTRA JOIN, both loose GND pieces real.

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** after re-measuring (45-deg cuts across the corner: x+y 1069.46 / 1069.73 / 1069.34): TBS014's corner is
  a 45-deg chamfer (307.4, 762.3) -> (304.09, 765.61).
- **W2 adopted** after re-measuring (horizontal cuts y 771 / 772.5: centres 337.00 / 338.06): TBS013 turns up-left at 45
  deg into VL076's ring bottom: (339.6, 774.4) -> (335.1, 769.9), then a vertical stub to the via centre.
- (a) VL064-J3.13 / VL065-J3.5 stay mid (no separate link; a 9.4 track would stick out of the land). (b) the U1.4-U1.3
  bridge stays a mid track.
- The flat-cut rings on all 11 vias beside close tracks (7.0-7.35 from the centre vs 7.91) and J3.22's longer land: step
  8, with the other outer-ring flats (a question for the user there).
