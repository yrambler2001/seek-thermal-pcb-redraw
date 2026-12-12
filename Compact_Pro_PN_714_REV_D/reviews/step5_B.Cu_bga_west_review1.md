# Step 5 review: B.Cu, BGA west (U2 columns 9-6), box x 600-735, y 0-472 -- reviewer rbc

Independent review against the photos and the shared build only (`view.py`, `items.py`, `measure.py`,
`trackcheck.py`). No decision files and no drafter reports were read. Board C's B.Cu offset applies: design = raw - 0.1
(gaps raw + 0.1); thin `w 3`, wide `w 9`.

## Result

**0 wrong, 0 doubtful.** Every drawn track in the box sits on the photo's copper within noise, in the right width
class, and ends where the photo shows. No plain trace is missing and none is extra. All the questions in the brief
are answered **ok** below. About 330 cuts in all (`measure.py C cut B.Cu X Y --angle A --len 7-10`, perpendicular to
each segment; batches of cuts at points chosen along each drawn segment), plus circle fits on 8 balls / vias and
completeness tiles (twelve 72 x 80 crops at zoom 9, four 72 x 240 crops with `--fill` at zoom 5, edge strips, 16-24x
crops at every spot in question).

`trackcheck.py C B.Cu --box 600 0 735 472`: 29 groups joined, 1 open (the big west GND pour group: pieces C26.1+VCW033
and C24.1+VCW035 in this box wait for the zones step, as expected), **0 EXTRA JOIN, 0 loose**.

Offsets below: the plateau centre's perpendicular distance from the drawn centreline (mil). "NW" = up-left in top view.

## 1. Completeness

- **Missing plain traces: none.** Every ball in U2 columns 9-6 with copper leaving it on the photo has its
  dogbone or run drawn; the unconnected balls (A9, A8, B9, E9, E8, F8, F7, G6, H7, K9) show bare lands on the photo. The
  vias VCW002 (VDD), VCW016 (+2V8), VCW032 (BUCK_MODE), VCW036 (SPIFI_CS), VCW037 (SPIFI_MISO) are bare rings on B.Cu
  (no trace): right.
- **Extra tracks: none.** Every drawn track has copper under it along its whole length (filled overlay).
- VCW023 (CAM_RW) is joined only on B.Cu (J9 and H8). DRC flags it as a dangling via. A quick look at F.Cu / In3
  shows a bare ring / anti-pad there, so that flag matches the photo.

**Undrawn copper in the box (zones step):**
1. **Top-edge GND pour, west piece** (continues west of x 560): in the box x 600 to ~678, y ~27-55, scalloped round U2.A9
   / A8 (points at ~(630, 55) and ~(662, 55)). It joins **VCW001** (GND) solid on the ring's W and E sides; the ring's top
   sits in a notch (laminate at y ~25-33). It stops at x ~678 at VCW002's (VDD) clearance.
2. **Top-edge pour, east piece** (x ~700 eastward, y ~27-50): no join inside the box. Just east of it, it joins
   **U2.A5** (GND) by a broad neck at x ~735-747, y ~45-52.
3. **Big west GND pour along the bottom** (y ~389-451 across the box; its bottom edge is at y ~451). It has clearances
   round C26.2 + VCW034 (VDD), VCW035, VCW036, VCW037 and C24.2, and a pointed tip at ~(683, 404) between the VCW034 and
   VCW035 clearances. Two **dead-end fingers** rise from it:
   - x ~626.4 (raw 4.2-4.95 wide at y 391-410, tip at y ~389), between C26.1 and C26.2;
   - x ~737.4 = **the "strip at x 733-740"** (raw 3.55 at the tip y 390, 4.6-5.4 along y 393-415, centre x
     737.3-737.6, widening into the pour below y ~418), between C24.1 and C24.2.

   Joins:
   - **C26.1**: an E spoke at y 402.0 (x ~615-623, raw 7.3-7.5) to the x-626 finger, plus a S spoke at x ~605.4
     (raw 6.7-7.4 at y 414-418) straight into the pour.
   - **C24.1**: only an E spoke at y 402.1 (x ~727-734, raw 6.8-8.0) to the x-737 strip. Its S side has a gap (no
     copper at y 413-415).
   - **VCW033 / VCW035**: they touch the pour nowhere and join only through their lands (the drawn links).

## 2-3. Path and width, track by track

### Dogbones and short links (class by the narrowest design reading; 5-12 cuts each across the neck)

| track | ends | net | drawn | narrowest raw (design) | offsets along the neck | verdict |
|---|---|---|---|---|---|---|
| TBC001 | C9 - VCW006 | GND | w 3 | 4.43 (4.33) | -0.12 .. +0.24 | ok |
| TBC002 | VCW006 - C8 | GND | w 9 | 9.34 (9.24), 9.3-10.3 all along | -0.17 .. -0.01 | ok |
| TBC003 | B8 - VCW007 | SPIFI_SIO3 | w 3 | 4.50 (4.40) | -0.44 / -0.34 at the neck (-0.61 at the ball flare) | ok |
| TBC004 | B7 - VCW008 | SPIFI_SIO2 | w 3 | 4.85 (4.75) | -0.16 .. +0.35 | ok |
| TBC005 | A7 - VCW003 | SPIFI_SCK | w 3 | 4.78 (4.68) | +0.04 .. +0.18 | ok |
| TBC006 | A6 - VCW004 | DBGEN | w 3 | 4.96 (4.86) | -0.43 .. -0.06 | ok |
| TBC007 | B6 - VCW009 | RESET_N | w 3 | 4.61 (4.51) | -0.38 .. +0.21 | ok |
| TBC008 | C7 - VCW010 | SPIFI_MISO | w 3 | 4.75 (4.65) | -0.30 .. +0.01 | ok |
| TBC009 | C6 - VCW011 | VDD | w 3 | 4.55 (4.45) | -0.16 .. -0.04 | ok |
| TBC010 | D6 - VCW012 | I2C0_SCL | w 3 | 4.50 (4.40) | +0.11 .. +0.46 | ok |
| TBC011 | E7 - VCW013 | SPIFI_CS | w 3 | 4.78 (4.68) | -0.38 .. +0.15 | ok |
| TBC012 | D7 - VCW014 | SPIFI_MOSI | w 3 | 4.42 (4.32) | -0.13 .. +0.06 (-0.62 at the ball flare) | ok |
| TBC013 | E6 - VCW015 | I2C0_SDA | w 3 | 4.31 (4.21) | +0.28 .. +0.43 | ok |
| TBC014 | VCW017 - E5 | VDD | w 9 | 9.69 (9.59), 9.7-11.2 all along | +0.08 .. +0.47 | ok |
| TBC017 | F5 - VCW019 | P2_2 | w 3 | 4.70 (4.60) | -0.39 .. -0.16 | ok |
| TBC019 | G5 - VCW022 | GND | w 3 | 4.77 (4.67) | -0.44 .. -0.65 (NW) | ok, see below |
| TBC021 | G8 - VCW020 | GND | w 9 | 9.41 (9.31), 9.4-10.7 all along | -0.55 .. -0.12 | ok |
| TBC022 | G7 - VCW021 | U0_RXD | w 3 | 4.47 (4.37) | -0.40 .. -0.71 (NW) | ok, see below |
| TBC023 | H6 - VCW024 | BUCK_MODE | w 3 | 4.47 (4.37) | -0.39 .. -0.14 | ok |
| TBC024 | J6 - VCW028 | GND | w 9 | 9.12 (9.02), 9.1-11.0 all along | -0.48 .. -0.76 (NW) | ok, see below |
| TBC025 | VCW028 - K6 | GND | w 3 | 4.40 (4.30) | -0.39 .. +0.33 | ok |
| TBC026 | J8 - VCW026 | P1_14 | w 3 | 4.80 (4.70) | -0.48 .. -1.02 (NW) | ok, see below |
| TBC027 | J7 - VCW027 | CAM_FRAME | w 3 | 4.98 (4.88) | -0.52 .. +0.16 | ok |
| TBC028 | K8 - VCW030 | P1_15 | w 3 | 4.58 (4.48) | -0.47 .. -0.26 | ok |
| TBC029 | K7 - VCW031 | CAM_FRAME | w 3 | 4.93 (4.83) | -0.46 .. 0.00 | ok |
| TBB022 | J9 - VCW023 | CAM_RW | w 3 | 4.47 (4.37) | -0.30 .. +0.08 | ok |
| TBB023 | VCW023 - H8 | CAM_RW | w 3 | 4.63 (4.53) | -0.05 .. +0.24 | ok |

Every class is right: the thin necks are 4.21-4.88 design at the narrowest, the wide ones (C8, E5, G8, J6) are
>= 9.0 design all along. Nothing falls between 5.5 and 8.

**The four necks named in the brief** (G5-VCW022, G7-VCW021, J8-VCW026, J6-VCW028; 7 extra cuts each at t
0.39-0.57). The narrowest part of each neck sits NW of the drawn centre-to-centre line: G5 -0.44..-0.65, G7
-0.46..-0.71, J8 -0.48..-1.02 (-0.8..-1.0 at the narrowest), J6 -0.60..-0.76. Part of this is the parts and vias
themselves. Circle fits (`measure.py C circle B.Cu`) put the photo's centres slightly off the drawn ones:
- J8 (-0.39, -0.10), J6 (-0.40, -0.15), G5 (-0.11, +0.11), G7 (+0.02, +0.07);
- VCW022 (-0.19, -0.19), VCW021 (-0.15, -0.16), VCW026 (-0.10, +0.18).

That is 0.2-0.4 of the shift. The rest (0.3-0.6) is the flared neck's own asymmetry. These necks are ~7 mil long
and all flare. The neck axis passes within ~1 mil of both centres (J8 the most, ~0.9), far less than the ~1/3-radius
limit (2.4-2.7) for a stub. So by DRAFTING.md "Ends" the centre-to-centre line is right. Shifting it would move the
ends off the centres and would not show at 1x. **ok, no change.**

### Longer runs

- **TBC018 F6 -> VCW022 (GND, w 3)**, the run asked about in the brief. 26 cuts:
  - Diagonal from F6, x+y 925.79: photo mean 925.55 over 6 cuts (0.17 off), raw 2.60-3.30.
  - Vertical x 693.75: photo 693.69-694.03 over 7 cuts (mean 693.80), raw 2.56-2.82.
  - Diagonal x-y 439.23: photo 439.10-439.40 over 5 cuts, raw 2.60-3.07.
  - E run y 263.9: photo 263.59-263.72 over 5 cuts before the via flare (mean 263.65, 0.25 above), raw 2.79-3.17. It
    flares to 5.2-6.9 from x ~714 into VCW022, whose photo ring centre is y 263.71.
  - Corners (693.75, 232.04), (693.75, 254.52) and (703.13, 263.9) are within ~0.25 of the photo's. All segments are at
    exact 0 / 45 / 90 degrees, as the photo shows. **ok.**
- **TBC020 F9 -> G8 (GND, w 3)**, an exact 45-degree diagonal. 9 cuts: -0.30..+0.14 (mid-run -0.14..-0.01), raw
  2.36-3.12 (4.1 / 5.1 at the ball flares). **ok.**
- **Neighbour runs, the part inside the box:**

  | track | net | cuts | offsets | raw width | verdict |
  |---|---|---|---|---|---|
  | TBB003/6 (-> D9) | SHUTTER_B | 5 | -0.16..-0.40 | 2.64-3.32 | ok |
  | TBB005/6 (y 168.98, x 600-631) | SHUTTER_A | 8 | -0.07..+0.03 | 2.74-2.86 | ok |
  | TBB005/7 (diagonal -> D8) | SHUTTER_A | 7 | +0.03..+0.43 | 2.59-3.22 | ok |
  | TBB007/8 (-> G9) | P2_6 | 6 | -0.11..+0.18 | 2.50-2.89 | ok |
  | TBB011/6 (-> H9) | P1_16 | 6 | -0.18..-0.06 | 2.54-3.01 | ok |
  | TBB021 (-> J9) | CAM_RW | 5 | -0.10..+0.13 | 2.41-2.91 | ok |
  | TBB015/5 CLK0 (y 377.3, whole box) | CLK0 | 13 (x 600-734) | photo y 377.26-377.40 | 2.44-2.93 | ok |

  TBB005's corner at (630.81, 168.98) is within ~0.15 of the photo's (horizontal 168.95-169.05, diagonal x+y 799.62
  vs 799.79). TBB021 ends on its axis inside J9 (0.49 from the centre), and TBB022 leaves J9's centre: both are inside
  the land, ok.

### The bottom links (brief: C26.2 - VCW034, VCW033 -> C26.1, VCW035 -> C24.1)

- **TBC030 C26.2 - VCW034 (VDD, w 9, y 402.3).** The land's right edge (655.43) and the via ring (655.38) touch.
  Vertical cuts at x 653.5-657.5 read raw 12.35-18.10 (narrowest = the ring's own chord at x 656.5-657.5), centres
  401.85-402.45. A solid junction reading >= 12 all across: **wide, ok.**
- **TBA040 VCW035 -> C24.1 (GND, w 9, y 402.2).** The ring (706.8) and the land (707.5) are 0.6 apart, and the photo
  has no gap. Vertical cuts at x 705.5-709 read raw 13.1-18.5, centres 402.11-402.23. **ok.**
- **TBA039 VCW033 -> C26.1 (GND, w 9, y 402.4)**: mostly in the neighbouring box; checked at its end and its link.
  The ring (592.9) and the land (595.5) are 2.6 apart. Cuts at x 593-595.5 read raw 13.5-15.3, centres 402.2-403.1.
  **ok.**
- **The strip at x 733-740**: pour, not a track (see "Undrawn copper" 3). Nothing is drawn there: right.
  - Its top is a rounded dead end, and it widens into the pour.
  - It sits centred between C24.1 and C24.2 (centre 737.4; the midpoint between the land edges is 736.9), ~7.6 from
    C24.2 (VDD), the width of a pour clearance.
  - C24.1's neck to it (raw 6.8-8.0, ~8 long) is the land's thermal spoke.

  The same pattern repeats at C26.1 / x 626.

### The X-shaped VDD band E5-E4-F4 (just outside the box, x 741-773; checked because the brief lists it)

- **TBC015 E5 -> F4 (w 9)**: one centre-to-centre segment at 44.1 degrees (32 x 31 pitch).
  - Clean parts: near E5 (t 0.18-0.24) -0.04..+0.18, raw 9.28-9.87; near F4 (t 0.73-0.76) -0.11..+0.21, raw
    9.72-10.0. The middle reads 12-13 where TBC016 joins.
  - An exact 45-degree line from E5 would be ~0.5 off the photo near F4, so the 44.1 degrees is the photo's. **ok.**
- **TBC016 E4 -> trunk (756.73, 200.22), w 9, 45 degrees.** 10 cuts: -0.15..+0.12, raw 10.1-11.0. The whole branch
  is a short flared neck between E4 and the junction. It ends exactly on TBC015's centreline. **ok.**
- Together with TBC014 (VCW017-E5), the drawn wide tracks cover the band. What is left over is flare / teardrop at
  the balls and the crossing.

## 4. Ends and joins

Every track ends in the ball / via / land the photo shows it entering:
- dogbones: centre to centre;
- TBB021: on its axis inside J9;
- TBA039: in C26.1 (0.24 from the centre);
- TBC030: from C26.2 (y 402.3 vs the land centre 402.16).

No dead ends in the box. `trackcheck`: no EXTRA JOIN, no loose (above).

## 5. Clearance

No B.Cu clearance item in the box (the shared build's `drc.json`, items within x 590-745). The only clearance
item there is F.Cu's via P2_2 (VCW019) vs U5.6, already reviewed. The other DRC entries in the box wait for the zones
/ planes:
- dangling vias: VCW001, VCW020, VCW022, VCW028, VCW035 (GND); VCW002, VCW011, VCW017, VCW034 (VDD); VCW016 (+2V8);
  VCW023 (CAM_RW, faithful, see above);
- unconnected GND / VDD pieces.

The narrowest photo gaps along the drawn tracks are those of the dogbone necks to the neighbouring balls; none was
flagged.

## Notes

- Spots that look odd but are fine: a ~1.5-mil light blob on F9's NNW edge at ~(611.3, 208.3) does not continue
  anywhere: a speck, not copper leaving the land. VCW028's hole has a light spot (its circle fit fails); the ring itself reads normally.
