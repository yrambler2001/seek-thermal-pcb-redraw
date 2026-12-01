# Board B, B.Cu pours, box x 0-470, y 0-473: review 1 (reviewer rbw, step 6c, after C4a)

Independent review of the B.Cu pours against the B.Cu photo, frozen build `rbx` (photos and drawing only: view.py,
items.py, trackcheck.py, zonecheck.py, measure.py). Design values: a width = raw + 0.2, a gap = raw - 0.2 (B.Cu offset).
Crops (each spot a photo crop and a drawn one): `work\B\views\rbw\`.

**Result: 1 wrong, 6 doubtful (D1-D5 + the TBA009 mark), 10 ok groups; pour_gap marks: TBA024 confirmed + 4 marks
(TBA025, TBA027, a new VW011 -> C17.1 GND track, TBA009 (+2V8, doubtful)).** trackcheck (box 0 0 470 473): 13 groups joined, 0 open, 0 extra joins, 0 loose.
zonecheck (box): MISSING 12 blobs / 295 mil^2, EXTRA 92 blobs / 3914 mil^2 (picture `zc.png`); every blob over ~20 mil^2
is explained below.

## pour_gap marks

| track | segments (G) | channel measured (design) | joins kept by | pocket it removes |
|---|---|---|---|---|
| **TBA024** (test, VW009 -> C16.1) | keep `[7.0, 7.0, 7.0, null]` | vertical W 7.17 / 7.21 / 7.32, E 7.35 / 7.24 / 7.38 (y 205 / 215 / 225); diagonal 7.22-7.44 (5 cuts); mean 7.3 (n 11): 7.0 = the track rule, within noise | C16.1's W / E / S spokes (VW009 a closed ring, joined only by TBA024) | the TBA024 channels: residue 27.6 + 26.4 mil^2 (see below) |
| **TBA025** (Q1.3 -> Q1.1 area) | add a path point **(103.3, 292.35)** (the W edge of Q1.3's pocket): path `[Q1.3, [103.3, 292.35], [82.85, 292.35], [75.0, 300.2]]`, `pour_gap: [null, 7.0, null]` | S of the horizontal 6.69 / 6.95 (x 98 / 93; 9.0 raw at x 103 = Q1.3's pocket); N side: no copper at all between TBA001 and TBA025 (16.04 raw dark at x 95) | Q1.3's N / S / E spokes; the diagonal's end still runs into the Q1.1 area (null) | TBA025's channel (238) + the N band in K3's blob (~150); leaves ~50 (below) |
| **TBA027** (C3.1 -> VW029) | `pour_gap: [null, 7.0, 7.0]` **and remove ZBW01's notch** (delete the points (194.22, 387.80) (176.42, 370.00) (165.44, 370.00) (165.44, 375.88) (182.30, 392.74) (182.30, 412.10) between (194.22, 440.49) and (182.30, 440.49)) | W 7.35 / 7.56 / 7.10 (diagonal), 7.55 / 7.68 (lower vertical, y 398 / 402); E 7.16 (diagonal low), 7.02 / 7.49 (lower vertical): the drawn free edge x 194.22 is exactly 7.0 from the track, so the rule gives the same E edge | C3.1's W / E spokes (+ TBA026 -> C4.1); VW029 stays a closed ring joined by TBA027 | TBA027W (246); the notch becomes rule-made |
| **new GND track VW011 -> C17.1** (mid 7.48) | path `[VW011, [323.5, 190.38], [333.2, 190.38], C17.1]`, `pour_gap: [7.0, 7.0, null]`; VW011 -> `join: none, gap: 7.2` (as VW009) instead of the ring + N neck 9.84 | link: horizontal 6.93 / 7.19 / 7.00 / 7.27 raw at x 338 / 334 / 336 / 332 (7.13-7.47 design, the same as TBA028; centre y 190.24-190.37), flares 10.2-11.1 at VW011, 9.58 at C17.1; N channel ("the arm") 7.57 / 7.72 (x 328 / 330; 8.3-9.5 nearer the corner), S 6.87 (x 330) | VW011 -> link -> C17.1 -> TBA028 -> C5.1 -> C5.1's N neck (photo 6.03-6.71 design). On the photo C17.1 has no other spoke (N is TBA028, E / S bare) and the link touches the pour nowhere | VW011NW (198) |
| **TBA009** (+2V8, U1.1 -> VW018), doubtful | path point **(417.66, 281.0)**: `[[417.66, 266.535], [417.66, 281.0], [417.66, 287.16], VW018]`, `pour_gap: [null, 9.4, null]` | the G08 lobe between the +2V8 band and TBA009: 9.36 / 9.58 (y 276 / 280), constant from the stub (y ~270) to the band's end (y ~284) | U1.1 joins the band by the stub (the round end at (417.66, 281) nicks the stub's lower edge ~2 near U1.1; it stays >= 6 wide); TBA009 joins U1.1 and VW018 | ~100 of the lobe's 116 (a ~15 corner at (404-406, 270-277) stays) |

Notes on the marks:
- **TBA025, why null on the diagonal**: on the photo the diagonal's W edge runs on as the NW edge of the Q1.1 area (one
  straight 45-degree line); the track merges into that area at its end. A gap on the diagonal would cut ~60-80 mil^2 of
  the area's photo copper round (75, 300.2) and detach the track from it. Why the path point: the first segment runs
  through Q1.3, so a G there would cut Q1.3's N / S spokes; from (103.3, 292.35) the round end (r 11.92) stays clear of
  them (17 from the N spoke's corner). With G 7.0 the band N of the track shrinks to a ~1.8 sliver beside TBA001's 7.0
  clearance (gone if the zone's min_width is above 1.8; the photo has none).
- **TBA027**: P2 stays joined to the main body only through N1: VW029's ring keep-out (r 14.95) and H11's NPTH
  clearance (r 23.07, centres 36.4 apart) overlap by ~1.6, so no fill passes S of VW029; at the top the diagonal's round
  end at (165.445, 375.885) overlaps C3.1's pocket (bottom y 374.4), and TBA027 touches no fill on either side.
- **VW011 -> C17.1**: today VW011's N neck and the band W of C17.1 are zone fill, so the arm (VW011NW) cannot be made by
  a rule; the band is a plain short trace of constant width with channels on both sides (the user's rule "small joins
  as tracks"), the twin of TBA028. Crops `vw011_photo/drawn.png`, `vw011_zoom.png`, `c171_photo/drawn.png`.
- **TBA009 caveat**: the photo's band E edge is one straight line at x ~404 from y 228 to 283 (6.8 design from U1.2 above
  the stub, 9.5 from TBA009 below); it may be the original's straight side rather than a channel. If the user prefers,
  the lobe stays filled (listed). Crops `g08_photo/drawn.png`.

**Round ends / channel ends that come out wrong with the per-segment rule:**
- TBA024 at VW009: the E channel on the photo widens where it meets VW009's ring (no copper at (279-287, 188-197)); the
  drawn strip between the channel and TP3's clearance runs up to y ~188: EXTRA (281.1, 193.9) 27.6; and the wedge tip
  between VW009's ring and H13's clearance (287.2, 180.2) 26.4. TBA024 at C16.1 (null segment): matches (< 5 mil^2).
- TBA025: the photo's pocket E of the diagonal is 13.46 raw (13.3 design) wide, deeper than a 7.0 channel's round end at
  the bend: x 79-91, y 301.5-309.2 (~50 mil^2) stays filled.
- TBA027: at its top the photo's E channel widens into C3.1's pocket corner (9.67 raw at mid-diagonal, 14.3 at the top):
  ~15-25 mil^2 at (180-186, 372-378) stays filled (the same as with today's free edge; zonecheck 5.4).
- TBA009: the ~15 mil^2 corner above.

## Findings

### Wrong

**W1. U1.2's GND pocket keep-out cuts the +2V8 band** (402, 229-257). The pad pocket of U1.2 (relief JBW019, no net)
also clips ZBW05 (+2V8): the band's E edge is drawn at x 400.71 (9.84 from U1.2's land) instead of the zone-to-pad rule's
402.68 (7.87). Photo: band edge x 404.1, gap to U1.2 6.99 raw = 6.79 design (cut y 241) (known place "U1.2 to the band
7.34" covers ~0.5 of it). zonecheck MISSING (402.6, 242.6) 85.1 mil^2, 3.5 thick: ~55 of it is the keep-out. **Change:**
give U1.2's pocket a W spoke covering its whole W side (as VW012's 37.5 spoke), or clip the keep-out to x >= 410.55, so
only the 7.87 rule cuts the band (no GND fill exists W of U1.2). Crop `band_u12.png`.

### Doubtful

**D1. B.Cu via relief gap 11.0 reads ~10.2 in this box.** Radial cuts through the middle of 7 gap pieces: VW033 NW / NE
10.08 / 10.09 raw, VW004 NW / SW 10.39 / 10.39, VW002 SW 10.60, VW014 SE 10.45, VW012 NE 10.56 -> 9.88-10.40 design, mean
10.17. The drawn 11.0 pieces leave a ~0.6-1.1 rim of photo copper round each piece (visible on `vw033_drawn.png`,
`j4_drawn.png`, `vw012_drawn.png`; zonecheck's 1-mil tolerance hides it). The same method reads the pad pocket right
(C15.2 9.88 vs 9.84) and the closed rings right (below). **Suggestion:** re-check the standard against the survey;
0.26 mm = 10.24 would fit these. (A standard: the orchestrator's call.)

**D2. J3.1's pocket** reads 10.66 / 10.97 design on its SE side (cuts at (63.3, 82.6) / (90.2, 55.7), across the oval) vs
9.84 drawn; EXTRA slivers along it: (102.9, 70.1) 39.1, (77.6, 95.4) 31.4, (47.7, 106.8) 30.6 (1.4-3.0 thick, ~100 mil^2
together). **Suggestion:** J3.1's pocket gap ~10.8 (or the via value 11.0 / D1's, J3 carries VW003) after one more spot.
Crop `j3.png`.

**D3. VW007's W-half relief** (170.7, 151.0): the half relief is right, but the photo's NW / SW gap pieces run past the
via's N / S points to tips at (175, 142) / (176, 161); the drawn pieces stop at x ~167.8 (the N / S spokes' W edges):
EXTRA (170.9, 162.0) 37.2 + (169.8, 140.7) 19.0; MISSING (164.7, 135.6) 18.5 + (165.3, 167.5) 6.9 where the photo's
piece is narrower (~8.4 gap at its NNW). **Suggestion:** spokes [W, E 37.5] without N / S (the pieces then end at x
170.7: about half of the tips' EXTRA goes); the rest is shape the standard relief cannot make. Crops
`vw007_photo/drawn.png`.

**D4. westg03 strip x 389-401, W edge** (388-391, 291-370): photo gap from TBA019 (CAM_VCC16, x 376.81) 8.67 / 8.74 raw =
8.47 / 8.54 design (y 315 / 325; 10.1 raw at y 340 by VW023) vs the track rule 7.0: EXTRA (388.8, 318.8) 114.3 (3.2
thick) + (389.0, 362.7) 38.6 below VW023. No rule change (one rule per type): **a new known place.** Crop `strip389.png`.

**D5. The pour edge N of U1.3** (436-478, 226): the photo has one straight edge at y ~226.4 raw from VW012's SE relief
piece to x ~478 (gap to U1.3 8.42 / 9.19 / 9.47 raw at x 458 / 450 / 465; 11.3 raw over TBA021 at x 475). The rules leave
a tip W of U1.3 between VW012's SE piece and U1.3's corner arc, (443.1, 228.8) 44.0 (new, in this box), and, just E of
the box line, (476.7, 226.9) 48.0 (TBA021's 7.0 instead of the straight edge; rbc's box). No traced edge (the user's
rule): **a new known place / pocket without a cause, stays filled.** Crops `u15_photo/drawn.png`, `e476.png`.

(TBA009's mark above is the sixth doubtful item.)

### Pockets without a cause in this box (the user's 2a)

| pocket | verdict |
|---|---|
| TBA024 channels | made by the test (ok) |
| K3 (left band round VW017 / H7 / H8, 776.8 + 64.6 N of VW017) | VW017: closed ring (drawn 7.2: ok); the band N of TBA025's horizontal and the part at its bend: by TBA025's mark; **the rest stays filled** (no track or via in it) |
| TBA025's channel (238.1) | TBA025 mark |
| Q1W (369.4) | **stays filled**: the Q1.1 -> VW021 copper beside it is an 11.0-11.35 raw wide pour piece (cuts y 319 / 322), not a track; no via in the pocket |
| TBA027W (245.6) | TBA027 mark (+ the notch by the rule) |
| P2ARC (206.8) | **stays filled**: a curved dark band from C15.2's NW pocket corner to W of VW030; it does not touch VW030 (light at x 214-217 between); no track |
| VW011NW (198.0) | the new VW011 -> C17.1 track's N channel (mark) |
| VW012W (275.4) | **stays filled**: not a ring round VW012 but a region W of it (C17.2 / TBA006 / the +2V8 band round it, its E side a straight line x ~414 tangent to VW012's ring) |
| G08 lobe S of the stub (115.7) | TBA009 mark (doubtful) |
| G08 notch above the stub (65.9) | **stays filled**: U1.2 (GND) to the +2V8 stub 11.45 raw (other net, no own track) |
| G08 R2 land gaps (35.9 / 35.1 / 32.1) | **stay filled** |
| K1NW (59.9) | **stays filled** (a tongue between TP4's and TBA014's clearances, no track / via) |

**New places not on the lists** (each with a crop): W1 (85, `band_u12.png`); D4 (114.3 + 38.6, `strip389.png`); D5
(44.0 + 48.0, `u15_*.png`, `e476.png`); D2 (J3, ~100, `j3.png`); land-corner bumps of the R28 / C28 kind (two land
corners' clearance arcs leave a cusp where the photo's edge is straight): (190.2, 338.1) 37.2 C4.2 / C3.2 beside N1
(`n1_drawn.png`), (406.0, 172.9) 32.9 C5.2 / C17.2 (`c52c172.png`), (223.6, 306.3) 28.1 C4.2 / C16.2 -> add to the known
land-corner list, no change; H11's NE clearance ~1.4 wider than 8.3 at (222.5, 433.9) (r 24.5 raw vs 23.17 N): EXTRA
(221.3, 433.7) 26.8, minor.

### Checked and found right (ok)

1. **Joins** (trackcheck: 13 groups joined, no extra join, nothing loose); on crops: VW030, VW031, VW021, VW028, VW003 (in
   J3) solid; C15.2's four spokes 6.27 / 6.44 / 5.79 / 5.95 design, its pocket 9.88; C16.1's W / E / S spokes; VW014's E
   / S spokes; VW002's S neck, VW004's N / W spokes; J4 / J5 joins; C5.1's N neck (photo 6.03-6.71 design, drawn ~6.9:
   its E side is the free channel line).
2. **Closed rings**: VW009 6.81 / 7.07 / 6.83 / 7.13 design (W / N / NW / NE), VW029 6.93 / 7.07 (W / E) vs 7.2. **VW017**:
   the photo has no ring edge; the whole K3 band is bare and the nearest photo copper is ~20 from its centre (levels 72-80
   at (37, 286), (40, 278), (36, 296) = laminate). So "240 + 190 mil^2 of photo copper undrawn at 11.0" does not hold:
   neither 7.2 nor 11.0 (r 18.75) cuts any photo copper; keep 7.2 like the other closed rings.
3. **VW012** half relief right: NE / SE pieces with an E spoke between (6.09 design), N / S solid, W touching the bare
   VW012W area. **VW033** N / E / W spokes right: NW / NE pieces only, the S half solid to the bottom side; N spoke 6.02.
4. **N1** strip: photo 3.59 / 3.74 / 3.99 / 3.66 design (y 310 / 330 / 345 / 365), drawn 3.96, joins C15.2 / VW030 / VW031
   (with today's notch P2 joins only through it).
5. **Free channel x 355.4 / 387.4**: photo 355.5-355.8 / 387.5-387.6 design (y 40 / 80 / 120).
6. **Sides**: left 30.4-30.5 design (y 150-165; elsewhere H4 / H7 / H8 hold the edge) vs 30.7; top 22.85 (x 225-252, 6
   spots), 22.99 (x 305-352, rms 0.10) vs 23.1 (J4's top 21.1-22.0: known); bottom 439.96 (x 150-175), 440.93 (x
   295-300), 440.24-440.45 (x 390-470) vs 440.49: scatter +-0.5, no consistent offset.
7. **TL arc** R 131: radial edges 131.04 / 131.33 / 131.35 / 131.41 design at 8 / 20 / 70 / 82 deg (32-58 deg run into
   J3's pocket). **BL arc** R 97.4: only ~9 mil of it shows between H9 and H10: 98.2 / 97.3 (70 / 72 deg).
8. **Rings / holes**: FID4 8.65, H1 (S) 8.59 vs 8.27; H11 N r 23.17 vs 23.07; H4 known.
9. Lower westg03 round VW026 / VW027 / TBB013, TH2's arc, the J5 piece (ZBW02, its N pocket and E-end join): right on
   crops; westg03 E of the box to x 560: zonecheck 8 / 20 mil^2 only.
10. Known places seen and left: H4's ring (75.5, 178.3) 105.6; R28 / C28 land corners (124.3, 208.8) 51.9, (125.8,
    179.5) 40.2, (122.6, 137.5) 21.7, (122.0, 170.7) 20.8; C7.2's W pocket corners (398.3, 363.0) 22.3 / (398.3, 338.0)
    22.1; U1.2 to the band (part of W1).
