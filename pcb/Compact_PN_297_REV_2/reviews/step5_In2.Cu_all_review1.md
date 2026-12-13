# Board B, step 5: In2.Cu tracks, whole layer -- review 1 (reviewer r2)

Scope: every In2.Cu track in the box x 0-1384, y 0-473 (the whole layer), checked against the In2 photo in the
frozen review build `--work rv5i` (photos and drawing only; no decision files, no drafter report, no netlist
readings opened). Units mil; In2.Cu offset 0, so design = raw for widths and gaps.

Drawn: 14 tracks, 82 segments (ids as the build shows them: T2001 CAM_VBIAS, T2002 CAM_DATA1, T2003 CAM_CTRL,
T2004 / T2005 CAM_FRAME, T2006 CAM_PCLK, T2007 SPIFI_MOSI, T2008 I2C0_SCL, T2009 I2C0_SDA, T2010 CP_RST,
T2011 / T2012 VBUS wide, T2013 VBUS thin branch, T2014 BUCK_MODE).

## Result

| class | count |
|---|---|
| wrong | **1** (the I2C0_SDA diagonal leaving VCW020 and its first corner) |
| doubtful | 0 |
| ok | everything else: completeness, all other runs and corners, all widths, all ends, the 5 DRC spots |

## Method

- Path and width: a small batch script ran `measure.py cut`-style profiles at stations I placed every 6 mil along
  each drawn segment (5 mil from corners, 13 mil from via centres), perpendicular to the segment, +-10 mil (wide:
  +-11.4). At each station 5 cuts 1 mil apart along the run; light plateaus split by a dark gap < 2 mil joined
  (grinding streaks); the plateau nearest the drawn centreline taken; median offset (photo centre minus drawn
  centre) and median width. **677 stations (3385 cuts)**, plus denser runs (every 2.5 mil, 11 mil from vias) on
  all 21 short segments, and `measure.py edges` / `cut` / `circle` spot checks at corners, ends and DRC spots.
- Completeness: 4 overview crops (350 x 473, zoom 2.8, overlay on and off) and 21 tiles (200 x 160, zoom 4.5,
  `--overlay auto --fill`) over the whole board; zoom 11-25 crops at every place discussed below.
- `trackcheck.py B In2.Cu --work rv5i --box 0 0 1384 473`: 82 segments, **11 groups joined, 0 open, 0 not drawn,
  0 EXTRA JOIN, 0 loose**.
- Geometry check on the readback: every segment exactly 0 / 45 / 90 deg (|dx| = |dy| for all diagonals); every
  track end sits exactly on a via centre except the VBUS thin branch's start (913.1, 167.1), which lies on the wide
  trunk's diagonal centreline (x+y 1080.2, between (912.7, 167.5) and (937.8, 142.4)).

## Wrong

### W1 -- I2C0_SDA (T2009): the diagonal from VCW020 and its first corner sit ~2.4 mil too far NW

- Place: In2.Cu, (732-752, 146-164), the 45-deg run from VCW020 (732.0, 161.8) up-right to the corner
  (747.75, 146.05), where the horizontal y 146.05 starts.
- Photo (crop `work/B/views/r2/F1_sda_corner.png`, marks "new" / "end" = the proposed points; bare photo
  `sda_diag_n.png`):
  - SE edge of the diagonal: one straight 45-deg line, x+y = 900.4 - 901.0 (median 900.7) at 10 points from x 739
    to 752 (`measure.py B edges In2.Cu` along 135-deg lines through x+y 893.8 at x = 739, 741, 743, 745, 747: 900.7 /
    900.7 / 900.8 / 900.7 / 900.7; vertical profiles x = 748-752: 900.6 / 900.9 / 900.4 / 900.8 / 901.0).
  - NW edge near the corner: x+y = 893.4 - 893.9 (vertical profiles x = 748, 749, 750); nearer the pad it flares
    outward (teardrop on the NW side only).
  - Horizontal after the corner: top 143.8, bottom 148.4 (x 750-756) -> centre 146.1, on the drawn y 146.05.
  - So the photo's diagonal axis is **x+y = 897.2, width 4.95**; drawn axis x+y = 893.8 -> **2.4 mil (perpendicular)
    too far NW**. The photo's bend lies at **(751.1, 146.05)**, drawn (747.75, 146.05): 3.35 mil.
  - Cuts (median of 5) placed on the photo axis at (742, 155), (744, 153), (746, 151), (747.5, 149.5) read the drawn
    line 1.25 / 0.94 / 0.41 / 0.19 off with widths 7.7 / 6.8 / 6.0 / 5.6 (the NW flare), while cuts on the drawn
    axis at (740-746) read it 0.8 - 2.1 off.
  - Cross-check: the I2C0_SCL diagonal from VCW016, 31 mil above with the same geometry, measured the same way, is on
    its drawn axis (photo x+y 861.8 - 862.9, drawn 862.6, width 5.2 - 5.8): not a registration effect.
- Drawing: path VCW020 -> (747.75, 146.05) -> (783.55, 146.05) -> ...
- **Suggested change** (T2009 only; the rest of the track stays): replace the first segment by
  **[VCW020, (733.68, 163.47), (751.1, 146.05), (783.55, 146.05), ...]**. (733.68, 163.47) is the photo axis point
  nearest VCW020's centre (2.37 from it, inside the 6.05 join radius); VCW020 -> (733.68, 163.47) is a 2.4-mil 45-deg
  stub inside the pad (the "Ends" rule; ending the run at (733.68, 163.47) without the stub also joins); (733.68,
  163.47) -> (751.1, 146.05) is exactly 45 deg (dx 17.42, dy -17.42). Nearest other-net copper afterwards: the
  SPIFI_MOSI horizontal y 177.95 (gap ~9.5 from the new end point) and VCE008's bare barrel (763.8, 161.8) (axis ~20
  mil away, gap ~13).

## DRC spots (photo gap vs drawn gap; design = raw - 0)

1. **(590.7, 51.8) CAM_FRAME vertical x 590.65 vs VCW005's pad (CAM_PCLK), drawn 3.55.** `edges` along y 65-73
   (x 585-600): trace right edge 592.4 (y 65, 67, 68, 71), pad left edge 596.35 - 596.7 (y 67-70; `circle` on VCW005:
   pad centre (606.29, 69.09), d 19.22). **Photo gap 3.9 - 4.0** at y 67-68, **3.05 - 3.25 at y 69-70** where the
   trace's right edge has a ~1-mil bump over ~2 mil (593.3 - 593.4), 4.6 at y 71. The drawn centre is 0.35 right of
   the photo's here (photo 590.25 - 590.3; cuts y 62-76 read -0.31 .. -0.45; the run's median over 30 stations is
   +0.07, so within noise along the run). ok -- drawn gap between the photo's typical and its bump minimum.
2. **(717.0, 178.0) SPIFI_MOSI horizontal y 177.95 vs VCW020's pad (I2C0_SDA), drawn 4.05.** The closest approach
   is under the pad (x 729-735). Vertical `edges`: pad bottom 171.25 - 171.39, trace top 175.5 - 175.6 (x 729, 733-737)
   -> **4.1 - 4.7**; at x 731-732 the trace's top edge has a 0.8-mil bump (174.66 - 174.90) -> **3.27 - 3.56**
   (`cut --dark` 3.54 - 3.56: the survey's 3.54). VCW020's pad: `circle` centre (731.95, 161.50), d 19.5. The trace is
   on its drawn axis (cuts x 722-738: offset <= 0.12, w 4.8 - 5.3). ok -- the drawn 4.05 is the photo's gap beside
   the local bump.
3. **(684.0, 122.4) CAM_PCLK vertical x 684 vs VCW019's pad (SPIFI_MOSI), drawn 4.60.** Horizontal `edges` y 157-166:
   trace 681.4 - 681.7 / 686.4 - 686.8 (centre ~684.05, w ~5.1); pad left edge 690.7 - 691.05 (y 159-162; `circle`
   (700.46, 161.63), d 19.4). **Photo gap 4.35 - 4.6** (y 159-162), 3.7 - 3.9 at y 163-164 (a small bump on the pad's
   edge). ok.
4. **(773.9, 271.6) CAM_PCLK horizontal y 271.55 vs VCE017's pad (SPIFI_MOSI) drawn 3.75 and VCE020's pad (CAM_FRAME)
   drawn 3.85.** Vertical `edges` x 794-798: VCE017 pad bottom 264.0 - 264.4, trace top 268.3 - 268.8, trace bottom
   274.0 - 274.4, VCE020 pad top 278.7 - 279.1. **Photo gaps: VCE017 4.0 - 4.8 (min 4.03 at x 797), VCE020 4.45 - 5.1.**
   Trace centre 271.5 (drawn 271.55), width ~5.5 here. The drawn gaps are 0.3 - 0.6 smaller than the photo's because
   the drawn pads (d 19.2 on the via centres) reach farther toward the trace than the photo's In2 pads (VCE017's reads
   centre ~(795.6, 255.4): `edges` x 785.9 - 805.3 / y 246.4 - 264.4; VCE020's ~(795.5, 287.9): y 278.75 - 297.1, right
   edge 805.15) -- within the vias' registration; nothing to change on the track. ok.
5. **(744.7, 335.7) BUCK_MODE horizontal y 335.65 vs VCE024's pad (CAM_CTRL), drawn 4.45.** Vertical `edges` x 757-769:
   pad bottom 328.5 - 328.8 (pad y 309.43 - 328.66 -> centre 319.04, d 19.2), trace top 332.7 - 333.45, bottom 337.9 -
   338.45 (centre 335.7 - 335.8, w 5.1 - 5.3). **Photo gap 4.4 - 4.9** (one profile 3.9 at x 764). ok.

## Completeness (check 1)

- **Missing traces: none.** Every light copper trace on the In2 photo is drawn: the 11 groups' runs listed above.
  The 25 In2 via pads on the photo (VW006, VW015, VW025, VW027, VCW001, VCW005, VCW016, VCW019, VCW020, VCW025,
  VCW028, VCE010, VCE012, VCE013, VCE017, VCE020, VCE022, VCE024, VCE029, VE002, VE003, VE006, VE008, VE016, VE032)
  each have their drawn track; every other via shows only the bare barrel (light ring d ~9, e.g. VCW009-VCW012 /
  VCE003 at y ~99, VW012 (417.9, 219.2)); TH1 (515.5, 47.6) and TH2 (475.9, 361.9) show only the plated hole.
- **Extra tracks: none** (every drawn segment lies on copper along its whole length).
- **Undrawn pours / areas / islands: none.** The only undrawn In2 copper is teardrop flares where traces meet via
  pads (KiCad adds them later), the largest at VCW025 (both traces, the SE side of the CAM_FRAME diagonal from ~(582,
  250)), VCW001 (toward the CAM_FRAME corner), VCW020 (NW side, see W1), VCE012 (the CP_RST top edge widens from ~5.0
  to ~6.2 over x 832-846), VW006, VE002, VE016, VE032; and a small fillet at the VBUS junction under the thin branch
  ((905-908, 170-171.5)). Pale woven-glass patches (west end, x 990-1050 / y 230-330, the right end) and the
  pinkish bands of deeper layers are not In2 copper.

## Path (check 2): what I checked and found right

Per track: stations (5 cuts each), median |offset| and 90th percentile, median width (all segments together).

| track | net | stations | median / p90 offset | median width (IQR) | result |
|---|---|---|---|---|---|
| T2001 | CAM_VBIAS (VW015 - VW025) | 41 | 0.21 / 0.52 | 4.75 (4.42 - 5.17) | ok |
| T2002 | CAM_DATA1 (VW027 - VCE029) | 69 | 0.10 / 0.33 | 4.89 (4.74 - 5.06) | ok |
| T2003 | CAM_CTRL (VW006 - VCE024) | 68 | 0.16 / 0.39 | 5.02 (4.85 - 5.27) | ok |
| T2004 | CAM_FRAME (VCW001 - VCW025) | 36 | 0.21 / 0.57 | 5.00 (4.66 - 5.36) | ok |
| T2005 | CAM_FRAME (VCW025 - VCE020) | 34 | 0.10 / 0.37 | 4.92 (4.73 - 5.09) | ok |
| T2006 | CAM_PCLK (VCW005 - VCE022) | 60 | 0.11 / 0.26 | 4.92 (4.76 - 5.08) | ok |
| T2007 | SPIFI_MOSI (VCW019 - VCE017) | 16 | 0.09 / 0.15 | 4.95 (4.84 - 5.10) | ok |
| T2008 | I2C0_SCL (VCW016 - VE002) | 53 | 0.14 / 0.36 | 5.01 (4.77 - 5.28) | ok |
| T2009 | I2C0_SDA (VCW020 - VE003) | 52 | 0.20 / 0.44 | 5.06 (4.85 - 5.24) | first diagonal wrong (W1), rest ok |
| T2010 | CP_RST (VE006 - VCE012) | 54 | 0.27 / 0.53 | 5.21 (5.09 - 5.38) | ok |
| T2011 | VBUS wide (VE032 - VE008) | 39 | 0.18 / 0.40 | 11.25 (10.84 - 11.57) | ok |
| T2012 | VBUS wide (VE008 - VCE013) | 39 | 0.15 / 0.42 | 11.22 (10.86 - 11.46) | ok |
| T2013 | VBUS thin (junction - VCE010) | 13 | 0.17 / 0.57 | 5.21 (4.76 - 5.45) | ok |
| T2014 | BUCK_MODE (VCW028 - VE016) | 103 | 0.12 / 0.44 | 4.94 (4.68 - 5.16) | ok |

- Every corner lies where both adjoining runs' measured axes meet (both runs within ~0.35 at the stations next to
  it). Checked separately at high zoom with edge profiles: the SCL jog (1033.8 - 1037.85, 49-53: photo diagonal
  x+y 1086.6, drawn 1086.9; horizontals 53.05 / 49.15), the VBUS junction (branch centre 167.1, vertical centre
  912.75, w 11.1, outer corner at (918.5, 170)), the CP_RST bend (807.45 - 821.1, 211 - 225), VE032's vertical stub
  (x 1096.1, w 10.9 - 11.0), VW006's horizontal (y 133: -0.36 .. +0.11), the BUCK_MODE end bend at (1193.9, 207.8).
  All 21 short segments (<= ~37 mil) re-cut every 2.5 mil: all on axis (median <= 0.33) except where a cut falls
  into a via flare.
- Ends: all straight entries into vias run on axes through the via centre (offsets at the last stations: VW015
  +0.27, VW025 -0.25, VCE024 -0.22, VCE020 +0.16, VCE022 -0.17, VCE013 +0.25, VCW028 +0.04 .. +0.16, VE003 -0.22,
  VE016 +0.4 .. +0.6, VCE012 -0.25 (from the straight bottom edge 227.0 - 227.4)); diagonal entries (VCW001, VCW016,
  VCW019, VCE017, VCE029, VCE010, VE006) pass through the centres within 0.3. Offset axes with stubs, consistent
  with the photo: VW027 (run y 402.85, photo 402.8; stub 0.9), VE008 (wide run y 142.4, photo 142.46; stubs 0.7),
  VE002 (diagonal 0.56 NE of drawn at its one clear station, horizontal stub 7.2 to the centre), VCW025 (CAM_FRAME
  diagonal photo axis x+y 828.3 = drawn, passes 7.1 from the centre: the run ends at the axis point nearest the
  centre (560.95, 267.35), 45-deg stub to the centre; its round end touches the pad rim, under photo copper).

Small offsets seen, all below the 0.7 rule (no change):
- CP_RST horizontal y 118.4 (x 898.6 - 1059): the photo centre is ~0.4 above the drawn line from x 903 to 987 and
  ~0.45 below from x 993 to 1054 -- a ~0.8 step near x 990 (`edges` x 960-990: top 115.3 - 115.6, bottom 120.3 -
  120.8; x 996-1024: 116.0 - 116.6 / 121.1 - 121.8), not seen on the neighbouring horizontals at y 53, 68, 142, 388
  (a stitching seam of the photo or a tiny jog); the drawn line is midway, each part within 0.5.
- CAM_FRAME vertical x 590.65: photo 0.2 - 0.57 left between y 62 and 105, 0.2 - 0.4 right near y 200 - 213.
- VBUS S branch x 912.7: photo 0.2 - 0.6 left at y 172 - 196. BUCK_MODE into VE016 (y 207.8): photo 0.4 - 0.6
  lower at x 1196 - 1201.

## Width (check 3)

- Thin tracks (12): medians 4.75 - 5.21, IQRs within 4.4 - 5.45 -> thin `w 5` right. T2001 reads a little narrower
  (4.4 - 4.75 on its horizontal) where it crosses the pale glass patches of the west end: not a width change.
- Wide VBUS (T2011, T2012 incl. its S branch to VCE013): 10.84 - 11.57 (segment medians 10.95 - 11.46) -> wide
  `w 10.83` right. The W branch to VCE010 (T2013): 4.59 - 5.79 (median 5.13 on the horizontal, 5.45 on the diagonal)
  -> thin right.
- Streaks along a trace (not across) read narrow in grey: the BUCK_MODE diagonal (1176 - 1194, 208 - 226) reads 2.8 -
  4.3 in grey but 4.4 - 5.3 in the saturation channel (`cut --ch s --dark`; laminate is saturated green, copper and
  its streak are not), centred x+y 1401.0 - 1401.4 vs drawn 1401.7; the BUCK_MODE vertical at y 286 - 310 (dark
  purplish band along its W side) reads 1.6 - 3.9 in grey, while the crop shows copper filling the drawn 1173.6 -
  1178.6. Not width changes.

## Ends and joins (check 4)

`trackcheck.py B In2.Cu --work rv5i --box 0 0 1384 473`: 11 groups joined, no EXTRA JOIN, no loose. Every track end
is in the via the photo shows it entering (list under "Path"); no dead ends on the photo or in the drawing.

## Clearance (check 5)

See "DRC spots": all five drawn gaps agree with the photo within its scatter (photo typical 3.9 - 4.7, local bumps
3.05 - 3.56 at spots 1 and 2); the photo's smallest In2 gaps are below the provisional 5-mil rule (for step 8).
After W1's change the nearest other-net copper to the moved SDA diagonal is the MOSI horizontal y 177.95 (gap ~9.5
from the new end point) and VCE008's bare barrel (gap ~13): no new clearance spot.
