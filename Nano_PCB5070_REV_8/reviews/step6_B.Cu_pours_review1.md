# Board D step 6c: B.Cu pours, independent review 1 (reviewer `rdb`)

Judged from the photo (3BottomNoMask) and the shared build `work\D` only (`view.py --overlay auto --fill`, `items.py`,
`trackcheck.py`, `zonecheck.py`, `measure.py`); no zone / join / rule / track decision file, step-6 report or board-A file
opened. Every number below is a `measure.py` reading at a point I chose: `edges` along short horizontal / vertical lines
(written "h Y: ..." / "v X: ..." = the edge positions crossed; batched by `scratchpad\rdb\ed.py`), `cut` / `cut --dark`
profiles, `edgeline`, and `edges` along rays from a via / arc centre (`scratchpad\rdb\radial.py`). Copper is light on this
photo. Crops: `work\D\views\rdb\b_*.png` (left bare photo, right drawing filled). B.Cu reading offset 0.

**Result in short:** connectivity is right everywhere (`trackcheck D B.Cu`: 72 / 72 groups joined, 0 open, 0 extra joins;
the 2 `loose` pieces are the no-net islands ZB02 / ZB03, as decided). Edges, corners, notches, steps, shoulders and the
tongue are within ~0.5 mil of the photo. Eight places differ from the photo by more than noise (W1-W9 below; W1-W4 show
at 1x), mostly free pour edges that the drawing leaves to the 7.7 / relief rules where the photo's edge runs elsewhere.

## Findings

### W1 (wrong) U5.4's E relief: the pocket below the E spoke is drawn ~5.4 too deep, (295-307, 141-156)

- Photo (`b_u54.png`, `b_u54w.png`): U5.4 joins the island solid on its whole S side; on its E end there is a notch above
  the E spoke and a closed pocket below it. Pocket: v 300: 141.7-151.0, v 302: 141.4-150.9, v 304: 141.4-150.5, v 306:
  141.8-148.8; h 144: 298.7-306.9, h 146: 297.9-306.9, h 148: 295.3-306.6, h 150: 295.8-305.1. So the pocket is x ~296-306.9,
  y 141.4-151.0, bottom-right corner rounded (r ~3); copper below y 151. E spoke y 134.9-141.7 / 135.2-141.4 / 135.6-141.4
  (x 300 / 302 / 304), ~6.4 wide; top notch x 297.7-308.4 (h 130), 297.7-307.5 (h 132): both as drawn.
- Drawing: the relief keep-out below the E spoke runs x 295-307.32, y 141.4-**156.35** (9.0 below the land bottom 147.35,
  r 9 corner). zonecheck MISSING (300.6, 153.1) 52.7 mil^2, thick 5.5 (the largest MISSING blob on the layer).
- Fix: in U5.4's join, end the pocket below the E spoke at y ~151.0 (3.6 below the land bottom), right side ~306.9, a small
  rounded bottom-right corner; the rest of U5.4's relief stays.

### W2 (wrong) U1.5 (EP) gets a W spoke to the pour that the photo does not have, (514-522.5, 691-695)

- Photo (`b_u15w.png`, `b_u15.png`): a continuous dark gap between the left pour and U1.5's W tip: h 689: 514.8-526.7,
  h 691: 515.1-525.0, h 693: 515.0-524.3, h 695: 514.8-525.1, h 697: 515.3-526.5 (9.3-11.9 wide). U1.5 is joined only by
  the ~4 neck to U1.2 at its NE edge (drawn as TBS026); its N, E and S tips are isolated too (h 690: dark 551.9-562.5 at
  the E tip).
- Drawing: ZB01's fill piece of the lower-right pour carries a thermal spoke from x ~514 to the W tip (fill points
  (515-522.7, 691.0-695)); zonecheck EXTRA (519.2, 693.3) 39.2 mil^2, thick 4.5. (Same group g02, so no extra join, but a
  join the photo lacks.)
- Fix: U1.5 on B.Cu: no zone connection (join none / no spokes); it stays joined through TBS026.

### W3 (wrong) the GND strip under R4.2 toward VL037 is missing, (466-480, 509-513)

- Photo (`r42_photo.png`): a thin straight strip joins the pour below R4 (x < 466, top 512.2) to the pour piece right of
  R4.2 (x > 479, h 507: from 479.8). `cut` at 76 deg (across it): centre (468.03, 512.32) w 2.94, (470.50, 511.58) 2.59,
  (473.00, 511.00) 2.39, (475.53, 510.51) 2.68, (478.00, 509.79) 2.60: a straight run at -14 deg, raw 2.4-2.9 (thin).
  Gaps: ~5.8 to R4.2's bottom (land bottom 504.45; v 469: 504.4 / 510.4), ~8 to VL037's ring (it follows VL037's anti-pad).
- Drawing: nothing between the pour's rounded end at x ~468 and the right piece's tip at x ~478 (`r42_fill.png`);
  zonecheck MISSING (473.4, 511.0) 30.8 mil^2, thick 2.7. Connectivity is kept elsewhere (trackcheck joined), so only the
  strip is missing.
- Fix: a GND track w 3.5 (thin) from ~(466.0, 512.8) to ~(479.5, 509.4), both ends inside the pour, on the measured line
  (off-45 by the photo, -14 deg); its gaps then read ~5.4 to R4.2 and ~7.9 to VL037's ring.

### W4 (wrong) the pour's lower edge above U4.6 (NE) / U4.5 / U4.4, (57-113, 692-701)

- Photo (`u4top_fill.png`, `b_u47.png`): a straight free edge: v 58: 696.7, 60: 696.5, 64: 696.4, 66: 696.1, 68: 696.5,
  72: 696.0-696.8, 78: 696.5, 84: 697.5; one dip between U4.5 and U4.4 only: v 86: 698.1, 88: 699.1, 90: 700.3, 92: 701.0,
  94: 699.9, 96: 698.4, 98: 698.0; then v 102: 697.4, 108: 696.9, and the edge bends up toward FB3.2: v 110: 694.3,
  112: 692.3, 114: 690.1.
- Drawing: the 7.7 rule edge at y ~698.3 (U4.5 / U4.4 tops 705.99), a second dip at x ~66 down to ~700.7 (where U4.6's
  relief keep-out, top 698.09 with r 7.9 corners, meets U4.5's clearance; the photo has none there: 696.1-696.5), and
  U4.7's land corner (108-112.5, 692-697.84) standing out where the photo edge has already bent up to 692.3-694.3.
  zonecheck EXTRA (70.7, 698.0) 59.0 mil^2 thick 3.6 (the largest blob on the layer) and EXTRA (109.2, 696.6) 26.6 thick
  3.3. The dip at x 92 is right (drawn ~700.7, photo 701.0).
- Fix: ZB01's outline along the photo edge: y ~696.4 from x ~57 to ~85 (U4.6's NE relief top meets it: lower that
  keep-out's top to ~696.5 so no dip forms at x 66), leave x 86-98 to the rule (the dip), then y ~697.2 for x 100-108,
  bending to (112, 692.3) / (114, 690.1). U4.7's land corner itself (bottom 697.84) still stands ~1.5-3.5 outside the photo
  copper: the EP's size / corner is a land question (step 8), not the pour's.

### W5 (wrong) two ZB01 slivers 2.5-3 wide beside the VL066 column, (570.5-573.5, 655-663) and (570.5-573, 686-692)

- Photo (`b_vl066.png`, `b_c142.png`): the column round VL066 ends at h 656: 569.7, h 660: 570.2, h 664: 570.3, h 686:
  570.5, h 690: 570.1; right of it the dark pockets NW / SW of C14.2 start at once (h 656: dark 569.7-585.6).
- Drawing: ZB06's right edge is x 570.5 (right), but ZB01 fills two separate slivers between it and its pocket edges at
  x ~573-573.5 (readback fill pieces x 570.5-573.5 y 655.2-662.8 and x 570.5-573.0 y 685.9-692.4). zonecheck EXTRA
  (571.7, 657.6) 13.2 mil^2 and (571.3, 690.9) 11.6, both thick 3.2.
- Fix: let the two pocket holes (or whatever bounds ZB01 there) start at x ~570.3, on ZB06's edge, so no ZB01 fill
  remains between them.

### W6 (wrong, small) TBM021 ends ~10 short: the strip's top edge runs on to x ~369, (359-370, 500.5-503)

- Photo (`b_tbm021.png`): the strip's top edge continues past the track end into the pour piece: v 358: 500.4, 362: 500.5,
  366: 500.7, 369: 501.0, then steps down to 503.0 at v 372. Gap to the trace above 5.4-5.7 (v 362: 495.1 / 500.5), the
  same as along TBM021.
- Drawing: TBM021 ends at (359, 502.57); the pour's top is the rule edge at y ~502.9 from x 360. zonecheck MISSING
  (365.0, 501.8) 17.1 mil^2, thick 2.2.
- Fix: extend TBM021/1 east to ~(369.5, 502.57) (end inside the pour piece).

### W7 (wrong, small; a track shape) TBW015's corner at (104.49, 517.8) is a 45-deg chamfer; the pour follows it, (95-104, 509-517)

- Photo (`b_099_512.png`): `cut` at 45 deg through (104.5, 518): the trace's centre on the diagonal at (106.49, 519.99)
  w 3.31, i.e. ~2.0 / 2.2 inside the drawn corner point: a chamfer with legs ~4.2 (corner points ~(108.7, 517.8) and
  (104.49, 522.0)); runs on their axes (v 110 / 115 / 120: 516.1-519.9; h 524 / 528 / 532: 102.5-106.1). The pour edge keeps
  7.7-8.1 from the chamfer (`cut --dark` 45 deg: 7.66 / 8.06 / 8.00).
- Drawing: a square turn with a round joint, so the 7.7 rule pushes the pour ~3 back: zonecheck MISSING (99.2, 512.6)
  25.3 mil^2, thick 3.2.
- Fix: chamfer TBW015 there (step-5 track file), and the rule edge follows by itself.

### W8 (wrong, minor) U5.4's S-side diagonal edge toward SIO3 is drawn ~2-2.5 closer to the trace than the photo, (270-284, 147-160)

- Photo: the island's lower-left edge runs steeper than 45 deg: light from h 150: 277.4, h 152: 278.8, h 154: 280.7,
  h 156: 281.9, h 158: 282.2, h 160: 283.8 (v 278: 151.2, v 280: 153.5, v 282: 156.2, v 284: 160.2). Gap to TBN011 (`cut
  --dark` -45 deg): 9.2-10.4 at the top, 8.0 at (279, 161).
- Drawing: the 7.7 rule edge parallel to the trace (x-y ~123.6). zonecheck EXTRA (277.5, 152.0) 30.8 mil^2, thick 3.2.
- Fix (optional, shows little at 1x): an outline point pair along the photo edge, ~(275.5, 147.4) -> (284.5, 160.5).

### W9 (wrong, minor) U4.6's W spoke sits ~1.1 high, (39-47, 715-723)

- Photo: v 41: 715.23-721.93, v 43: 715.23-721.86, v 45: 715.34-721.95 -> y 715.25-721.9 (6.65 wide, centre 718.6).
- Drawing: 716.62-722.82 (6.2, centre 719.72). zonecheck MISSING (43.2, 716.0) 9.4 mil^2 / EXTRA (43.1, 722.6) 7.2, both
  thick 1.5.
- Fix: U4.6's W spoke y ~715.3-721.9 (the N and S spokes and the gaps are right, see the table).

### Doubtful / not the pour's (for the orchestrator)

- **D1** FB3.1 -> VL072 (VIN, not GND): the photo's link is a broad neck (FB3.1's lower-right corner joined to VL072's ring:
  v 163: 716.0-735.1, v 166: 725.9-732.1 below the hole) where the drawing has the 9.4 track; MISSING (163.5, 732.0)
  24.7 mil^2 thick 4.3. Teardrop / neck shape for the track step; the pour edge below is right (v 172: 739.2).
- **D2** VU026 (VDD) at (325.2, 168.2): the pour comes to r 14.0 at 220-230 deg (radial: 14.73 / 14.11 / 14.02 / 14.06 /
  14.86 at 215-235 deg, else 16.0-16.7); the photo ring itself sits ~1.5 left of its hole. MISSING (314.3, 157.6) 14.6
  thick 2.8. Registration / ring artwork; left as drawn.
- **D3** C3.2 / VU002 fillet at (547-553, 62-69): the photo's dip between the two clearances is ~2.5 shallower (v 548: 63.9,
  550: 66.2, 553: 65.2) than KiCad's; EXTRA (547.2, 65.1) 20.8 thick 2.7. Accepted with the rounded-corner class unless the
  orchestrator wants it traced.
- **D4** Land sizes seen while reviewing (step 8, not pour): U5.5's right end reads 514.2 (h 132 / 141; drawn 515.1;
  EXTRA (512.4, 145.6) 23.2 / (514.5, 132.6) 13.3 are its corners); R3 lands' right ends (EXTRA (598.9, 427.2) 19.2,
  (598.5, 407.5) 14.1); P1.S1 / P1.S2 read ~2 longer at the bottom (MISSING (177.8, 947.3) 47.5, (462.5, 947.2) 34.9, thick
  2.0); FB3.2's left edge, U4.6's right edge (y 708: 58.4-58.8 vs 59.87), C25.2's right edge (EXTRA (396.3, 87.8) 14.9).

## Checked and found right

| What | Photo (measured) | Drawing | Verdict |
|---|---|---|---|
| Connectivity | every GND pad / via joined or isolated by eye; radial `edges` round all 39 GND vias | trackcheck 72/72 joined, 0 extra, 2 loose = ZB02 / ZB03 | ok |
| GND vias in the pours | joined solid (copper up to the ring; on some sides the pour's edge toward a near other-net item passes close, e.g. VU074 E, VU067 N / E, VU027 S, VL007 S / W, as drawn) at VU001, VU010, VU015, VU019, VU027, VU030, VU038, VU039, VU045, VU046, VU057, VU058, VU061, VU065, VU067, VU073, VU074, VL003 (NW band / S), VL005, VL007, VL009, VL012, VL015, VL018, VL026, VL030, VL039, VL052, VL059, VL061, VL066, VL067, VL071 | solid / in fill | ok |
| Isolated GND rings | VU024 ring to 7.3-8.2 then dark to the traces (13.7-14.5); VU003 ring 7.4-7.9 + link to C25.2 only; VL043 ring 7.1-7.9 + link to J3.2 (W, to 11.4); VL057 ring + TBS012 to J3.17; VL041 joined only SW; VL042 joined NE + to J3.24 | rings + keep-outs; tracks | ok |
| C25.2 + VU003, J3.2 + VL043 | islands in bare laminate, no pour join | same | ok |
| R1.1 / VL059 | W spoke 638.9-645.2 / 639.2-645.3; E 639.0-644.9 / 639.2-644.9; S spoke to VL059 145.3-153.6 / 145.6-153.6 (8.0-8.3); N side dark to R1.2 | W 639.24-645.36, E 639.24-645.09, S 144.97-152.97, no N | ok |
| C24.1 | N 187.1-193.6 / 187.5-193.2; S 187.4-193.7 / 187.3-193.7; W 77.3-84.7 (into VU001's ring); E 78.1-84.0 / 78.0-84.1; gaps 8.7-9.4 | N 5.8, S 6.0, W 7.4, E 5.8, gap 9.0 | ok |
| C2.1 | N 483.4-490.1 / 483.9-490.1; W 715.9-721.9; S 484.0-490.0 / 483.6-489.7; E side solid through VL071 (ring + fill) | same; NE relief corner ~2 larger (MISSING (502.3, 703.4) 8.1) | ok |
| C14.2 | N 586.1-592.1; E 671.0-677.7; S 586.4-592.3 to the thin strip y 692.5-696 along VIN_LDO; gaps 8.4-8.9; W via TBS025 (photo band 11.4-13, wide class) | same | ok |
| C19.1 | N spoke 274.6-281.0, W 425.6-431.2; E side and SE corner (292, 442) bare to the diagonal trace | N, W only | ok |
| C5.2, R26.2, R22.1, U6.B2 | spokes N/E; N/W; W/E/S (S 353.5-359.4); U6.B2 joined E + S, SE pocket | same, gaps within ~0.5-1.5 | ok |
| J3.17 / J3.24 | J3.17 one S neck 276.9-283.1 / 277.0-283.5 / 276.8-283.2; J3.24 one top neck (full land width) to VL042's region | S spoke 6.0; top neck | ok |
| U4.6 N / S spokes, gaps | N 49.66-57.29 / 49.69-57.21; S 50.0-56.4 / 50.2-56.55; W gap edge 38.7-38.9 (7.9-8.3) | N 49.58-57.28, S 50.23-56.63, gap 7.9 | ok (W spoke: W9) |
| U4.7 | joined solid all round | solid | ok (bottom edge: W4) |
| Land clearances | R1.2 right: pour at 167.5-167.7 (drawn 167.87); R19.1 left: 69.1-69.2 (drawn 69.3); R9.1 top: 61.9-62.0 (drawn 62.25); under U4.5 / U4.4: 740.2-740.8 (drawn 741.14), between the lands 737.4-737.7 (drawn ~737.8) | 7.7 rule | ok (<= 0.9) |
| Webs round VU043 / VU044 / VU051 / VU052 / VU061 | TGB003 x 307.1 (3.24 at y 232), TGB005 341.33-341.38 (2.9), TGB004 y 246.1-247.5 (2.75-3.76), TGB006 339.58-339.83 (2.9-3.1), TGB007 370.0-370.8 (3.0-4.0); junction shapes | tracks on the strips; zonecheck in the box <= 3.3 mil^2 | ok |
| Webs round VL013 / VL014 / VL016 / VL017 | TGB009 x 466.6-466.8 (2.3-2.7), TGB010 y 403.9-404.0 (2.6-2.7) | tracks; zonecheck <= 6.4 mil^2 | ok |
| VL003's band (from the VU057 / VU058 island) | 6.55-6.66 wide, gaps 7.7-7.9 both sides (cuts at -45 deg, 4 spots) | pour fill | ok |
| Strips: under C24.1 (TGB012), top-band fingers x 210 / 247 / 282, round U5.5 (TGB015 y 122.15-122.43, TGB018), beside VU029 (TGB016, photo 625.2-629.0), VU012 / VU017 (TGB017, axis within 0.3 at 9 spots), from VL003 down (TGB019 x 214.8-214.85), to VL042 / J3.24 (TGB020), finger by VU066 (TGB008 x-y -116.2 / -116.45), spike R4.1 / R4.2 (TGB011 x 445.3-445.5), TBW031 (y 507.2-507.5), TBW035-039, TBW033 / TBW034 / trunk, TGB001, TGB002 | on the photo strips, widths 2.4-4.2 raw | tracks / fill | ok |
| Finger under R7.2 / beside U6 (ZB04) | v 75: 337.7-341.5, v 85: 338.2-343.1, v 95: 331.2-338.3, v 105: 331.2-336.1, v 112: 335.6-340.6, h 345: 117.1-122.3 | outline within ~0.3 | ok |
| Lobe under U5.3 (ZB05) | v 252: 197.8-205.0, 258: 198.8-205.6, 266: 203.1-207.1, 276: 204.1-207.6, 286: 204.8-210.8 | within ~0.4 | ok |
| VL066 / U1.2 (ZB06) | upper lobe h 652: 558.1-564.7, h 656: 555.7-, notch at x 562 663.7-669.0, bottom at VL070 691.5-692.0 | ZB06 outline / fill | ok (slivers: W5) |
| Area round VL057 / link to J3.17 | bare laminate round VL057; the link is the 7.4 track | same | ok |
| Floating islands | x 222.4-257.6 (h 800-878), bottom 882.6-883.0; x 332.7-356.3, bottom 882.1-882.2; no join | ZB02 / ZB03, no net | ok |
| Edges (`edgeline`, `edges`) | left 9.7-10.4 (fit 10.09); top 10.4-11.3 (fit 11.0, photo tilt); right 628.7-629.4 (fit 629.05); chamfer x+y 123.55-124.05 (mean 123.8); notch sides 530.2-530.4 / 108.2-108.4; steps 820.3-820.7 / 820.5-820.8; tongue sides 473.6-473.9 / 164.8-165.3; tongue bottoms 870.8-871.2 and 881.9-882.4 | 10.14 / 10.96 / 629.09 / 123.78 / 530.37 / 108.33 / 820.57 / 820.48 / 473.67 / 164.85 / 870.7 / 882.22 | ok |
| Corners | left -> chamfer: 14 rows y 98-142 within 0.3; chamfer -> top: 10 columns within 0.5; top-right r 63.86-64.40 about (563.74, 74.91) (drawn 63.95) and its run-out to the right edge (y 72-88: 627.8-628.8); bottom-right r 64.67-66.19 (drawn 65.15-66.02); bottom-left r 63.91-64.58 (drawn 64.11); notch arcs r 33.48-33.96 / 33.45-33.92 (drawn ~33.6-33.8); shoulders r 15.76-17.25 / 15.75-16.74 (drawn 16.58 / 16.36) | own arcs | ok |
| zonecheck rest | 51 MISSING / 126 EXTRA blobs: besides the above, KiCad's rounded relief / clearance corners at square lands (C19.1 / C19.2, C14.2, C24.1, C2.1, R26.2, R22.1, U4.6, FB3, U1.4: thick 1.5-2.7), teardrop-like flares at strip ends (TGB003 top, TGB018 end, TGB015 end, TBW035 end), land-size items (D4), all <= ~15 mil^2 or <= ~2 thick | | accepted |

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** (re-measured `cut B.Cu X 152 --angle 90 --dark`: the pocket below U5.4's E spoke closes at y 150.8 / 150.0
  at x 302 / 305; drawn 156.35).
- **W2 adopted** (`cut B.Cu 518 Y --angle 0 --dark`: a 9.55 / 9.68 dark gap at x ~514.8-524.4, y 692 / 694: no W spoke on the
  photo): U1.5 not joined to the pour on B.Cu (only through the ~4 neck to U1.2, as on the photo).
- **W4, W5 adopted** (the straight pour edge above U4.6 / U4.5 / U4.4 at y ~696.4 with the one dip between U4.5 / U4.4;
  U4.6's NE relief top lowered; the slivers beside VL066 removed: the cut-outs start at x ~570.3). U4.7's land corner near
  (110, 695): step 8 (lands).
- **W6, W7 adopted** (step-5 tracks; the B.Cu drafter may edit exactly these two entries): TBM021 extended to x ~369.5 (the
  photo strip's end); TBW015's corner at (104.5, 517.8) a 45-degree chamfer with legs ~4.2 (the pour edge follows).
- **W3 not drawn**: the strip under R4.2 toward VL037 reads 2.4-2.9 wide, below the board's 3.5 minimum track width, and joins
  nothing (as In2's D1, In3's W3); noted.
- **W8, W9 not changed** (2-2.5 and 1.1: zoom-level, the no-over-polishing rule).
- **D1-D4** for step 8: the FB3.1 -> VL072 VIN link is a broad neck (track / teardrop); VU026's NW (ring ~1.5 off its hole);
  the dip between C3.2 / VU002 ~2.5 deeper drawn; land sizes (U5.5 right end, R3 land ends, P1.S1 / S2 bottoms, FB3.2 left,
  U4.6 right, C25.2 right).
- The fixes go back to the drafter `dzb`.
- Applied by dzb (2026-11-24), each re-measured and confirmed: W1 U5.4's relief gap 3.65 (JB003; the pocket closes at y
  151.00 / 150.84 / 150.45 at x 300 / 302 / 304, right edge 306.9) plus two traced holes for the notch / pocket's outer parts;
  W2 U1.5 a closed ring, gap 7.4, no spoke (JB006; the "spoke" was the fill touching the pad: `none` on a pad leaves no gap;
  dark gap 514.79-524.35 / 514.90-524.58 at y 692 / 694); W4 two traced holes (x 57.3-86 incl. U4.6's NE relief top, x
  98-117; edge 696.0-696.7 at x 58-80, the dip 701.03 at x 92 left to the rule); W5 two holes from x ~570.3 (C14.2's lobes
  start 569.66-570.47); W6 TBM021's east end (369.5, 502.57) (strip top 500.3-501.0 to x 369); W7 TBW015's corner chamfered
  (108.68, 517.8) -> (104.49, 521.99), legs 4.19. trackcheck 72 joined, 0 open / extra; DRC no new B.Cu item; zonecheck
  MISSING 624 -> 529, EXTRA 1137 -> 1025 mil^2 (the rest: P1 end-pad bottoms and U4.7's land: step 8).
