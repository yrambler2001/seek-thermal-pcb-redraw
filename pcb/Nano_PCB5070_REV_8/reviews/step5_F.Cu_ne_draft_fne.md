# Board D step 5, F.Cu ne: drafter fne's report (2026-11-24; saved by the orchestrator)

File `D/decisions/tracks/F.Cu/ne.yaml`, 21 entries TFN001-TFN021. All 20 owned groups drawn as plain tracks; trackcheck
20 joined, 0 extra joins, 0 loose. Nothing of g01 (pour) drawn.

## Drawn (raw widths; F.Cu offset 0)

- **Long thin traces `w: 3.5`:** g30 U2.D8 -> VU002 (TFN001, 2.6-4.1), g31 U2.G10 -> L5.5 (TFN002, 2.8-3.9), g32
  U2.G9 -> L5.8 (TFN003, 3.1-3.9), g02 as U2.H2 -> VL021 (TFN004) and VL021 -> J1.1 (TFN005): the doubted VL021-J1.1
  link is continuous, narrowest 3.2 at (524, 444.6).
- **L5 links:** g103 VU017 -> L5.4 thin (TFN016, neck 2.87-3.7), g106 L5.2 -> VU047 thin (TFN019, 3.3-3.8), g107 VU021
  -> L5.6 thin (TFN020, 3.2-3.8), g108 VU035 -> L5.7 thin (TFN021, narrowest 3.96), g104 L5.3-VU029 wide `w: 9.4`
  (TFN017, 9.0-10.2), g105 L5.1-VU037 wide (TFN018, 11.2-11.6).
- **Islands g83-g85, g92-g98:** each holds only its land, via ring and the link between them: the link is the track,
  no island copper left for zones. Wide `w: 9.4`: C22.1-VU064 (9.4 in the 5.7-mil gap), C9.1-VU072 (10.6), C10.1-VL008
  (10.7), J1.3, J1.5, J1.7, J1.9, J1.10 (waists 12-16). J1.2-VL022 is a thin trace (3.4-3.7) -> `w: 3.5`. J1.4-VL031 mid
  `w: 7.4` (narrowest 6.7).

## g01 parts judged zones

- Diagonal neck (575, 120)-(569, 136), 2.7-3.3 wide: curved pour between two clearances; with the right-edge strip the
  only joins of the top-right pour piece; at the pour minimum 3: the zones step must keep it.
- Right-edge strip x 618-628: width varies 4.5-12 (narrows beside the VU029 / VU037 clearances).
- Line y 243.5 above VU055: hourglass 3.0-3.9 following VU055's clearance arc.
- Band y 394-399 under C10.2 and the finger y 449-454 below the J1.1 link: follow the J1 island clearance arcs.
- C22.2, C9.2, C10.2: thermal spokes.
- L5 centre band x 563-573: 8.4-9.2 wide at y 145-185, 3.9-4.4 at y 190-225, edges follow clearances.
- No other plain GND trace in the area.

## Unsure

- J1.4-VL031 at (604.2, 489.3): narrowest 6.7, just above the thin / mid border 6.5 -> drawn mid.
- Links where the via ring overlaps the land (J1.3, J1.5, J1.7, J1.9, J1.10, L5.1): drawn copper already joins them;
  wide links drawn so the teardrops give the photo's 12-16 waists (as board A's solid links).
- J1 links drawn centre to centre, 4.5-10.6 deg off 45 (wholly in the flare; the photo's waist is centred on that
  line): the only five off-45 notes, intended.
- Photo tighter than the drawing: g30 vs ball U2.E9 at (301.4, 145.1) photo 3.54, drawn 4.35 (the ball reads ~0.8
  large); g106 vs L5.1's land at (577.7, 213.3) photo 3.17, drawn 4.44 (the land's west end reads ~1.3 wider: parts).
- g32 vs ball U2.K10 at (466.6, 110): 3.4 from a light speck; probably ~4.8.

## Checks

- `draw.py D --work fne --drc`: no PROBLEM line; readback 0 differences.
- DRC: 17 clearance pairs of these tracks at 4.06-4.88 drawn (U2 balls, vias, the L5.1 land, each other); photo gaps
  3.2-5.9 at the same spots (where wider: via rings read 0.3-1.0 small on the photo). No centreline moved: the
  original's tight spacing, for step 8.
- trackcheck (20 groups): all joined, 0 open, 0 extra, 0 loose; area box: only g01 open (pour).
