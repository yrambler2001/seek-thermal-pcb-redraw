# S304_full_27 step 6 (S3c): review of the pours, areas, reliefs, teardrops, keep-outs and the In1 plane -- reviewer r3c27 (2026-12-02)

Independent review of the frozen build `s3c` against the photos (F.Cu = 4_Top_No_Shutter read through the blue mask,
B.Cu = the sanded component side, In1 over the X-ray pose C). I saw only the photos, the drawing (`view.py`, `items.py`,
`zonecheck.py`, `trackcheck.py`, `innercheck.py` with `--work s3c`), `measure.py`, the width survey's section 4
(numbers only), `nets.yaml` and the build's own files (`.kicad_pcb` / `.kicad_dru` / `readback.json` / `drc.json`: rule
values, zone and teardrop settings). My helper scripts only batch `measure.py` at points / rays I chose and do
arithmetic on the drawn geometry (teardrop chords, corner radii). Crops: `work/S304_full_27/views/r3c27/`. All numbers
in mil; B.Cu raw = design (offset 0); F.Cu judged on `--fill` crops against the highlight lines (the board's reading
rule), since `zonecheck` does not work on the masked face.

## Summary

| Class | F.Cu | B.Cu | In1 |
|---|---|---|---|
| wrong | 0 | 2 (W1 the CAM_VCC2 exit from C7.2, W2 the rect-land teardrop class for the wide tracks) | 0 |
| doubtful | 0 | 1 (D2 a dead-end GND finger under C7.1, below min width) | 1 (D1 the middle P3-side via column) |
| ok | pour outline, pull-backs, corners, clearances, U3.1 relief, die zone, via teardrops | pull-backs, corners, the four rules, every relief, comb, GND piece, necks, islands, via teardrops, thin rect-land teardrops | plane, anti-pads, joins, channels, ZJ02 cleared field, holes; In2 no pour |

- **DRC** (71 clearance, 3 isolated_copper, 0 unconnected): **no clearance item involves a zone** (all 71 are
  via / track / pad pairs: the trimmed rings and square land corners, step 8). The 3 isolated_copper warnings are the
  no-net islands ZB06 / ZB07 / ZB08, as the photo has them.
- **trackcheck F.Cu**: 17 joined, 1 EXTRA JOIN = the supposed die pour ZF02 joining U3.18 / U3.20 (reading groups iso21 /
  iso22) to the pour F1: that is the S2 answer 3a (ground under the die, inferred), not a mistake. **B.Cu**: 42 joined,
  3 loose = the three no-net islands (as read). **innercheck**: 11 numbers joined, 0 open / extra; the "same-net" line
  (25 unnumbered GND grid vias with number 1) is the plane: on the X-ray every one of them is a white dot with no dark
  anti-pad ring (joined), V002 / V003 / V054-V058 too.

## Wrong

### W1 -- B.Cu, CAM_VCC2 (track TB003, w 4.33): the trace leaves C7.2 straight down at x 257.95 first, not on its diagonal

The drafter's point, measured. The drawing runs the diagonal x + y = 485.38 from (268.79, 216.59) inside C7.2 to
(240.64, 244.74) -> V015, so it leaves C7.2's bottom edge (y 220.17) at x ~265, near the land's bottom-right corner.
The photo (crop `B_c72_v015_bare.png`) shows the trace leave the land's bottom edge as a **vertical leg**, then turn
45 deg onto the same diagonal; the region right of the leg (x 260-268, y 220-227) is bare laminate.

- `measure.py cut B.Cu 258 Y --angle 0` at y 222 / 223 / 224 / 225 / 226: centres 258.06 / 257.93 / 257.98 / 257.92 /
  257.81 (mean **257.94**), widths 4.28 / 4.15 / 3.90 / 4.17 / 4.36 (the mid class). (Not x 256.5: the leg's left
  edge is at ~255.8.) The C6.2 -> C7.2 trace above (TB002) reads 258.16 / 258.30 / 258.46 / 258.10 at y 188-194: the
  same axis within 0.3.
- The diagonal: `cut --angle 45` at (256,229) (254,231) (252,233) (250,235) (248,237): x + y = 485.26 / 485.44 /
  485.41 / 485.35 / 485.29 (mean 485.35; drawn 485.38: right), widths 4.15-4.34. The leg and the diagonal meet at
  y = 485.38 - 257.95 = **227.43**.
- zonecheck lists exactly this: EXTRA (265.0, 221.7) 52.8 mil^2 (the drawn diagonal over laminate) and MISSING
  (258.0, 222.5) 15.2 mil^2 (the leg).

**Change**: TB003 path `[(257.95, 208.97) inside C7.2, (257.95, 227.43), (240.64, 244.74), V015]` (keep w 4.33 and the
last stub to V015; the diagonal segment is exactly 45 deg: dx = -17.31, dy = +17.31). Nothing else moves: the leg is
>= 19 mil from V012 / V018, and the freed area right of it stays bare (C7.2's, V012's and the leg's pour clearances
close it), as on the photo.

### W2 -- B.Cu, teardrop class of rect lands: no flare where a supply (5.51) or mid (4.33) track leaves a land

The rect-land class (best length ratio 1, max length 0.0635 mm, best width ratio 1, max width 0.1778 mm, curved) gives
the thin tracks about the photo's flare, but for the wider tracks KiCad's flare stays inside the land: the drawn
chord 0.5 mil outside the land edge is the bare track width. The photo shows a short flare at every such junction.
Widths across the track at 0.5 / 1 / 2 mil from the land edge (my `tdcmp` script: drawn = chord of tracks + lands +
teardrop zones; photo = `measure.py width B.Cu X Y --angle A --len 12` at the same points):

| junction | drawn 0.5 / 1 / 2 | photo 0.5 / 1 / 2 |
|---|---|---|
| R2.6 bottom (TB004, 5.51) | 5.51 / 5.51 / 5.51 | 7.54 / 6.55 / 5.34 |
| R2.7 bottom (TB001, 5.51) | 5.51 / 5.72 / (bend) | 7.29 / 6.34 / 5.69 |
| C5.2 right (TB005, 5.51) | 5.51 / 5.51 / 5.51 | 7.28 / 6.17 / 5.42 |
| C2.1 bottom (TB042, 5.51) | 5.51 / 5.51 / 5.51 | 6.62 / 5.92 / 5.81 |
| C6.2 bottom (TB002, 4.33) | 4.75 / 4.38 / 4.33 | 7.14 / 5.09 / 4.50 |
| C7.2 top (TB002, 4.33) | 4.75 / 4.38 / 4.33 | 6.82 / 5.37 / 4.60 |
| thin tracks, 10 rect junctions (L3.1-L3.5, U1.1, U1.2, U2.1, P3.15, R1.1 / R1.2), means | 4.54 / 3.96 / 3.57 | 4.99 / 4.07 / 3.59 |

So the thin class is right (only +0.45 at 0.5 mil); the wide ones miss a flare of about +1.7 / +0.75 (5.51) and
+2.6 / +0.9 (4.33) at 0.5 / 1 mil. Small (a 1-2 mil fillet), but it is the class, at six junctions.

**Change**: a second rect-land class for the lands where a 5.51 or 4.33 track leaves straight out of a side -- R2.6,
R2.7 (bottom), C5.2 (right), C2.1 (bottom), C6.2 (bottom), C7.2 (top, and the new bottom exit of W1) -- with a larger
flare, e.g. max width 0.254 mm and max length 0.1016 mm (ratios 1 / 1, curved), then check with cuts at 0.5 / 1 / 2
mil from the land edge against the photo means: 5.51 tracks **7.2 / 6.25 / 5.55**, 4.33 tracks **7.0 / 5.2 / 4.55**.
Leave the thin rect class and the via class as they are. (R2.5's diagonal exit at the land corner reads no flare on
the photo, 5.45 at 0.5 mil: leave it.)

## Doubtful

### D1 -- In1, the middle P3-side via column V023 / V028 / V031 / V036 / V043 / V050 / V059 (x ~459-470, y 289-502)

The drawing gives these vias separate anti-pads (r 15, `plane_via_hole_In1` 12.0), so 2.8-9 mil plane bridges cross the
column between them (V023-V028 4.6, V028-V031 3.2, V031-V036 2.8, V036-V043 6.5, V043-V050 9.0, V050-V059 6.6). On the
X-ray the column reads as **one continuous black band**, like the right column that the drawing clears as one area
(ZJ02) -- the S3b note "the middle and right P3 via columns one cleared area on In1" (crops `x_midcol_bare.png`,
`x_midcol_fill.png`). `measure.py level XRay` at the gap centres (r 1): 1.9 / 2.0 / 14.9 / 7.2 / **81.5** / 10.0 (black
is ~2-15, one copper layer or none; F + In1 or F + B read ~40-80 elsewhere, e.g. the x01 channel 38.6). Only the
V043-V050 gap shows a grey line (y ~443-447, X-ray 43-134 across x 462-474). At the V031-V036 gap the F photo shows
pour copper (the teal tongue between the clearance arcs, x 467-478, y 372-375, crop `F_midgap.png`) and B.Cu has copper
at x 456-466 (`level` 227-241), yet the X-ray reads 14.9 at (466, 373.7): In1 is most likely cleared there.
But In1 is supposed and the oblique X-ray blurs thin bridges, so I cannot call it.
**Suggested change (if the orchestrator reads the note that way)**: an In1 keep-out (no-net rule area, no copperpour,
as ZJ02) along the column joining the anti-pads V023 -> V043 and V050 -> V059, ~10-12 wide on the via centres (the
black band between the discs is 8-16 wide, centred on the column); keep the V043-V050 bridge (the X-ray's grey line).

### D2 -- B.Cu, a dead-end GND finger below C7.1's SE corner (x 237-244.5, y 226-230), not drawn

The photo has a small pour finger running east under C7.1's relief pocket toward C7.2 (crop `B_c71se.png`): copper
at x 238 y 227.3-230.0, x 241 y 225.9-229.7, x 243.5 y 226.1-228.8 (`cut --angle 90`), tip at x ~244.5 (6.8 from
C7.2, the pad rule). zonecheck: MISSING (240.2, 228.2) 22 mil^2. It joins the pour only through a ~2.7 neck at x
~236-238 (between the relief pocket and V015's clearance; drawn ~2.1), below ZB01's min width 3, so the fill drops it
whatever the pocket shape. It carries nothing. Leave it (or, if wanted, a small GND zone at the photo shape with a
lower min width); listed so it is not lost. The drawn relief pocket's SE corner is ~1 mil deeper than the photo's
there (at x 238: drawn 228.4, photo 227.3).

## Checked and found right

**F.Cu (masked; `--fill` crops against the highlight lines)**
- Pull-backs (ZF01): top 10.7, right 10.6, bottom 9.8, left 8.3 = the survey's copper-side lines. Right edge profile
  (`edges` at y 150 / 300 / 500 / 600): the copper-side highlight 628.6-631.5, the laminate-side one 633.2-635.6; the
  drawn 630.8 lies in the copper-side band. Corners (rays from the corner centres, drawn r vs the copper-side highlight
  band): TL 225 deg 69.2 in 67.5-69.9, BL 135 deg 69.1 in 68.5-70.9, TR 285 deg 67.2 in 66.3-68.1, BR 45 / 75 deg
  67.0 / 67.6 in 66.0-68.1 / 66.9-68.8: the same convention as the sides (the photo is cut at the corners).
- Not copper: the semicircular mark at the right edge (x 597-630, y 379-421) and the line at x ~593 (crops
  `F_rnotch_bare.png`, `F_right_bare.png`): marks on the mask, the pour texture runs on under them. TH2's west tab
  (x 360-370, y 114-121; `F_th2w_bare.png`): ragged, brighter than copper; the drawing has the full clearance ring, as
  read.
- The fan-out cleared region, V001, the right via column and the group (incl. the narrow finger between V041's and
  V048's clearances), V014's channel along y 230.5, the die-right column V023-V059: the drawn pour edge follows the
  outer side of the pour's highlight band everywhere (crops `F_fan_l.png`, `F_v001.png`, `F_rcol.png`, `F_v014.png`,
  `F_dieR.png`); TH1 / TH2 clearances (r 37.3) on the photo's pour edge (x 366 at TH2's west side).
- U3.1 relief (JF01): one W spoke 6.3 (photo ~7 between the pocket highlights, y ~268.8-276), pocket 8.65-8.66 on the
  photo's pocket lines. GND vias solid (grid, V002, V003, V054-V058); H3-H5 lands solid.
- Die zone ZF02 (supposed): cleared 6.8 from the other-net bond lands (fill from y ~286.6) and from the die-right vias;
  joins U3.1 / U3.18 / U3.20 with their supposed tails. Plausible.
- Teardrops: via junctions look like the photo's small flares (fan-out crops). Bond lands: the photo's traces run
  straight to the mask window edge (y ~263) with at most a slight widening in the last mil; the drawn bond-land flares
  lie at y 262-265, where the photo already shows the bare land (the window edge is 2 above the drawn land top 265.07,
  a land-length matter for step 8): no change.

**B.Cu**
- Pull-backs (`edgeline`): top 9.99 (drawn 10.0), bottom 715.76 (715.75), left 8.53 (8.70), right 632.55 (632.55).
  Corners (rays every 10 deg, photo / drawn mean r): TL 67.57 / 67.86, TR 69.25 / 69.22, BR 69.92 / 69.84,
  BL 68.56 / 68.82.
- Rules (photo gaps, design = raw): pour - track 7.00 / 6.78 / 6.39 / 6.79 / 6.56 (bottom bus), 6.95 / 7.01 / 6.78
  (fan's left side), 7.14 / 7.01 / 6.79 (DATA4 at y 522.5): mean 6.84 (rule 6.85). Pour - pad: P3 right ends 11 spots
  mean 6.97 and the pour edge line 619.68 (drawn 619.55), L3 7.14 / 6.46, R1 6.79 / 7.42 / 7.43 / 6.45 / 6.72, TH1 /
  TH2 pour edge r 36.9-38.6 (drawn 37.65) (rule 7.1). Pour - via: pour edge 15.58 / 14.05 / 15.49 / 15.22 from the via
  centre (V015, V014; drawn 15.0); island - V019 7.20 / 7.20 / 7.21 from the photo ring. Pour - zone (around the +2V8
  comb): 6.86 / 6.95 / 7.67 (rule 6.85).
- Reliefs: C6.1 W + N spokes, C7.1 W + S, C2.2 N + E, C1.2 E, each 6.30 wide in 8.66 pockets, on the photo's pockets
  (crops `B_rel_*.png`); P3.2 / P3.7 / P3.MP / P3.24 solid (land ends merge with the pour at full width); C4.1 / C5.1
  solid through the GND piece; vias solid; H3-H5 solid.
- Areas: the +2V8 comb ZB02 (bar, 45-deg corners, slot widths photo 10.0-10.3 vs drawn 10.1-10.35; slot tops differ by
  up to 1.7 at one or two spots: faint), V001 solid in the bar; the GND piece ZB03 (C5.1 neck 7.40 vs 7.5, joins C4.1);
  the V017 - C1.1 neck ZB04; the V058 / P3.24 / P3.MP island; the no-net islands ZB06 / ZB07 / ZB08 (shapes as the
  photo; zonecheck shows only edge slivers). The remaining zonecheck blobs are the P3 lands drawn ~1.5-2.5 high and
  long, the trimmed via rings, the H3 / H4 bores (not round) and the TH1 / TH2 ring registration: none is a zone.
- Teardrops (`tdcmp`, 0.5 / 1 / 2 mil from the ring): 13 thin via junctions, photo means 4.94 / 4.33 / 3.70 vs drawn
  4.98 / 4.42 / 3.74; the wide-track vias V015 / V017 / V019 / V049 agree within ~0.5. KiCad drew no teardrop at V012
  (photo none either) and V005 (photo +1.1 / +0.7 at 0.5 / 1 mil): accepted.

**In1 (over the X-ray, pose C)**
- Plane = the B.Cu outline; the X-ray's copper envelope edge reads 7.6 / 7.8 / ~9.2 / 9.6 (left / right / top /
  bottom), the union of all layers on an oblique view: the layers cannot be separated, the drawing is plausible.
- Anti-pads (r 15) at the fan vias, V014, V001 (+2V8, r 14.5), V059 etc. match the X-ray's black discs (horizontal
  extents 14.5-17.4, elongated by the obliqueness); TH1 / TH2 anti-pads (r 37.6) on the X-ray's dark rings; the x01 /
  x02 / FLAG+ channels follow the X-ray's strips; ZJ02 matches the black field x ~520-580, y 285-470; H3-H5 joined.
- In2 has no pour (only its tracks and their via teardrops).
