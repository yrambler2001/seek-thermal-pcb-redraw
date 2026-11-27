# Board C step 5 -- In2.Cu tracks, independent review 1 (reviewer r2)

Area: the whole In2.Cu layer, box x 0-1372, y 0-472 (mil). Seen: the In2.Cu photo and the shared build only
(`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no decision-file notes, no drafter report, no netlist files.
In2 offset -0.5 (design = raw - 0.5 for widths; gaps design = raw + 0.5). Crops: `work/C/views/r2/`.

## Result in short

- **wrong: 0, doubtful: 0, ok: 12** (notes below, none needs a change).
- 12 tracks / 67 segments drawn (T2001-T2012). Every one follows the photo's copper centreline within the noise
  (414 batched perpendicular cuts + ~55 hand-placed cuts; per-track mean offset -0.07..+0.13, no run off by more than
  0.4 over several cuts), every width class right (thin raw 3.25-3.73 -> design 2.75-3.23; wide raw 9.30 / 9.56 ->
  8.80 / 9.06), every end in the via / pad the photo shows it entering.
- No missing plain trace, no extra track. `trackcheck.py C In2.Cu --box 0 0 1372 472`: 11 groups joined, 0 open,
  **0 EXTRA JOIN, 0 loose**; not drawn yet: i2g01 (25, the main pour) and i2g10 (2, the DBGEN-loop island): both
  zones, as the brief says.
- The three off-45 segments (T2011/2, T2011/4, T2012/1) are off-45 on the photo too (edge fits 0.8-1.15 deg off 45,
  0.15-0.36 deg from the drawn angle; controls on straight runs read within 0.15 deg).

## Method

- `items.py C 0 0 1372 472 --kind track --layer In2.Cu` for the drawn segments.
- Completeness: overview crops (zoom 2-2.5) of the whole layer, then tiles: 9 tiles 120 x 120 at zoom 6 over the
  dense middle (x 640-1000) with and without overlay, 13 tiles 150 x 160 at zoom 5 (x 300-600 and 1000-1372), strips
  for x 580-650, the top (y 0-60, x 630-1010) and bottom (y 408-472) edges and the west end (x 0-300); then zoom
  10-20 crops at every spot below.
- Path / width: a small batch script ran `measure.py C cut In2.Cu X Y --angle (segment + 90) --len 9` (wide: 11) at
  points every ~8 mil along each drawn segment (ends kept clear of via pads and of TH2's pad), and reported the
  photo plateau's offset from the drawn line and its width. Readings narrowed by scratches (< 2.5 raw) or widened by
  flares at pads (> 4.6 raw on thin) are left out of the means below; spots with an odd single reading were re-cut
  by hand.
- Off-45 segments: `measure.py edgeline` along both edges of each run, with straight runs of the same traces and
  thin 45-degree runs as controls.
- Gaps: a second batch of cuts (`--len 14` / 18) every 5 mil for the photo gap from each trace to the nearest copper
  on both sides, then `cut --dark` by hand at the smallest ones.

## 1. Completeness

**Missing plain traces: none. Extra tracks: none** (every cut along every drawn segment found a copper plateau on
the drawn line).

- The only plain traces on the photo are the 12 drawn ones. The dark region x ~640-830 (laminate, no pour) holds
  T2003-T2006 and T2008 and nothing else; the faint lighter patch at (770-810, 330-380) is copper of a deeper layer
  showing through, not In2 copper (`level` r 2: 143-176 there vs laminate 134-138 and In2 copper ~240 on T2008 /
  T2006 at (818.6, 390), (803.7, 330)).
- Every via a track ends on shows an In2 pad on the photo (VW001, VW024, VCW004, VCW008, VCW009, VCW010, VCW013,
  VCW026, VCW036, VCW037, VCE007, VCE009, VCE011, VCE015, VCE023, VCE027, VCE032, VCE033, VCE035, VE009, VE022,
  VE028; TH2's large pad). The vias the tracks pass by show only the bare barrel (d ~11 raw: e.g. VCW024, VCW028,
  VCW032, VCW035, VCE006, VCE022, VCE024, VCE026, VCE028, VCE034, VE016, VE021, VE023-VE026).

**Undrawn pours / areas (for the zones step):**

1. **Main pour** (GND, i2g01): all the light copper of the layer outside the island below; pulls back ~20-25 (by
   eye, not measured) from the board edge (dark band along top / bottom / ends), with anti-pads round other-net vias, TH2's anti-pad (d ~75)
   and the mounting holes' clearances. The 25 GND vias it touches, as seen:
   - with 4-blob thermal reliefs (spokes): VW014 (40.2, 261.3), VCW001 (604.8, 38.8), VCW006 (630.6, 106.2), VCW020
     (630.6, 262.6), VCW033 (584.8, 402.4), VCE021 (983.9, 262.8), VE005 (1040.2, 106.1), VE006 (1134.0, 115.0),
     VE010 (1331.5, 153.4), VE011 (1023.2, 169.9), VE014 (1122.2, 189.7), VE018 (1121.1, 259.5), VE027 (1010.2,
     346.4), VE033 (1216.4, 384.3), VE036 (1216.6, 411.4), VE037 (1035.2, 417.5);
   - C-shaped reliefs / merged reliefs: VE012 (1244.2, 177.6), VE013 (1267.6, 177.4), VE019 (1309.2, 265.3), VE020
     (1336.8, 265.2);
   - partial reliefs / necks: VW009 (340.5, 189.4) joined broadly on its east side (neck 8.9-13 raw at x 347-350);
     VW025 (341.9, 392.8) joined by one east neck ~7.7-8.0 raw at x 348-351; VCE031 (800.0, 402.6) joined by one
     south spoke ~6.9 raw (design ~6.4) at y 412-414 into a pour lobe; VE029 (1138.4, 370.5) spokes west and east
     (dark above and below); VCE001 (890.9, 38.7) joined at its sides (notches above and below).
   - The piece inside the SHUTTER_A loop (x ~330-400, y ~160-435, with VW009 / VW025) joins the rest of the pour
     through a neck of ~12 (by eye) at (421-440, 288-303) between VW017's anti-pad and P1_14's channel, and at the top
     between VW001's and VW003's clearances (x ~395-410, y ~120-140).
2. **Island inside the DBGEN loop** (GND by the reading, i2g10): x ~745-940, y ~63-318, bounded by DBGEN (T2009,
   top and right), RESET_N (T2006, left) and T2007 / VCE023 / VCE027 (bottom). Joins **VCE002** (756.5, 74.3) solid
   (a pad merged into the island) and **VCE016** (906.9, 255.8) by spokes (W, E, S; north blocked by VCE014's
   anti-pad). Other-net vias inside it sit in anti-pads (VCE004, VCE005, VCE007 / VCE011 with T2010, VCE008, VCE010,
   VCE012, VCE013, VCE014, VCE019, VCE020, VCE022).
3. **TH2.1's In2 pad** (468.5, 369.1) is a footprint pad, already drawn (61.23; photo `circle` 61.9 raw, ring isolated
   from the pour by a dark ring d ~75): not a zone.

## 2. Path (centreline, corners, angles)

Offsets are perpendicular distances of the photo plateau centre from the drawn centreline (clean readings only).

| Track | Net | Segs | Cuts (clean) | Mean off | Max off | Notes |
|---|---|---|---|---|---|---|
| T2001 | SHUTTER_A | 6 | 63 (53) | +0.02 | 0.69 | long vertical x 320.15: readings drift -0.4 (y 425) to +0.4 (y 180), a 0.1-deg photo tilt; scratches at y 370-392 split single readings (re-cut: 320.13-320.17) |
| T2002 | P1_14 | 4 | 32 (27) | +0.10 | 0.62 | 0.57-0.62 only next to the corner at (404.1, 330.95) / flare at VW024 |
| T2003 | SPIFI_MISO | 8 | 34 (31) | -0.05 | 0.38 | |
| T2004 | SPIFI_CS | 6 | 30 (29) + 11 | -0.04 | 0.51 | vertical x 677.65 drifts -0.3 (top) to +0.35 (y 380): mean right; jog T2004/4 on the photo (below) |
| T2005 | SPIFI_SIO2 | 7 | 40 (36) | +0.03 | 0.43 | |
| T2006 | RESET_N | 10 | 45 (41) + 6 | -0.04 | 0.49 | T2006/1: first reading -0.58 was the flare at VCW009; re-cut x-y 618.56-618.71 vs drawn 618.30 (0.2-0.3 perpendicular) |
| T2007 | RESET_N | 3 | 9 + 8 | -0.07 | 0.19 | jog T2007/2 on the photo (below) |
| T2008 | TMS_SWDIO | 9 | 42 (41) + 8 | +0.01 | 0.39 | |
| T2009 | DBGEN | 6 | 61 (59) + 4 | -0.03 | 0.64 | 0.64 = one reading at (943.95, 156.4), neighbours -0.24 / -0.07; top of the vertical y 92-116 reads 0.3-0.5 to +x (4 cuts), below noise |
| T2010 | USB0_VSSA | 1 | 6 (5) + 7 | +0.13 | 0.96 | 0.96 = the flare into VCE011 (y 188-192, w 5.0-5.5); scratch at y 184-186 |
| T2011 | USB_GND_CONN | 5 | 35 + 4 | 0.00 | 0.38 | vertical T2011/3: photo x 1100.21-1100.44 (4 cuts) vs 1100.32 |
| T2012 | VIN | 2 | 17 (16) | -0.04 | 0.19 | |

- **Corners**: every segment's centreline fits, so every corner (their intersection) sits on the photo's bend. Each
  short 45-degree piece cut at its middle: T2001/3 -0.11, T2003/3 -0.16, T2003/7 -0.08, T2005/3 +0.09, T2005/5
  -0.11, T2006/9 +0.28 / +0.02, T2008/7 -0.18 / +0.15, T2009/5 +0.09.
- **Short jogs confirmed on the photo** (ok):
  - T2004/4 (677.65, 390.75)-(680.25, 393.35): `cut` angle 0 at y 375-389 -> x 677.26-677.41; y 395-406 -> x
    680.07-680.57; the step is between y 389 and 395 (391 -> 678.20, 393 -> 679.25). Crop `t2004jog.png`.
  - T2007/2 (904.6, 321.6)-(900.56, 325.64): `cut` angle 90 at x 895 / 899 -> y 325.61 / 325.53, x 907 / 909 -> y
    321.80 / 321.79, the rise at x 901-905. Crop `t2007jog.png`.
- **Short end pieces** (hand cuts, clean part): T2001/6 into VW001 y 105.5-106.2 (drawn 106.0); T2008/1 x-y
  587.7-588.1 (drawn 587.6); T2009/1 x+y 799.06-799.33 (drawn 798.9); T2008/9 x+y 1340.7-1341.06 (drawn 1340.5).
- **Off-45 segments** (`measure.py C edgeline In2.Cu`, both edges, --len 2-3, 13-19 points each, rms 0.03-0.13):

  | Segment | Drawn | Photo edges | 45-deg direction | Verdict |
  |---|---|---|---|---|
  | T2011/2 (1046.76, 240.6)-(1100.32, 292.22) | 43.94 | 44.13 / 44.06 | 45 (0.91 off) | off-45 on the photo; drawn within 0.15 deg (0.2 mil over the run) |
  | T2011/4 (1100.32, 313.4)-(1139.7, 351.2) | 43.83 | 44.16 / 44.23 | 45 (0.81 off) | off-45; drawn within 0.36 deg (0.34 mil over 55 mil, below noise) |
  | T2012/1 (1244.3, 148.5)-(1196.4, 194.2) | 136.35 | 136.16 / 136.13 | 135 (1.15 off) | off-45; drawn within 0.2 deg (0.23 mil over the run) |

  Controls: horizontals T2011/1 -0.15 / -0.09, T2011/5 -0.05 / +0.10; vertical T2012/2 90.17 / 90.05; thin 45-deg
  runs T2006/7 44.85, T2001/1 135.14, T2001/5 -45.10 / -45.58 (scratched). The cuts along the drawn lines agree: no
  trend along T2011/2 (+0.01 .. -0.02) or T2012/1 (+0.13 .. -0.01), a +0.4 trend on T2011/4 (the 0.36 deg). Keep
  the drawn angles.

## 3. Width

All thin tracks `w 3`, raw means 3.25-3.73 (design 2.75-3.23), single readings 2.57-4.53 (scratches and grinding
bands); no trace clearly wider or narrower along its run: T2001 3.68, T2002 3.73, T2003 3.36, T2004 3.40, T2005 3.25,
T2006 3.36, T2007 3.37, T2008 3.25, T2009 3.48, T2010 3.46. Wide `w 9`: T2011 raw 9.30 (8.70-10.02; design 8.80),
T2012 raw 9.56 (9.36-9.72; design 9.06). All classes right.

## 4. Ends and joins

- trackcheck (shared build): `11 groups joined, 0 open, 2 not drawn yet, 0 extra joins, 0 loose` -- the photo agrees
  (the two not-drawn groups are the pour and the island).
- Ends (every end at the via / pad the photo shows the trace entering): T2001 TH2.1 -> VW001; T2002 VW024 -> VCW026;
  T2003 VCW010 -> VCW037; T2004 VCW013 -> VCW036; T2005 VCW008 -> VCE032; T2006 VCW009 -> VCE033; T2007 VCE023 ->
  T2006/8 at (835.63, 325.64) (a T on the photo, crop `t_820_350.png`); T2008 VCE009 -> VCE035; T2009 VCW004 ->
  VCE027; T2010 VCE007 -> VCE011; T2011 VCE015 -> VE028; T2012 VE009 -> VE022. All ends are at the via centre or
  on the trace's own axis within 0.5 of it (T2005 at VCW008 0.49, T2010 at VCE007 0.3): inside the 5.5 / 4.6 join
  limits. No dead ends, no trace leaving a pour on this layer.

## 5. Clearance

DRC: no In2.Cu clearance item. Tightest photo gaps seen near the drawn tracks (`cut --dark`):

| Place | Between | Photo raw | Design | Drawing |
|---|---|---|---|---|
| (756-758, 63.5) | DBGEN T2009/2 and VCE002's pad / the island (zones) | 4.54-4.71 | 5.04-5.21 | island not drawn yet; DBGEN on its line (cuts +0.10 / -0.01 at x 751-759) |
| (1204, 213-215) | VIN T2012/2 and VE016's barrel (no pad) | 4.97-5.00 | 5.47-5.50 | 7.7 track edge to VE016's hole |
| (846.7-850, 436) | TMS T2008/8 and VCE033's pad (RESET_N) | 5.00-5.83 | 5.50-6.33 | 5.64 |
| (683.1, 215-260) | SPIFI_CS T2004/3 and SPIFI_MISO T2003/4 (closest trace pair) | 7.34-7.61 | 7.84-8.11 | 7.95 |
| traces to the main pour | e.g. T2001/4 at (325.5, 272-283), T2002/3 at (505-514, 315.5) | 5.2-6.8 | 5.7-7.3 | pour not drawn yet |

The drawn gaps match the photo's within 0.15-0.3 where both sides are drawn. For the zones step: the DBGEN-to-VCE002
spot (design ~5.1) and the pour edges at ~5.7 design are closer than a 7.3 pour-to-track rule would leave.

## ok notes (no change)

1. T2011/2, T2011/4, T2012/1 off-45 as on the photo (section 2 table).
2. T2004/4 jog at y ~391 is on the photo.
3. T2007/2 jog at x ~901-905 is on the photo.
4. T2006/1: the -0.58 batch reading was the flare at VCW009; clean re-cuts 0.2-0.3.
5. Long verticals T2001/4 (x 320.15) and T2004/3 (x 677.65) read a slight tilt (+-0.3-0.4 end to end, ~0.1-0.2 deg):
   photo distortion / noise, the drawn line is the mean.
6. T2009/4 top (y 92-116) 0.3-0.5 to +x over 4 cuts, T2009/2 0.2-0.45 up over x 799-831: below 0.7, no change.
7. T2001/1 ends inside TH2.1 at (454.85, 382.4), 19.1 from its centre (just inside the 41.3 drill, r 20.65); its
   axis (x+y 837.25) passes 0.25 from TH2's centre. It joins (trackcheck) and the photo's trace enters the pad's
   lower-left side there; leave as is.
8. Scratches across traces (not breaks): T2001/4 at y 370-392, T2010 at y 184-186, T2005/6 at y 248, T2003/4 at y
   204, T2001/1 at (409, 428) and (415, 422): the trace continues with the same edges on both sides.
9. The flare readings at pads (5-10 raw within ~3 mil of a pad edge; T2001/1 up to r ~40 from TH2's centre, 7.6 raw
   at (440, 397)) are teardrops, not drawn.
10. The see-through patch at (770-810, 330-380) is not In2 copper (levels above).
11. T2010's photo trace enters VCE007 / VCE011 straight on x 851.1 (cuts 851.07-851.23 at y 145-150).
12. TH2.1's In2 pad 61.23 drawn vs 61.9 raw (design 61.4): right.

## What was checked and found right

All 12 tracks / 67 segments: path (414 batched cuts every ~8 mil + ~55 hand cuts at corners, jogs, ends and odd
readings), widths (382 clean readings), every end and the T2007 branch, the three off-45 runs (6 edge fits + 8
controls), the gaps along every trace (cuts every 5 mil, both sides) and the tightest spots by hand; the whole layer
scanned for missing traces (none) and for the zones list.
