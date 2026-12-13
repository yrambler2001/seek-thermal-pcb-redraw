# Board C, step 6b: In1 / In4 planes, independent review 1 (`rzp`)

Reviewed: the drafter's private build `zp` (`work/C/drafts/zp`), photos + drawing only (`view.py`, `items.py`,
`measure.py`, `zonecheck.py`, `trackcheck.py`, all with `--work zp`). Crops and scratch output: `work/C/views/rzp/`.
Thresholds: fixed `--thr 165` on both layers (levels ~101-107 laminate / 226-228 copper; zonecheck's Otsu 161.5 / 163.5).

Drawing as read back: In1 = one GND zone ZP01 (8 holes: the VCW024-VCW028 pocket and 7 traced bars at VE012 / VE013)
+ 31 relief keep-outs (JP001-JP033; VE012 / VE013 have traced bars instead); In4 = VDD ZP02 (1 hole) + +2V8 ZP03
(2 holes) + 20 relief keep-outs (JP034-JP053). min_width 2.5 on all three zones.

## Findings

### W1 -- In1, VE012 / VE013 (1244.2, 177.6) / (1267.6, 177.4): the shared bar is narrowed by the via pads
- **Photo**: one dark bar between the two vias, no copper across it: `measure.py C cut In1.Cu 1256 177.5 --angle 0
  --dark --len 32 --thr 165` -> bar centre x 1256.37, **width 12.46** (x 1250.14 - 1262.60). Its edges lie only
  **5.94** from VE012's centre and **5.00** from VE013's (the bar is VE013's W gap and VE012's E gap merged; each eats
  into the other via's disc: VE012's disc spans x 1234.8 - 1250.1, centred 1242.5; VE013's 1262.6 - 1278.0, centred
  1270.3). The four inner spokes read 3.8 - 4.2 (`cut ... --angle 45 / 135`, points (1251, 170), (1261.5, 170),
  (1251, 185.5), (1261.5, 185.5)); the outer ones 5.5 - 7.6. Crop `ve012_In1.png`.
- **Drawing**: the bar is traced as a zone hole x 1250.19 - 1262.74 (right), but both vias are flashed on In1 with
  the full pad **d 16.25** (r 8.125: to x 1252.33 and from x 1259.48), so the copper bar left between them is
  **~7.2 wide**: zonecheck EXTRA (1251.5, 177.7) box x 1250.2-1252.8 and (1261.2, 177.2) box x 1259.5-1262.8 (22 + 13
  mil^2, 2.5 / 3.5 thick) -- visible at 1x.
- **Fix**: give VE012 / VE013 a smaller In1 pad (per-layer via pad): VE012 d ~11.9, VE013 d ~10.0 (= 2 x the
  measured centre-to-bar distance), or accept the pads as KiCad's minimum and note it. The other traced holes there
  (W / E / S bars, VE013's N bar, VE012's N bar merged into VE009's anti-pad) match the photo.

### W2 -- In1, VW025 (341.9, 392.8) NW spoke drawn 3.1, photo ~5.4
- **Photo**: `spk3.py` (cuts across the NW spoke, angle 45, at r 10.9 / 11.9 / 12.9 / 13.9 / 14.9 from the via):
  6.1 / 5.8 / **5.4 / 5.3** / 7.0 -> a normal spoke (narrowest 5.3). Zonecheck MISSING (330.7, 384.7) 19.9 mil^2,
  3.0 thick = photo copper at the top of the W gap that the drawing cuts away. Crop `m_zoom1.png` (bottom left).
- **Drawing**: NW spoke 3.1 (W wedge runs to 219.6 deg).
- **Fix**: NW spoke back to the default 5.4 (the N gap's merge into the VW021-VW024 chain stays).

### W3 -- In1, VE029 (1138.4, 370.5) SE spoke drawn 5.4, photo ~7.4
- **Photo**: SE spoke at r 11.8 / 12.8 / 13.8 / 14.8: **7.7 / 7.6 / 7.2 / 8.2** (narrowest 7.2; the S bar's east end is
  short and lumpy, the E bar ends at y ~381). Zonecheck MISSING (1142.5, 382.0) 25.8 mil^2, 2.1 thick. Crop
  `m_zoom1.png` (bottom right).
- **Fix**: `spoke_w` SE ~7.4 (like In4 VE023's SE 7.2).

### W4 -- In4, VCW034 / VCW035 / VCW036 (663.5, 402.3) / (698.7, 402.2) / (668.3, 425.2): the copper above the slot
- **Photo** (crops `m_vcw035_In4.png` bare / filled, `m_bot_In4.png`): between VCW034's E bar (dark to x 680.7), the
  slot (VDD edge y ~417.9) and VCW035's anti-pad there is one copper area x ~671 - 685, y ~406 - 418, joined to the
  plane through the neck x 681 - 685 at y ~395 - 405 and to VCW034's SE spoke. `edges In4.Cu 645 Y 712 Y --thr 165`:
  y 415: S bar of VCW034 x 655.4 - **671.3**, copper 671.3 - **689.8**, dark from 689.8; y 412: copper 656.6 -
  **687.1**; y 409: copper 678.7 - **685.5**. Vertical: `edges In4.Cu 675 405 675 440`: copper y 409.6 - **417.98**
  (dark below = slot), x 680: copper 406.6 - **417.86**. So **VCW036's anti-pad does not reach above the slot** (its
  south half is the full r 13.6: bottom 438.85 at x 668.5, 437.28 at x 675, 432.38 at x 680, as drawn), and
  **VCW035's anti-pad runs straight down into the slot** on its SW side (left edge 684.95 at y 402.2, 685.5 at 409,
  687.1 at 412, 689.8 at 415) instead of curving away (drawn circle: 689.3 at y 412, 694.1 at y 415).
- **Drawing**: zonecheck MISSING (674.6, 415.7) 36.8 mil^2, **5.1 thick** (box x 670-679.5, y 412-418) = VCW036's
  rule anti-pad (d 27.25) cutting above the slot to y ~411.6; EXTRA (690.6, 413.3) 28.1 mil^2, 2.2 thick (box
  x 685-697, y 406-418) = copper kept between VCW035's anti-pad and the slot. Connectivity unchanged (VCW034 joins by
  its NW / NE / SW spokes; nothing else there).
- **Fix**: (a) VCW036's knockout of the VDD zone on In4 must stop at the slot's VDD edge: e.g. a custom rule for
  this via against VDD on In4 only (hole clearance <= 3.3, i.e. 425.2 - 417.9 - 4.025), keeping 9.6 against +2V8;
  (b) the VDD outline (or a small keep-out) along VCW035's SW tab: from ~(685.0, 405) down through (687.1, 412),
  (689.8, 415) to the slot edge at x ~690.5 (traced; the rest of VCW035's anti-pad is the rule circle, measured
  d 26.3 - 26.6, centre within 0.5 of the via).

### W5 -- In1, VE033 / VE036 (1216.4, 384.3) / (1216.6, 411.4): the shared bar is drawn 9.7 tall, photo 8.0
- **Photo**: `cut In1.Cu 1216.5 397.85 --angle 90 --dark --len 16 --thr 165` -> one bar, centre y 398.01, **height
  7.98** (y 394.0 - 402.0), length 15.2 (`--angle 0`). Crop `m_In1_b.png` (VE036 / VE033 tiles).
- **Drawing**: VE033's S wedge (r 8.69 - 16.65: y 393.0 - 401.0) and VE036's N wedge (y 394.75 - 402.7) overlap; their
  union is **9.7** tall (y 393.0 - 402.7): ~0.85 too much copper removed on each side of the bar. (VE019 / VE020's
  shared bar, by contrast, is right: photo 8.34 at x 1319.2 - 1327.5, drawn union 8.4.)
- **Fix**: trace this bar as one hole (y 394.0 - 402.0, x ~1208.8 - 1224.0, rounded ends) as at VE012 / VE013, or
  shorten the two wedges toward each other so the union is 8.0 (minor: ~1.7 mil at 1x).

### W6 -- spokes narrower / wider than drawn by ~1 mil (minor)
Five-radius cuts across the spoke (`spk3.py`: `measure.py C cut LAYER X Y --angle <spoke+90> --len 7 --thr 165` at
r_mid - 2 ... r_mid + 2; r_mid 13.85 L / 12.93 S); the narrowest reading is the spoke width:
| layer | via | spoke | photo (5 radii) | drawn | proposed |
|---|---|---|---|---|---|
| In1 | VCE001 (890.9, 38.7) | NW | 5.5 / 4.7 / 4.5 / 4.9 / 5.9 | 5.4 | 4.5 (as its NE 4.4) |
| In1 | VE019 (1309.2, 265.3) | NE | 5.9 / 6.0 / 5.8 / 6.3 / 8.6 | 4.8 | 5.4 (default) |
| In4 | VCE030 (774.6, 402.4) | SW | 5.2 / 4.7 / 4.3 / 4.6 / 6.3 | 5.4 | 4.5 |
| In4 | VE032 (1191.3, 384.3) | NW | 4.8 / 5.4 / 3.6 / 7.5 / 8.9 | 5.4 | ~4.0 (N bar's W end comes close to the W bar's top: crop `m_zoom1.png` top right) |

### D1 -- In1, TH2 (468.46, 369.14): anti-pad offset ~1.8 mil SE
- **Photo**: edge points of the anti-pad on 6 lines (`edges In1.Cu 430 370.5 510 370.5`, `469.5 330 469.5 410`, two
  diagonals, y 362 / 378; thr 165) fitted: **centre (469.49, 370.66), d 57.16** (residuals <= 1.0 except the bottom
  -1.7, slightly flat). On In4 the same anti-pad fits **(468.15, 369.18), d 57.10** = the drawing.
- **Drawing**: d ~57.3 (hole + 2 x 7.9) about (468.46, 369.14): zonecheck MISSING (460.6, 346.3) 103 mil^2, 2.7 thick
  (NW; part of it the light barrel ring) + EXTRA (489.4, 389.6) 46 and (497.5, 373.0) 28 (SE / E). Crop `th2_In1.png`.
- **Doubtful** because TH2's drilled hole also reads ~2.5 lower on In1 than on In4 (`circle` edge 2: (468.25, 371.51) vs
  (468.01, 368.84)): a local In1 registration error near TH2 would explain part of the offset. If the orchestrator
  takes it as design: an In1 keep-out circle d 57.2 at (469.5, 370.7) (the rule's anti-pad still cuts 1.8 mil on the
  NW side). Otherwise keep.

### D2 -- spokes that read 1 - 2 mil wider than the decided 5.4 (doubtful: rounded bar ends)
Same method as W6 (typical joined spoke reads 5.3 - 6.2 with it). Narrowest of five radii:
In1 VCE002 (756.5, 74.3) SE 6.8 / SW 7.0 / NW 7.0 (single cuts; its gaps measure 6.8 - 7.5 wide, shorter bars);
In1 VCE006 NE 5.9 - 7.5 (zonecheck MISSING (767.9, 130.8) 17 mil^2); In1 VW025 SW 6.2 - 7.1; In4 VCE005 (883.0, 105.9)
SE 6.5 - 7.1; In4 VW019 (40.0, 301.1) NW 6.1 - 7.1. Each is a gap bar ending short of the 45-deg line rather than a
measurably different spoke; at 1x only VCE002 looks different. Suggest: keep 5.4 unless the orchestrator wants
VCE002's three spokes at ~6.8.

### D3 -- In4, VCW016 (630.8, 200.1): N gap's NE end merges into the slot in the drawing, not on the photo
- **Photo**: the N bar merges into the U's top run over its middle (`cut In4.Cu 628 176.06 --angle 90 --dark`: dark
  y 170.3 - 190.1, one band), but its NE end stops short of the slot's inner 45-deg corner: copper ~3.8 thick at
  x 636 - 643, y 182 - 188. Crop `m_corners_In4.png` (top left).
- **Drawing**: the N wedge's corner (641.2, 185.9) lies ~1.7 from the inner chamfer (x - y = 457.75); the sliver
  vanishes (min_width), zonecheck MISSING (639.5, 184.0) 22 mil^2, 3.8 thick. No connectivity change.
- **Fix (minor)**: end the N wedge ~2 mil earlier on its NE side (NE spoke wider at its outer end), or leave.

## What I checked and found right

**Connectivity**: `trackcheck.py C In1.Cu --work zp`: 1 group joined, 0 open / extra / loose; `In4.Cu`: 2 groups joined
(VDD, +2V8), 0 open / extra / loose. By eye (zonecheck pictures `zc_In1.png`, `zc_In4.png`, crops): reliefs exactly at the
33 In1 GND vias and the 20 In4 VDD / +2V8 vias of the reading; every other via in an anti-pad; nothing joins across
the In4 slot. VE005 (In1) and VE007 (In4) joined by three spokes (NE / SE missing: N and E gaps run into VE002's /
VE008's anti-pads) -- as drawn. In4 VW020's SW "spoke": on the photo the W and S bars merge at (413, 362) with VW024's
anti-pad, so the light corner is a dead end; the drawn SW spoke also ends in VW024's anti-pad (no EXTRA there): same
effect, kept.

**Reliefs** (all 53 joined vias, `spokes.py` = one cut across each diagonal spoke at r_mid, plus `spk3.py` five-radius
cuts at the doubtful ones and montages `m_In1_a.png`, `m_In1_b.png`, `m_In4_a.png`): right apart from W1-W3, W5, W6, D2,
D3. Checked right specifically: VCE001 NE 4.3 - 4.9 (drawn 4.4), VCE021 NW / NE 4.5 / 4.9 (4.5 / 4.5), VE005 (NE missing),
VE018 SW 4.7 (4.3), VE010 NE 6.1 - 7.3 (6.9), VE020 NW / SW 5.1 / 4.8 (5.0 / 4.8), VE019 SE 4.9 (5.0), VE027 all ~5.5,
VE036 all 5.5 - 6.8; In4 VE007 (SE missing), VCW002 NE 4.4 (4.4) / NW 4.9 (5.4: noise), VE023 SE 6.2 - 7.8 (7.2), VE004,
VE025, VCE028 all 5.2 - 6.3 (5.4). Disc / gap: VCE002 In1 gaps 6.8 - 7.5 wide, disc r ~9.7 about a centre 0.7 E of the
via (In1 reading) -- within the decided 20.25 / 7.45. VE019 / VE020 shared bar 8.34 (drawn 8.4). The relief gaps on the
photo are rounded slots, the drawing's are sharp wedges: the zonecheck lists small MISSING slivers (5 - 8 mil^2, ~2 thick)
at the gap corners of every relief -- accepted by the decided method.

**Edges** (`measure.py C edgeline LAYER X1 Y X2 Y --angle 90|0 --len 8 --thr 165 --step 8-10`, line fits):
| edge | In1 drawn / photo | In4 drawn / photo |
|---|---|---|
| top | y 24.60 / 24.38 (x 155-400), 24.96 (440-700), 24.81 (700-1000), 24.43 (1000-1240), 24.34 (1240-1350) | 25.15 / 24.96, 25.19, 25.55, 25.36, 24.64 |
| right | x 1355.38 / 1355.16 (y 30-120), 1355.71 (135-340), 1355.27 (340-450) | 1354.97 / 1354.51, 1354.99, 1355.33 |
| bottom, x > ~500 | y 454.35 / 454.30 (480-800), 454.34 (800-1100), 454.44 (1100-1250) | 454.59 / 454.65, 454.52, 454.50 |
| bottom, x 160-480 | rising to the left (drawn 453.79 @ 390, 452.72 @ 230) / 453.76 @ 390 (0.47 deg), 452.47 @ 230 (0.43 deg) | drawn 454.13 @ 390, 453.65 @ 230 / 454.11, 453.73 |
| left | x 16.63 / 16.44 (y 165-250), 16.67 (250-320) | 16.67 / 16.77, 16.52, 16.37 |
| top-left arc | R 135.36 about (151.99, 159.96): radial `edges` at 190-250 deg +0.1 - +0.44; -1.1 at 262 deg (tangent end, EXTRA (129.9, 27.4) 2.0 thick: minor) | R 135.65 about (152.32, 160.80): -1.1 / -0.4 / +0.1 / +0.1 at 190-235 deg, -2.0 at 262 deg (minor) |

The bottom edge's bend toward the bottom-left is real on both layers (In1 clearly, In4 slightly) and drawn. Bottom-left:
the drawn outline follows the chipped cut and H5's anti-pad on both layers (crops `bl_In1.png`, `bl_In4.png`); In4's
sliver between H5's anti-pad and the left pull-back (x 16-19, y 366-378, MISSING 20 mil^2, 2.5 thick) joins nothing: the
expected min_width loss. Right corners sharp on both layers: right.

**In4 slot** (`slot.py`: `cut In4.Cu X Y --angle <perp> --dark --len 16 --thr 165` at 27 points; crops `m_slot_ab.png`,
`m_bot_In4.png`, `m_corners_In4.png`): first part 21.47 / 20.98 (vertical x 421.6), 20.86 / 21.36 (45-deg run) -- drawn
21.3; after the step at VW013 11.18 - 11.76 (U bottom / left / right), 11.44 / 10.15 (SW diagonal; 10.15 at (610, 377) is
a local narrowing, minor), 11.41, 11.09 / 11.17 (bottom run x 1000 / 1100), 11.25 - 11.94 (east vertical), 11.57 / 11.51
(NE diagonal), 11.24 - 11.40 (top-right run) -- drawn 11.3; centres within 0.1 - 0.5 of the drawn centreline except where
an anti-pad merges (x 540, 700, 1145, 1260). Route, 0 / 45 / 90 pieces, the U's four 45-deg corners (outer 16.3 / 23.1,
inner 9.7 / 16.5 long) and the steep inner piece at the east corner (1165.05, 188.79) - (1169.87, 177.17): match the
photo. Ends: top end at the top pull-back, east end at the right pull-back (y 117.76 - 129.06). VW001's notch
(x 404 - 411, y 103 - 117) joins its anti-pad to the slot as on the photo.

**Pockets / lobes** (crops `m_pockets.png`): In1 VCW024 - VCW028 pocket; In4 VCW008 - VCW009 rectangle, VE009 - VE012 waist,
VW021 / VW022 / VW025 triangle, below VW013 / VW016, VW001: all within the photo's dark areas, no MISSING / EXTRA there.

**Holes**: H1 anti-pad fits d 76.92 / 76.83 (In1 / In4), centre within 0.65 of H1; H2 d 77.61 / 77.73, H3 d 78.11 / 78.15
(drawn 77.2; `hole.py`: 18 radial `edges` + circle fit) -- right within ~1; the local bumps on H2 / H3 (In4 EXTRA
(1256.7, 80.7) 20 mil^2, (1336.2, 59.9) 10, (1329.1, 417.6) 31, 2.6 - 3.0 thick) are 2 - 4-mil irregularities of the
etched edge, not visible at 1x. TH2 on In4 right (see D1). VE016 on In1 (BUCK_MODE): anti-pad fit d 26.93 vs 27.25 drawn
(EXTRA (1209.1, 221.1) 53 mil^2 is only 1.6 thick: noise). The MISSING arcs at r ~33 inside H1 / H2 / H3 and r ~5.5
inside every via anti-pad (mostly on the south side) are the light plated barrels: photo effect.

**Other zonecheck blobs (photo effects / expected)**: slivers < 2.5 between neighbouring anti-pads or an anti-pad and the
pull-back (In1 VE001 - VE003, VCE003, H4 - left edge, TH1 - top edge; In4 (745.8, 73.1), (642.2, 106.7), TH1 - top
edge): the min_width rule. In4 top edge dips at (1043.6, 26.7) / (1081.1, 26.3) and In1's right-edge dent (1354.7, 62.0)
(2.6 thick): irregular dark chips / stains on the photo. In4 slot-edge bump (464.8, 157.1), 18 mil^2: an irregular dark
stain (crop `m_corners_In4.png`, bottom right), not design. In4 (599.5, 398.2), (782.7, 431.1), (900.5, 430.5), (513.9,
233.0): 2.5 - 3 mil fillets where anti-pads meet the slot: below 1x.

Scripts (report-only, measure.py batches at points I chose): `<scratchpad>/rzp/spokes.py`, `spk3.py`, `slot.py`,
`hole.py`, `reliefs.py`, `nearv.py`, `zpoly.py`, `montage.py`.
