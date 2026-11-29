# Step 8 research q8l: lands, necks, via pads, the other DRC items (board C)

Research agent `q8l`, 2026-11-29. Evidence only: nothing in the design was changed. Build read: the shared `out/C`
(2026-11-28) and its `work/C/drc.json` / `readback.json`. Crops: `work/C/views/q8l/`, each spot as a pair
`<name>_photo.png` (bare photo) and `<name>_drawn.png` (drawing filled over the photo, same box).

**How measured.** Photo values with `measure.py` (`cut`, `width`, `edges`, `edgeline`, `rect`) at chosen points; raw
reading, then design value with the layer's reading offset (F +0.2, B -0.1, In3 -0.7, In1 / In4 0; a gap: design = raw -
offset). Drawn values from the filled board (`readback.json`): a report-only script that cuts the drawn copper along the
same lines, and an opening test on the drawn fills (where is the drawn copper of one net narrower than 3.5 / 4 mil, and
does cutting it there split that net's copper; which lands / vias the cut-off piece holds). No script looked at the
photos' shapes.

**Board facts that matter here.** Net class clearance 5.0 (KiCad's default, "clearance: step 8"); pour rules F.Cu 7.2
land / 7.0 track / 7.5 via, B.Cu 7.3 / 7.1 / 7.5; zone min_width F.Cu 1.4, B.Cu / In2 / In3 / planes 2.5. KiCad's DRC
has **no item for a narrow zone neck** (min_width is a fill setting): the necks below are fab / fill questions, not DRC
errors. Every GND via named below also joins the In1 GND plane, so **no neck is the only electrical path of a net**;
where a neck holds a piece without any land or via, that piece would become a floating island if the neck went.

---

## 1. Thin necks and other drawn copper below 3.5 mil

### 1a. Necks that hold a pour piece (carry copper continuity)

| spot | x / y | layer | drawn (narrowest) | photo raw -> design | what it holds | the two neighbours (drawn gap / rule) | crops |
|---|---|---|---|---|---|---|---|
| **N1** strip beside L27 | x 1157.8, y 245-313 (narrowest beside L27.1 y 252-266 and L27.2 y 292-306) | F.Cu | **1.79** beside the lands, 2.07-2.44 between / at the ends | 1.47-1.86 (9 cuts: y 248 1.53, 255 1.72, 259.5 1.66, 265 1.82, 272 1.47, 290 1.58, 299.5 1.86, 305 1.72, 312 1.54) -> **1.67-2.06** | g02's south part (30,500 mil^2 of F.Cu: U5.4, VE037, VCW035, VCW022, VCE034, VCE031, VCE026) to the NE pour; all those vias also join In1 | USB_DM_CONN track TFE005 (x 1148.35) 7.02 / 7.0; L27.1 (VIN) / L27.2 (VIN_LDO) 7.22 / 7.2 | n1_F |
| **N2** arc round VCE022 | (932.4, 287.8), along r 16.6 from VCE022 | F.Cu | **1.43** (2.04 at +-14 deg, 4.07 at +-29 deg) | 1.58 at the narrowest (1.89 / 2.27 either side) -> **1.78** (1.9-2.5) | VE027's piece (1,229 mil^2; VE027 joins In1) | VCE022 ring (TMS_SWDIO) 7.5 / 7.5; USB_DM_CONN diagonal TFE005 7.0 / 7.0 | n2_F |
| **N3** band above VE023 / VE024 / VE025 | y ~291.6 at x 1010.3 / 1045.1 / 1080.2 | F.Cu | **2.04 / 1.94 / 1.94** | 2.16 / 1.97 / 2.26 -> **2.36 / 2.17 / 2.46** | the west end of ZFE03's band (822 mil^2 at x 1010, 1,086 at x 1045; **no land or via in it**: an island if a neck went); the x 1080 neck is a dead end | USB0_ID track (y 281.5) 7.0 / 7.0; VDD via rings below 7.5 / 7.5 | n3_F |
| **N4** bottom-edge strip | x 355-390, y 451.3 (narrowest x 360) | B.Cu | **2.94-3.02** | x 355-368: 3.44 / 2.86 / 2.62 / 2.68 / 3.03; x 378 / 384: 3.12 / 2.79 -> **2.52-3.34** (narrowest 2.52 at x 360) | the C3.2 / C15.2 / VW025 piece (22,658 mil^2: C15.2, C3.2, R1.1, C19.2, C24.1, C26.1, VW025, VCW035, VCW033, VCE034, VCE031) | R1.1's relief gap (8.6, a keep-out) above; the bottom pull-back (zone outline) below | n4_B |
| **NEW: band at VCE008** | (894.3, 149.7), across at 45 deg | F.Cu | **2.48** (2.99 at (892, 152)) | 1.97 / 2.11 -> **2.17-2.31** | a dead-end lobe of ZFE01, 741 mil^2 (x 848-894, y 150-208), **no land or via**: an island if the neck went | VCE008 ring (USB0_VDDA3V3) 7.56 / 7.5; USB0_RREF track TFC021 7.01 / 7.0 | x_F_894_150 |
| **VCE030 SW spoke** | ~(761.5, 413.3) | In4.Cu | **2.02-2.19** | 3.71-4.33 (`width`, narrowest direction) -> **3.7-4.3** (rrp2: 3.9-4.3) | nothing unique: VCE030 joins ZP02 by its NE / NW / SE spokes too | VCE030's own W relief gap (KiCad's sharp sector corner; the photo's gap ends rounded ~2 higher) and VCE032's anti-pad (SPIFI_SIO2; rule 13.625, photo r 13.15-13.43) | x_In4_VCE030 |

N1-N3 drawn are within ~0.3 of the photo (N2 0.35 narrower); N4 is drawn ~0.4 wider than the photo; the VCE008 band
is drawn ~0.2-0.7 wider than the photo; VCE030's spoke is drawn ~2 narrower than the photo. The VCE008 band was not on
the step-5a list (the survey found "no other copper below 2.5 raw"); it reads 1.97-2.11 raw.

### 1b. Dead ends, tips and slivers below 3.5 (hold no land or via)

| spot | x / y | layer | drawn | photo raw -> design | note | crops |
|---|---|---|---|---|---|---|
| ZBW03 finger between C11.2 / R9.2 | x ~416, y 66-93 | B.Cu | 2.33 (own min_width 2.2) | 3.90-4.28 -> **3.8-4.2** | the 7.3 land rule against the photo's ~5.5 land gaps narrows it 1.5-1.9 (450 mil^2 piece) | x_B_416_78 |
| the band above C11.2 / R9.2 | (428-440, 96.6) | B.Cu | 3.24 | 4.12-4.30 -> **4.0-4.2** | same cause; not a neck (the copper stays joined around it) | x_B_416_78 |
| finger W of the vias at x 662 | (649.3, 157.6) | F.Cu | 2.05-2.75 | 2.79-3.31 -> **3.0-3.5** | traced outline ~1 narrower than the photo; 26 mil^2 tip beyond | x_F_649_158 |
| g24 finger (ZFW03) | x 812-826, y 90.6 | F.Cu | 1.41-1.59 | 1.10-1.51 -> **1.3-1.7** | as the photo; already partly below min_width 1.4 | g24fing_F |
| pour waist | (690.9, 385.5) | F.Cu | 2.08 | 2.61 -> 2.8 | local waist, no split | - |
| tapering pour tips | (643.0, 249.3), (1107.8, 246.5), (1239.5, 77.6) | F.Cu | 2.0 / 2.2 / 1.96 | 1.95 / 2.23 / 1.07-1.40 -> 2.15 / 2.4 / 1.3-1.6 | wedges between two clearances; tens of mil^2; as the photo | - |
| sliver beside VCW035's anti-pad | (703-706, 414-418) | In4.Cu | 1.38 thick, 16 mil^2 | **laminate** on the photo | drawn copper the photo does not have (VCW035's anti-pad centred ~2.2 low, known) | x_In4_708_414 |

Between 3.5 and 4 (would matter for a 4-mil fab minimum only): In2 T_e strip 3.9-4.0 drawn (photo 4.5 raw = 4.0
design), F.Cu g24 strip spots x 805-806 3.7-3.9 (wide strip pinched at its pockets), F.Cu (1027.7, 307.7) 3.5 drawn /
4.3 raw, (1173.8, 384.3) 3.8 drawn / 3.0 raw. In3 P_33's finger over the GND track T3017 is the 3-mil track itself (fill
3.16, photo 3.7 design). All plain signal tracks are 3.0 (the thin class, min_track 3), N5 (VW025-R1.1) included.

### 1c. Options for the necks

- **A. Faithful: keep every neck at the photo width** (the user's step-5 / 6 choice so far). DRC unaffected (no neck
  item). Fab notes list the necks: N1 1.8, N2 1.4, N3 1.9-2.0, VCE008 band 2.5, VCE030 2.0 (In4), N4 2.9, fingers 1.4-2.3.
  Below most fabs' minimum (3.5 mil JLCPCB multilayer, 4 mil PCBWay, as read for D).
- **B. Widen to 3.5 by easing the pour clearance to the two pinching neighbours** (D's fab-variant mechanism, A's
  "widen 2" for one loop neck). Needed per neck, split over both sides (every gap stays above the 5.0 clearance):

  | neck | +needed | side 1 | side 2 |
  |---|---|---|---|
  | N1 (1.79) | +1.71 | USB_DM_CONN track 7.0 -> 6.15 | L27 lands 7.2 -> 6.35 |
  | N2 (1.43) | +2.07 | VCE022 ring 7.5 -> 6.47 | USB_DM_CONN track 7.0 -> 5.97 |
  | N3 (1.94) | +1.56 | USB0_ID track 7.0 -> 6.22 | VDD rings 7.5 -> 6.72 (three vias) |
  | VCE008 band (2.48) | +1.02 | VCE008 ring 7.5 -> 6.99 | USB0_RREF track 7.0 -> 6.49 |
  | N4 (2.94) | +0.56 | R1.1's relief gap 8.6 -> 8.04 | (or the bottom pull-back 0.56 lower) |
  | VCE030 (2.02) | +1.5-2 | round off the W relief gap's SW end (the photo's gap end, ~2 higher) | VCE032's anti-pad to the photo's 13.3 (+0.3 only) |

  Side effect (D's experience): KiCad's clearance rules work per net and layer, so easing "GND pour to USB_DM_CONN
  track" moves the pour edge ~0.85-1 closer along the whole of that track, not only at the neck (N1 runs beside it for
  ~70 mil; N2 is the same track). A neck-only alternative: a small GND zone drawn over the neck at the target width with
  its own clearance (step 6's "necks and bridges" zones).
- **C. Widen to 4.0** (D's variants: "necks widened to 4 mil"): +0.5 more than B on each neck (N1 6.15 -> 5.9 / 6.1, N2
  6.2 / 5.7, N3 5.97 / 6.47, VCE008 6.74 / 6.24, N4 relief 7.54). One-sided easing would bring N1's track side to 4.8 and
  N2's to 4.6, below 5.0: split both sides.
- **D. Mixed, as A / D did** ("widen 2, keep 2"; D: "a neck that is a track's or pad's only joint widened, plane / pour
  necks with another path documented"): here no neck is any land's or via's only joint (all pieces hold GND vias into
  In1), except the land-less pieces of N3 (west band end) and the VCE008 lobe, which would be lost, not disconnected.
  So by D's rule all six could stay documented exceptions in the faithful build and be widened only in fab variants.
- The dead ends (1b): keep (they hold nothing), or let a higher min_width drop them (g24's finger, the tips: tens of
  mil^2 each); the ZBW03 finger and its band could get a local land rule at the photo's ~5.5 gap (drawn width -> ~3.9,
  as the photo). The In4 sliver at (703-706, 414-418): a notch in ZP02's outline removes 16 mil^2 of copper the photo
  does not have.

---

## 2. Lands

| spot | x / y | layer | drawn | photo raw -> design | DRC / zonecheck | category | crops |
|---|---|---|---|---|---|---|---|
| **U4.7 (EP) chamfer** | bottom-left corner in top view (1276.13, 260.38) | B.Cu | square corner (37.80 x 72.00 land) | 45-deg edge **x - y = 1030.0 raw** (`edgeline`, 3 points, direction 45.26 deg, rms 0.01) -> ~1030.1 design; left edge 1276.0 (drawn 1276.13); legs **14.3** each (left edge y 246.0 -> 260.38, bottom edge x 1276.0 -> 1290.4) | the square corner covers **101.5 mil^2** of photo laminate (zonecheck 107); BUCK_SW (TBF013, w 9) **3.40** from the square corner (the 2 BUCK_SW clearance items, q8c's) -> **5.69** with the chamfer (photo ~6.0) | land shape | u4ep_B |
| **C20.1** | (925.26, 38.14) | B.Cu | 18.95 x 18.95 (SMD0402_P39) | right 934.67 (drawn 934.74), top 28.41 (28.66), left ~915.3-915.8 away from the trace flare (915.78), bottom 47.4-48.6, mean **48.09** (47.62; 48.55-48.60 at x 921-925) -> ~**19.0 x 19.6** design (the README's 19.9 x 20.0 included the trace flare on the left) | XTAL1 trunk gap: photo 3.84-4.38 raw -> **3.9-4.5** design (x 920-930); drawn **5.03**; the trunk's own edge agrees (photo 52.47 raw, drawn 52.65): the difference is C20.1's bottom edge | land size | c20_B |
| C20.2 (compare) | (964.26, 38.14) | B.Cu | 18.95 | width 18.96 (= drawn); top 27.63 (**1.0 above** the drawn 28.66); bottom hidden by its stub | - | - | c20_B |
| other P39 lands (compare) | C21.1 / C21.2 / R9.2 / C23.2 | B.Cu | 18.95 | free sides 19.1-19.7 raw (C21.1 19.30 wide, C21.2 19.70 x 19.08, R9.2 19.74 x 19.26, C23.2 19.33 wide) | - | the type itself reads 0.2-0.7 large on B.Cu | - |
| **H5 against the cut** | land (44.82, 377.88) d 56.73 | B.Cu / F.Cu | round, **2.40** from the drawn bottom-left arc at (19.9, 391.4) | **B.Cu: cut flat.** Radius at 180 / 195 / 210 deg (W-SW) 25.6 / 25.0 / 25.3 raw vs 28.2-29.0 elsewhere; the W edge is a straight line from y ~370 to ~398 (`edgeline`, 6 points, rms 0.49, direction 72.0 deg, through (21.58, 386.00)), 2.5-3.6 inside the round land, 4.85-8.2 from the drawn outline. **F.Cu: not flat**: round within ~0.3 at W (y 372-382), 0.6-1.1 inside at SW (y 386-395; r 27.4-27.8 vs 28.3-28.6), 3.5-4.0 from the outline | copper_edge_clearance 2.42 (q8c's); B.Cu zonecheck EXTRA 83 mil^2 (the flat removes 71.7 mil^2) | land shape (layer-specific) | h5_B, h5_F |

**Options.**
- **U4.7:** (a) keep the square EP (2 clearance items stay as exceptions, 101.5 mil^2 extra copper); (b) **a chamfered EP**:
  KiCad's chamfered-rectangle pad, one corner, chamfer 14.3 = ratio 0.378 of the 37.8 side (the corner that is
  bottom-left in top view; U4 is a bottom part, so it is mirrored in the footprint's own coordinates), or a custom
  polygon pad: BUCK_SW's gap 3.40 -> 5.69 (above 5.0: both clearance items gone), the pour ZBE03 already follows the
  chamfer, no other change. The EP's mask opening (expansion 0) would follow the new shape (to look at on B.Mask).
- **C20.1:** (a) keep the type size (one land 0.5-1.0 short at its bottom edge; drawn gap 5.03 is wider than the
  photo's 3.9-4.5); (b) C20.1 its own land (~19.0 x 19.6, bottom 48.0): trunk gap ~4.65 (4.15 at the bowed middle if
  traced), **below 5.0**: a new clearance item unless the board clearance becomes the original's or an exception; (c)
  re-measure the P39 type on B.Cu first ("lands first", as A / D 8a): the free P39 lands read 0.2-0.7 larger than drawn,
  C20.2's top is 1.0 higher too; C20.1 may be the type plus its own bow.
- **H5:** (a) keep round (the copper_edge item stays, documented); (b) **a per-layer land** (KiCad padstack front /
  back): B.Cu round with the photo's flat (3.76 from the drawn outline, -71.7 mil^2), F.Cu round (2.40 stays) or trimmed
  ~1 at SW as the photo (~3.4); (c) the flat on both faces (F.Cu would then lose copper the F.Cu photo has). The final
  edge rule is q8c's question; with (b) only F.Cu decides it.

---

## 3. Via pads

| spot | x / y | layer | drawn | photo | DRC | category | crops |
|---|---|---|---|---|---|---|---|
| **VE012** | (1244.2, 177.6) | In1.Cu | pad d **11.8** (`dia_layers`) | joined solid (copper up to the barrel), seven gap bars round the pair; copper from the via centre to the bar edges: E (shared bar) **5.98**, W 9.42, N 10.06, S 10.27 | annular_width **1.87 mil** (0.0476 mm) < 4; via_diameter **11.8** (0.2997 mm) < 16 | documented exception or standard pad | ve012_In1 |
| **VE013** | (1267.6, 177.4) | In1.Cu | pad d **10.95** | W (shared bar) **5.02**, E 10.42, N 9.75, S 11.47 | annular_width **1.45 mil** (0.0368 mm); via_diameter **10.95** (0.2781 mm) | same | ve012_In1 |
| shared bar | x 1250.18-1262.58 | In1.Cu | hole of ZP01 x ~1250.3-1262.2 | **12.40** wide, dark | - | - | ve012_In1 |
| **VCW031** | (662.8, 357.4) | In3.Cu | round pad d 16.25 (r 8.125) | rays (raw; In3 reads ~0.35 wider per side): E 7.98, W 8.57, N side 8.18-8.65 = a normal pad; **S / SSE / SSW 9.0-9.45 -> ~8.7-9.1 design**: a bulge ~0.6-1.0 toward the CAM_ARESET_N trace (T3013, y 372.63), its edge ragged (fibrous); gap pad -> trace 4.09-4.34 raw at x 661-666 -> **4.8-5.0** design (5.23 -> 5.9 at x 659; one 2.97 raw reading through a ragged bit at x 662.8 -> 3.7) | none (drawn gap **5.60**) | known difference | vcw031_In3 |

**Why VE012 / VE013 are small on In1.** The two GND vias are 23.4 apart and share one gap bar whose edges sit only
5.0-6.0 from their centres, inside a standard pad (r 8.125); on the other three sides each has the usual relief-disc
copper (r ~9.4-11.5). On the original the copper toward the bar ends only **1.0 (VE013) / 1.95 (VE012)** beyond the
finished hole (r 4.03): the drawn pads (annulus 1.45 / 1.87) are that photo.

**Options.**
- **VE012 / VE013:** (a) keep 11.8 / 10.95 with a documented exception that covers exactly these two vias on In1 (a
  narrow custom rule, tested that it does not relax other vias; the board minimums stay 4 / 16); (b) **the standard
  16.25 pad on In1**: copper over the bar's two edges (crescents ~16 + ~28 = ~44 mil^2; the bar 12.4 -> 7.15 wide between
  the pads), electrically nothing changes (GND, both joined solid), DRC clean; (c) a fab-minimum annulus (4 mil -> d
  16.05): practically (b).
- **VCW031:** (a) keep the round pad (drawn gap 5.6 vs photo ~4.8-5.0; no DRC item; the bulge is ragged and may be
  grinding smear) -- accepted difference; (b) a larger In3 pad for this via (d ~17.5-18): gap ~4.7-5.0, at / below 5.0,
  no gain; a bulge-shaped pad cannot be drawn on a via (it would need a pad zone of CAM_FRAME with its own clearance,
  D's ring-flat mechanism in reverse).

---

## 4. The other DRC items

| item | where | photo | drawn | DRC | crops |
|---|---|---|---|---|---|
| **Z304** (P_E1), no net | In3, x 766-795 / y 197-253 + the NE finger to (832, 134) | a solid copper patch (grinding marks), **no via hole or land inside or touching**; the vias near it sit in their own clearances | no-net zone, 2,498 mil^2 fill | isolated_copper (warning) | z304_In3 |
| **Z305**, no net | In3, (773, 133) - (836, 73.6) - (1046, 73.6) | a dead-end run between the I2C0_SCL / SDA traces, W end rounded, E end square with the SE corner cut, **no via** | no-net zone, 2,230 mil^2 | isolated_copper (warning) | z305w_In3, z305e_In3 |
| **VCW023** (CAM_RW) | (630.6, 294.8) | **B.Cu**: in the middle of the CAM_RW link U2.H8 (NE) - U2.J9 (SW) (TBB023 / TBB022); **F.Cu**: ring in a closed dark annulus inside the GND pour, no trace; **In1 / In4**: in an anti-pad; **In2 / In3**: bare barrel in a knockout. All agreed readings: isolated on F.Cu and In1-In4. | as the photo | via_dangling (warning: joined on one layer only) | vcw023_F, _In1, _In2, _In3, _In4, _B |

**Options.**
- **Z304 / Z305:** (a) keep as no-net copper with two documented DRC exclusions (D's precedent: its 6 no-net islands,
  EXD01-EXD12); (b) give them GND (not the original: they float there; changes the fill rules and the netlist); (c)
  remove them (~4,700 mil^2 of In3 copper the photo shows: copper balance of the stack, not faithful).
- **VCW023:** (a) keep with a documented exclusion (A's precedent: VL010 / VL011, joined on F.Cu only, excluded); (b)
  remove the via (the B.Cu link H8-J9 still joins; but the drill is on every photo: not faithful).

---

## 5. The B.Cu band under C1.1

| spot | x / y | layer | drawn | photo raw -> design | category | crops |
|---|---|---|---|---|---|---|
| GND copper (ZBE03) below C1.1 (VIN, land bottom y 164.03) | x ~1258-1276, y 164-171 | B.Cu | fill edge at y ~171.35 = the **7.3** land rule; VE013's ring pokes up to 169.28 (5.25 from C1.1, via-to-land) | gap cuts at x 1262 / 1265 / 1268 / 1271 / 1274: 4.82 / 3.62 / 4.14 / 4.34 / 5.94 -> **4.9 / 3.7 / 4.2 / 4.4 / 6.0**; the photo's GND edge at y ~168.6-168.8 | one-rule difference (~23 mil^2 missing, no connectivity effect) | c1band_B |

**Options.** (a) keep 7.3 (the accepted one-rule-per-type difference, ~23 mil^2); (b) a local rule ZBE03 - C1.1 at the
photo's ~4.4 (mean of the middle cuts; the narrowest 3.7): **below the 5.0 clearance**, so it needs its own exception
unless the board clearance becomes the original's (q8c's question); (c) a local rule at 5.0: recovers ~2.3 of the
~2.75 mil (most of the 23 mil^2) without a new exception.

---

## Summary for the step-8 discussion

- **Necks carrying a pour piece: 6** (N1 1.79, N2 1.43, N3 1.94-2.04, N4 2.94, the new VCE008 band 2.48, VCE030's In4
  spoke 2.02). None is the only electrical path (all pieces keep GND vias into In1), but N3's west band end (822-1,086
  mil^2) and the VCE008 lobe (741 mil^2) hold no land / via. Widening to 3.5 needs +0.56..+2.07 (pour clearances eased
  0.3-1.04 per side, all gaps >= 5.97); to 4.0 +0.5 more (gaps >= 5.7 when split). A / D precedent: faithful build keeps
  them as documented exceptions, the fab variants widen.
- **Dead ends below 3.5: ~7 places** (largest the ZBW03 finger 2.33 vs photo ~4.0, from the 7.3 rule), plus one drawn
  In4 sliver over photo laminate (16 mil^2).
- **Lands:** U4.7 chamfer 14.3 legs (x - y 1030.0): a chamfered EP clears the 2 BUCK_SW items (3.40 -> 5.69) and 101.5
  mil^2; C20.1 ~19.0 x 19.6 (bottom edge +0.5..+1.0; the P39 type reads 0.2-0.7 large on B.Cu); H5's land is cut flat on
  B.Cu only (2.5-3.6 inside, 3.76 from the outline with the flat), round on F.Cu (2.40 stays).
- **Via pads:** VE012 / VE013's In1 copper toward their shared bar is 1.0 / 1.95 beyond the hole on the photo (drawn
  1.45 / 1.87): exception or standard pads (+44 mil^2 over the bar, DRC clean). VCW031's In3 bulge ~0.6-1.0 (ragged),
  gap 4.8-5.0 vs drawn 5.6: keep.
- **Other DRC:** Z304 / Z305 floating on the photo (no via), VCW023 joined on B.Cu only (between U2.H8 and U2.J9):
  exclusions as D / A, or removal (not faithful).
- **C1.1 band:** photo 3.7-4.9 (one 6.0) vs 7.3: keep, or a local rule at 5.0 (no new exception) / at the photo's 4.4
  (needs one).
