# Step 8 research q8lb: lands, necks, via pads, reliefs, the other DRC items (board B)

Research agent `q8lb`, 2026-12-01. Evidence only: nothing in the design was changed. Build read: the shared `out/B`
(checkpoint C4b) with its `work/B/drc.json` / `readback.json`. The copper clearance items and the board edge are agent
`q8cb`'s. Crops: `work/B/views/q8lb/`, each spot a pair `<name>_photo.png` (bare photo) and `<name>_drawn.png` (the
drawing filled over the photo, same box).

**How measured.** Photo values with `measure.py` (`cut`, `edges`, `level`) at chosen points; raw reading, then the
design value with the layer's reading offset (F.Cu -0.2, B.Cu +0.2, In1-In4 0; a width: design = raw + offset; a gap:
design = raw - offset). Drawn values from the filled board (`readback.json`) with report-only scripts on the drawing
only: (1) the narrowest drawn chord through a point (angles 0-178 deg), then the photo's plateau along that same chord;
(2) an opening test of each net's drawn copper at 1 / 2 / 2.6 / 3 / 3.5 / 4 / 4.5 mil: where the drawn copper is
narrower, and whether cutting it there splits that net's copper and what the cut-off piece holds. No script looked at
the photos' shapes.

**Board facts that matter here.** Net class clearance 5.0 (KiCad's default; the step-8 value is q8cb's question);
`min_track` 2.7; zone `min_width`: F.Cu ZFE01-03 (g17, g38, VE020's island) **0.5**, ZFC 1.2-2.0, ZFW 1.0-2.0; B.Cu
ZBC 2.0, ZBE / ZBW 3.0; In1 2.3; In4 2.5. **KiCad's "minimum connection width" constraint** (Board Setup ->
Constraints; `min_connection` in the project) **is 0 here**, so DRC lists no neck; set to a fab minimum it would make
KiCad list every narrower copper join (not tested here). **Every GND via in a neck-held piece below also joins the In1
GND plane** (checked on the readback: VCE016, VW014, VW030, VW031, VE035, VE036, VCW031, VCE025, VCE032, VCE035, ...),
so **no zone neck is the only electrical path of a net**; where a neck holds a piece with no land or via, that piece
would become floating copper (KiCad's island removal deletes it) if the neck went. The one thin **track** that is a
net's only path is the SPIFI_SIO3 leg (1d).

---

## 1. Thin copper

### 1a. F.Cu necks (pour copper)

| spot | x / y | drawn (narrowest) | photo raw -> design | what it holds / joins | pinched by (drawn gap / rule) | category | crops |
|---|---|---|---|---|---|---|---|
| **N7** | (659.5, 383.0) | **0.94** | 0.73 -> **0.53** | the N7 island (~820 mil^2: the wedge below N7, the strip x 638-660 / y 400-410 and the triangle x 602-638 / y 404-441; **no land or via**) | BUCK_MODE diagonal 6.92 / 6.89 (track); VCW030 (VDD) ring 8.43 / 8.4 | faithful hairline (drawn 0.4 wider) | n7_F, n7wide_F |
| **N2** | (1114.4, 239.8) | **0.93** (1.04-2.03 along) | 1.38 -> **1.18** (1.35-2.5 along) | **nothing**: a loop neck (g17's copper joins round it; the opening test at 1.0 cuts off no piece) | VE017 (USB_DP_CONN, L ring) 8.45 / 8.4; VE018's own relief gap 10.4 (same net) | faithful hairline | n2_F |
| **N4** | strip y 413.5, x 482-508 | **1.13** | 2.26-2.43 -> **2.06-2.23** | a 392 mil^2 dead-end sliver above R1.2 (no land / via) | CAM_MCLK 6.92 / 6.89; R1.2 (BUCK_MODE) land 8.4 / 8.4 | rule-made, ~1 narrower than the photo | n4_F |
| **N5** | (709, 242) and (718, 233) | **1.76** / **1.39** | 1.84-2.19 -> **1.64-1.99**; 2.33-2.91 -> 2.13-2.71 | the ~270-290 mil^2 dead-end block between U5.7 / U5.6 (no land / via) | SPIFI_SIO3 6.90 / SPIFI_SCK 6.92 (both 6.89) | rule-made, ~0.3-0.7 narrower | n5_F |
| **N6** | strip y 324.6, x 605-720 | **1.68** (1.87 at the W end) | 2.02-2.44 -> **1.82-2.24** | the ~695 mil^2 dead-end extension x 720-787 / y 298-325 (no land / via) | CAM_FRAME 6.91 / CAM_MCLK 6.92 (6.89) | rule-made, ~0.2-0.5 narrower | n6_F |
| **NEW: neck to the piece E of VCE011** | (900.8, 170.9) | **2.76** | 1.36 -> **1.16** (1.6-3.6 either side) | the ~1,060 mil^2 g17 piece x 866-900 / y 178-215 (**no land or via**) | TFC011 (USB0_VDDA3V3) 6.90 / 6.89; J2.1's box corner 7.36 along the chord (J2 rule 7.18) | **drawn 1.6 wider than the photo** (the rule rounds J2.1's box corner; the photo's corner is sharper) | x901_F, x901z_F |
| **NEW: neck at (702, 49.4)** | x 699.5-704.5 | **2.68** | 3.51-3.52 -> **3.31-3.32** | a 343 mil^2 piece (no land / via) | VDD via ring above 8.48 / SPIFI_SCK via ring below 8.56 (8.4) | rule-made, ~0.6 narrower | x702_F |
| **VCE016's arm (N3 type)** | (1017.75, 283.1) / (1052.25, 283.1) | **3.48 / 3.38** | 3.75 / 3.94 -> **3.55 / 3.74** | VCE016's piece (1,651 mil^2; VCE016 also joins In1): its only F.Cu tie to VE031's part of g38 | USB0_ID 6.9 / 6.89; VDD via rings (VE024-VE027) 8.43 / 8.4 | as the photo (within 0.1-0.4) | vce016arm_F |
| **g17 diagonal strip SE of DM** | (1262.75, 348.05) | **3.61** (3.70-4.01 along) | 4.53-5.02 -> **4.33-4.82** | **g17's south / west half** (21,209 mil^2: U5.4, VE036, VE035, VCW031, VCE035, VCE032, VCE025: all those vias also on In1); in series with the 4.33 GND track at x 1246.6 | USB_DM_CONN 6.9 / 6.89; H3's clearance 8.46 / 8.4 (photo 7.7, zfe's note) | rule-made, ~0.7 narrower | dmse_F |
| small F.Cu necks | (1254.6, 43.5); (924.4, 401.4); (1034.7, 300.75); (687.6, 400.0) | 3.64; 3.74; 3.06; 3.04 | 4.33-4.37; 3.70; 2.86; 2.58 | 157; 88; 16; 26 mil^2 (no land / via) | rules | as the photo or narrower | - |

Besides these, ~30 F.Cu wedge tips 2.3-3.2 thick (6-35 mil^2 each, e.g. (62, 160), (91.5, 130), (1203.8, 81.4),
(467.3, 413.9) on N4's west end): tapering fill between two clearances, holding nothing.

### 1b. B.Cu strips and necks

The B.Cu "0402-row strips" are drawn at exactly **3.94** = 0.1 mm: the copper between two lands' square pockets (gap
9.84 = 0.25 mm). The photo reads them 3.4-4.4 design: the original's own 0.1 mm, it seems.

| spot | x / y | drawn | photo raw -> design | what it holds | category | crops |
|---|---|---|---|---|---|---|
| **N1** | x 186.1, y 302-372 | **3.94** (y 327 / 348), 4.1-7.5 elsewhere | 3.58-4.40 -> **3.78-4.60** (narrowest 3.78 at y 327) | C15.2 / VW030 / VW031's piece (4,567 mil^2; both vias on In1) | as the photo | n1_B |
| GND band | y 319.5, x 990-1116 | **3.94-4.01** | 3.21-3.85 -> **3.41-4.05** (mean ~3.85) | a loop; its end pieces 19-27 mil^2 | as the photo | band_B |
| sliver x ~1173 | x 1174.6, y 186-195 | **3.94** | 3.39-3.86 -> **3.59-4.06** | a 791 mil^2 piece (no land / via) | as the photo | s1173_B |
| strip x 950.8 | x 951.1, y 150-159 | **3.94** | 3.82-4.24 -> **4.02-4.44** | 105 mil^2 | as the photo | x951_B |
| strips x 744.5 / 633.8 | y 384-391 | **3.94** | 3.56-4.19 -> 3.76-4.39 / 3.19-4.06 -> 3.39-4.26 | 43 mil^2 each | as the photo | x745_B, x634_B |
| VW014's two necks | (135.3, 175.4) / (88.8, 194.0) | **3.94 / 3.61** | 3.49-3.75 -> 3.69-3.95 / 4.59-5.26 -> 4.79-5.46 | VW014's piece (2,441 / 1,679 mil^2; VW014 on In1) | first as the photo, second ~1.2 narrower | vw014_B |
| (1068.5, 151.5) | | **3.94** | 3.53-4.04 -> 3.73-4.24 | 663 mil^2 (no land / via) | as the photo | x1068_B |
| strip y 263.4 | x 1035-1067 | **3.71-3.88** | 4.67-5.31 -> **4.87-5.51** | 262 / 168 mil^2 | rule-made, ~1.1-1.6 narrower | y263_B |
| (281.2, 170.7) | | **3.23** | 3.45 -> 3.65 | 66 mil^2 | ~0.4 narrower | x281_B |
| (690, 407) | | **3.58-3.62** | 2.81-2.92 -> 3.01-3.12 | 25-29 mil^2 | ~0.5 wider | x690_B |
| **horns over laminate** | (305-320, 265-278); (993.5-999, 104-123) | necks **2.91 / 2.85** | **laminate** (zonecheck EXTRA 60 / 48 mil^2) | nothing: drawn fill the photo does not have | rule-made wedges (the rules fill where the photo's pour stops) | x311_B, x997_B |
| (53.9, 262.75) | | 3.96 | unclear (2.0-2.4 off the axis) | 49 mil^2 | - | - |

### 1c. Inner layers

| spot | x / y | layer | drawn | photo (= design) | what it holds | category | crops |
|---|---|---|---|---|---|---|---|
| **VW011's S neck** beside slot K1 | (312.5, 221.5-223.5) | In1 | **2.34-2.39** | **2.56-3.22** (streaked) | a 208 mil^2 piece (no via) | pinched by the slot K1 keep-out (the user's 3a) and VW011's relief gap piece | vw011_In1 |
| **VW011's N neck** | (312.6, 189.5-191.5) | In1 | **2.34-2.40** | **1.74-2.34** (one streaked spot 1.74) | nothing: a loop | as the photo | vw011n_In1 |
| left end | (43.3, 224.2); (44.9, 340.7) | In1 | 3.22; ~2.1 | (cut off the axis) | 256; 12 mil^2 | - | in1left_In1 |
| left end | (61.5, 401.1) | In4 | 3.78 | 4.09 | 169 mil^2 | ~0.3 narrower | in4left_In4 |
| **VCW021's SW / SE spoke feet** into band 1 | (548, 218.5) / (569, 218.5) | In4 | **4.17 / 3.74** (the spokes 7.5) | SW spoke narrower on the photo (rp4: 6.06 at r 15.4, 4.87 at r 17; my cuts 1.6-5.8, streaked); SE spoke 9.1-9.9 wide | nothing (VCW021 joins by its NE / NW / SE spokes) | known (rp4 D1) | vcw021_In4 |

### 1d. Tracks below 3.5 (and the N8 strip)

| track | where | drawn w | photo raw -> design | carries | neighbours | crops |
|---|---|---|---|---|---|---|
| **TFC016 SPIFI_SIO3 leg** | x 653.88, y 113.3-145.2 | **3.15** | 3.36-3.80 -> **3.16-3.60** (fc: raw 3.05-3.82, median 3.36) | **the only path of SPIFI_SIO3 to VCW010** (a signal) | GND copper W 5.79, SPIFI_MISO E 5.62 (drawn): 3.94 -> 5.40 / 5.23; 4.33 -> 5.20 / 5.03 | - |
| **TFF001 N8 strip** | x ~813, y 50-152 | **3.54** | README: 3.3-3.7 | a parallel GND path only: R26.1 / L7.1 / C13.1 are also chained by GND tracks TFC004-006 at x 792 to VCE002 (agreed g06) | USB0_VSSA land side 7.85 (E), same-net pockets W: widening costs no clearance | n8_F |
| **TFF002 / TFF003 N8 stubs** | y 83.4 (x 812.75-846.9) / y 118.05 (x 813.1-830.5) | **2.76** | 2.77-3.10 -> **2.57-2.90** | nothing (dead ends, 4) | in their own channels; TFF002's tip 7.6 from the VSSA trace | n8_F, n8stubs_F |

### 1e. What a fab minimum would do (from the drawn-copper opening test)

- **Zone `min_width` 3.5** (KiCad drops copper thinner than that and then its islands): on F.Cu the land-less pieces
  behind N4 (392), N5 (~270), N6 (~695), N7 (~820), the (702, 49) neck (343), the piece E of VCE011 (1,060), two small
  ones (16 / 26): **~3,600 mil^2 of F.Cu the photo shows**; VCE016's arm (3.38-3.48) breaks too: VCE016's piece (1,651)
  then joins g38 only through In1. In1: VW011's S piece (208). B.Cu: the two horns over laminate (34 / 28, a gain) and
  (281, 171) (71). Nothing becomes unconnected. N2 (a loop) just vanishes.
- **4.0** additionally: the g17 SE strip (3.61): g17's south / west half (21,209 mil^2) parts from the rest on F.Cu
  (still joined through its six GND vias on In1); (1254.6, 43.5) 157, (924.4, 401.4) 88; **every B.Cu 3.94 strip**: N1
  (C15.2 / VW030 / VW031's piece 4,567), VW014's piece (2,441 + 1,679), the x 1173 sliver 791, (1068.5, 151.5) 663, the
  y 263 strip 262 / 168, x 951 / 745 / 634, the band's ends; In4 (61.5, 401) 169; In1 (43, 224) 256. The B.Cu strips
  need only +0.06 (pocket gap 9.84 -> 9.81 on one side) to stay at 4.0.
- Tracks are not touched by `min_width`: TFC016 (3.15), TFF001 (3.54) and the stubs (2.76) need their own `w`.

### 1f. Options for the thin copper

- **A. Faithful: keep every neck at its photo / rule width** (the user's step-5a / 6 choices so far: N2, N4-N8 at the
  photo width). No DRC item while `min_connection` is 0; the fab notes list them: F.Cu N7 0.94 (photo 0.53), N2 0.93
  (1.18), N4 1.13 (2.1-2.2), N5 1.39-1.76 (1.6-2.1), N6 1.68 (1.8-2.2), E of VCE011 2.76 (1.16), (702, 49) 2.68 (3.3),
  VCE016's arm 3.38-3.48, the g17 strip 3.61; In1 VW011 2.34; B.Cu strips 3.94; tracks TFC016 3.15, N8 3.54 / 2.76.
  Below most fabs' minimum (3.5 JLCPCB multilayer, 4 PCBWay, as read for D).
- **B. Widen each neck to 3.5 / 4.0 by easing the rule that pinches it** (D's fab-variant mechanism; every gap stays
  >= 5.0):

  | neck | drawn | +to 3.5 / 4.0 | where the room is (slack above 5.0) |
  |---|---|---|---|
  | N7 | 0.94 | +2.56 / +3.06 | track side 1.89 (6.89 -> 5.0) + VCW030 side 3.4 (8.4 -> 5.0) |
  | N2 | 0.93 | +2.57 / +3.07 | VE018's own relief gap (same net, 10.4 -> 7.3 on that side: no clearance cost) or VE017 8.4 -> 5.4 |
  | N4 | 1.13 | +2.37 / +2.87 | track 1.89 + R1.2 land 3.4 |
  | N5 | 1.39 | +2.11 / +2.61 | two tracks 1.89 + 1.89 (each ~5.6-5.8 after) |
  | N6 | 1.68 | +1.82 / +2.32 | two tracks 1.89 + 1.89, along ~115 mil of both (KiCad's rules are per net and layer: the whole CAM_FRAME / CAM_MCLK runs move unless a local zone is used) |
  | E of VCE011 | 2.76 | +0.74 / +1.24 | J2.1's corner (7.36 -> 6.1) |
  | (702, 49) | 2.68 | +0.82 / +1.32 | two via rings 3.4 + 3.4 |
  | VCE016's arm | 3.38 | +0.12 / +0.62 | VDD vias 8.4 -> 7.8 |
  | g17 SE strip | 3.61 | - / +0.39 | H3's clearance 8.4 -> 7.7 (= the photo: the strip then reads 4.31 as the photo's 4.33) |
  | B.Cu strips | 3.94 | - / +0.06 | one pocket side 9.84 -> 9.78 |
  | In1 VW011 S | 2.34 | +1.16 / +1.66 | VW011's relief gap piece (same net) |

  A neck-only alternative (as C's research said): a small zone of the neck's net over the neck at the target width,
  so the easing does not move a whole net's edge.
- **C. Raise `min_width` to the fab minimum** and lose the land-less pieces (1e: ~3,600 mil^2 of F.Cu at 3.5; at 4.0
  also the g17 / B.Cu strip pieces part on their layer unless widened as in B). Not faithful; electrically nothing opens.
- **D. Mixed, as A / D / C did**: the faithful build keeps them as documented exceptions, the fab variants widen (D:
  "necks widened to 4 mil"; C: kept at the photo width, listed in the fab notes, widened in step 9's fab sets). By D's
  rule ("a neck that is a track's or pad's only joint is widened"): **only TFC016** (SIO3's only path) is such a joint;
  every zone neck is backed by In1 vias or holds no land.
- Small extras: the two B.Cu horns over laminate (60 / 48 mil^2) could get a notch or go with a `min_width` of 3.0 on
  ZBW / ZBE (now exactly 3.0: they survive at 2.85-2.91); the N8 stubs and TFC026 see section 4.

---

## 2. Reliefs with one spoke ("starved thermal" in KiCad's terms)

**46 joins have exactly one spoke** (`B/decisions/joins/*.yaml`): **F.Cu 17** (vias VW008, VW012, VW017, VCW024,
VCW029, VCE015, VCE016, VCE025, VE012, VE020, VE029; pads C22.1, C22.2, R26.1, L7.1, C13.1, U5.4) and **B.Cu 29** (vias
VW002, VW007 (its E spoke 36 wide: half solid), VW008, VCW002, VCW027, VCW031, VCE015, VE005, VE011, VE014, VE018,
VE035 (SE spoke 9.84); pads U2.A2-A5, C6.2, C8.2, C9.2, C19.2, C24.1, U6.1, L3.5, L3.8, L4.1, R24.1, J3.1, J5.1, U1.2).
Six more pads sit in a **closed pocket** (no spoke, joined by their own tracks only): B.Cu C17.1, C27.1, R22.1; F.Cu
U3.1, U3.13, U3.15.

**Why KiCad's DRC does not flag them.** The tool draws every join with `join: spokes` as fill keep-outs (rule areas)
between the spokes and gives the pad / via a **solid** zone connection (`kicad_build.py`, joins: "the item joins
solid and the relief gap between the written spokes is drawn as fill keep-outs"). KiCad's starved-thermal check
(minimum resolved spokes) only looks at items connected with KiCad's own thermal relief, so it never applies; DRC
counts no thermal item now (`drc.json`: none). It would start only if pads were switched to KiCad's own reliefs.

**What the photo shows (one spoke, really).** At each of the 46, a tangential cut through the middle of the relief gap
at N / E / S / W (`measure.py cut`, gap from the join, half-land from the drawing):
- The listed spoke reads **5.5-6.5 design** on the photo (drawn 5.91) at every join.
- In every other 0 / 90 direction the photo and the drawing agree: both bare, or both the same-net track / link that
  enters the land (4.1-4.5 wide: U2.A2-A4's escapes, R26.1 / L7.1 / C13.1's x 792 chain, C22.1, VE011 W, L3.5 W;
  wider links 8-10: C19.2 S, U6.1 E, VE005 W, VE014 E, U5.4 N, VCW031 E to C24.1). **No direction has a photo spoke
  the drawing lacks.** Where the two readings differ by more than ~1, the cut hit other copper: VCW031 E (its link to
  C24.1) and VE011 E (its NE track) were looked at on the crops: as drawn; L3.5 S (photo 7.3 / drawn 10.0), L4.1 S / W
  (12.7 / 11.5 vs 10.5), VW007 E (its 36-wide half-solid side: photo 1.5 / drawn 14) and J3.1 (a 45-degree oval: the
  0 / 90 test points miss it) were not looked at one by one: in each the drawing has copper there, so none is a photo
  spoke the drawing lacks, but VW007's E side (step 6's half-solid join) is worth a glance on its crop.
- So the original really has these one-spoke (and closed) pockets.

**Could a second spoke be added?** In another 0 / 90 direction there is same-net pour just beyond the gap at **19** of
the 46 (B.Cu VCW031 E, C24.1 W, C19.2 S, U6.1 E, VE005 W, VE011 E, L3.8 N, R24.1 W, C9.2 W, L4.1 S, VE035 E, VW008 E,
J5.1 N, U1.2 N, J3.1, VW007; F.Cu VE012 E, VE020 N / S, U5.4 N): a second spoke there bridges a gap the photo shows
bare (~6 x 10 = ~60 mil^2 of new copper each). At the other **27** there is none (the gap faces another net's
clearance, the board edge or bare laminate): a second spoke would end in laminate.

**Options.** (a) **Keep faithful** (as now): no DRC item; the step-9 fab notes say these lands have one spoke (solder
balance on 0402s, U2's A row). (b) Second spokes where same-net copper lies beyond (19 places; not faithful; ~60 mil^2
each). (c) KiCad's own thermal reliefs for the pads (4 spokes by default): changes 23 pads' pockets, would make
KiCad's starved-thermal check meaningful, and draws spokes the photo does not have. Crops: `rel_<item>_<F|B>`
(`rel_VW017_F`, `rel_VE012_F`, `rel_VCE016_F`, `rel_VCE025_F`, `rel_VCW024_F`, `rel_VCW029_F`, `rel_VCE015_F`,
`rel_VE029_F`, `rel_VE020_F`, `rel_VW008_F`, `rel_VW012_F`, `rel_C221_F`, `rel_C222_F`, `rel_U54_F`; B.Cu `rel_VCW031_B`
... `rel_VW007_B`, groups `rel_U2A2-A5_B`, `rel_C9C8C6_B`; R26.1 / L7.1 / C13.1 in `n8_F`).

---

## 3. Via pads and lands

| spot | x / y | layer | drawn | photo raw -> design | DRC / zonecheck | category | crops |
|---|---|---|---|---|---|---|---|
| **U3's bond fingers** (18) | x 296.8-308.3, y 220.6-374.0, pitch 9.02 | F.Cu | **4.08** x 11.45; gaps **4.94** | widths (18 fingers x 3 cuts): x 302.5 / 306 mean **4.09 / 4.06 raw -> 3.89 / 3.86** (single 3.6-4.5); x 299 (2.2 from the die-side end) 3.67 -> 3.47; gaps (`cut --dark`, 34 cuts) mean **4.92 raw -> 5.12** (4.6-5.5) | the 17 U3 clearance items (q8cb's) | land width: the photo is ~0.2 narrower | u3fingers_F |
| **U4.7 (EP)** | (1302.55, 217.68) | B.Cu | land 36.2 wide (= the photo); **drawn GND copper 41.05-48.5 wide** at y 205-215: the pour fills both sides up to the 7.87 land rule from U4's pins (drawn gaps 7.9 / 7.88) | EP 36.18-36.35 -> **36.4-36.55**; EP-to-pin gaps **10.7 / 10.07 -> 10.5 / 9.87** (W / E), bare laminate | zonecheck EXTRA **277 + 154 mil^2** (the largest land difference found) | rule-made fill (README known place "U4.7's sides") | u4_B |
| J1, J3-J9 (the ovals with VW001 / VW003 / VW032 and the L vias inside), J6, J2 | | B.Cu / F.Cu | footprints | zonecheck boxes: J4 / J5 / J9 0; J7 / J8 4-5; J1 56 in 6 blobs <= 3 thick; J3 95 in 6 blobs (largest 30 mil^2, 1.6 thick); J6 48 in 9 corner slivers ~2 thick; J2 15 | - | **no visible difference** | - |
| **VCW007's In3 pad** | (731.8, 66.9) | In3 | d 19.2 (r 9.6) | pad edge (`edges`, rays) toward the trace S / SSW / SSE **r 9.05 / 9.31 / 9.05**, N 8.15 (streaked); In3 review D1: 9.0 down, 9.1-9.8 elsewhere; gap to the P2_9_P1_0 trace **3.59-4.09** (mine), median 3.96 (D1) | drawn gap 3.2 (q8cb's item) | pad ~0.5 smaller toward the trace | vcw007_In3 |
| **VCE023's bulge** | (928.2, 314.6) | In3 | d 19.2, gap to VCE026's pad 4.6 | In3 review D2: r 9.2-9.6 upper-left, **10.9-11.0 toward VCE026** (x 928-931, along the grinding streaks: smear?); gap **3.4-3.7** there, 5.2-5.5 at x 925-926 | drawn 4.6 (q8cb's) | photo quirk (likely smear) | vce023_In3 |
| **TH2's In3 pad** | (475.88, 361.86) | In3 | 60.03 (one size on F / B / In3) | outer edge r **31.4 W, 31.6 N, 30.65 S** (cuts through the ring; E merges with T3002's flare) -> **d ~62.0-63.0** (survey 62.4; review 62-63) | none | pad ~1-1.5 per side larger on In3 | th2_In3 |
| via annulus / diameter | all 138 | all | rings 15.5 N / 17.6 L, drill 7.1 (annulus 4.2 / 5.25); inner pads 19.2 / 20.6 where joined (6.05 / 6.75); `remove_except_start_end`: no pad on unjoined inner layers | - | **no annular_width / via_diameter item** (rules: annulus 4, via d 14) | - | - |

**Options.**
- **U3's fingers:** (a) keep 4.08 (17 clearance items at 4.94 stay for q8cb's rule); (b) **3.94 (0.1 mm)** wide, as the
  photo's 3.86-3.89: gaps 5.08 >= 5.0, so the 17 U3 items clear even at the board's 5.0 (one footprint value, 18
  lands; the fan-out's 3.94 neck-downs already meet them); (c) 3.89 (the mean): gaps 5.13.
- **U4.7:** (a) keep (one land rule per type; ~430 mil^2 of extra GND fill); (b) a local rule pour-to-U4.1-U4.6 at the
  photo's ~10 (9.87 / 10.5): the fill left between pins and EP falls below `min_width` 3.0 and vanishes, the EP's sides
  come out bare as on the photo (to test); (c) a pad join on U4.7 with the photo's pocket (spokes only where the photo
  joins the EP to the pour, its chamfered bottom-left / top).
- **VCW007:** (a) keep the board's inner pad (19.2); (b) a per-via In3 pad (`dia_layers`, d ~18.1-18.4): drawn gap 3.2
  -> ~3.6-3.75 (photo 3.6-4.1). Below 5.0 either way: q8cb's clearance decision covers it.
- **VCE023:** keep round (a bulge cannot be drawn on a via pad; it lies along the grinding direction).
- **TH2:** (a) keep 60.0 (In3 ~230 mil^2 less than the photo); (b) a pad stack with In3 62.4 (KiCad 10: front / inner /
  back sizes), F.Cu / B.Cu unchanged.

---

## 4. The other DRC items

KiCad's `drc.json` position of a `track_dangling` item is the track's **start** point; the free end is its other end.

| item | where (DRC pos -> board) | photo | drawn | DRC | crops |
|---|---|---|---|---|---|
| **TFF002** (N8 stub, GND 2.76) | (812.75, 83.4) -> free end (846.9, 83.4) | the stub ends at **x 848.34** (light->dark, `edges` along y 83.4; drawn round end 848.28), then **bare laminate 7.6** to the VSSA trace TFC008 (x 856-860.6): **a real dead end** | as the photo | track_dangling (warning) | n8_F, n8stubs_F |
| **TFF003** (N8 stub, GND 2.76) | (813.12, 118.05) -> free end (830.5, 118.05) | ends at **x 831.98** (drawn 831.88), laminate beyond: **a real dead end** | as the photo | track_dangling | n8_F, n8stubs_F |
| **TFC026** (GND 6.69, TFC024's 45-deg end strip) | (609.25, 230.77) -> free end (620.67, 242.19) | ends at **(623.11, 244.61)** (drawn round end (623.04, 244.56)), laminate beyond to SCK's clearance (630.7, 252.2): **a real dead end** in its own channel (`pour_gap` 6.89) | as the photo | track_dangling | tfc026_F |
| **ZP401's two islands** (+2V8, In4) | KiCad shows the zone's anchor (160.0, 16.35); the islands: **x 23.0-50.1, y 206.3-232.9 (325 mil^2)** and **x 23.0-39.1, y 276.1-294.7 (243 mil^2)** | copper (`level` mean 228 / 220 vs the plane 233; the hole 42); enclosed by the H-hole, VW014 and VW017 anti-pads and the left pull-back; **no via or land in or touching them**; In1 has no copper there at y 286 (114: laminate) | kept as +2V8 fill (`island: never`, the user's C4a 4a) | isolated_copper x2 (warning) | tongues_In4, tongues_In1 |
| **VCW025** (CAM_FRAME) | (566.0, 272.4) | **In2**: the agreed In2 g04 run VCW001 -> VCW025 -> VCE020 passes through its pad (tracks T2004 / T2005 end on it); **F.Cu**: ring in a closed dark annulus (ring to r 7.9, dark to r 15.8); **In1 / In4**: barrel in an anti-pad (dark to r ~12.1 / 11.5); **In3**: bare barrel; **B.Cu**: ring, dark beyond (all agreed readings: isolated on F.Cu, In1, In3, In4, B.Cu) | flashed F.Cu / B.Cu / In2, joined on In2 only | via_dangling (warning: "connected on only one layer") | vcw025_F, _In1, _In2, _In3, _In4, _B |

**Options.**
- **N8 stubs / TFC026:** (a) keep with three documented exclusions (they are on the photo; A / C / D excluded the
  original's quirks the same way); (b) drop the stubs (the strip TFF001 stays; ~50 mil of 2.76 copper less) and keep
  TFC026 (6.69, an exclusion), or drop all three (~50 mil^2 of F.Cu less in all; not faithful). Widening the stubs to a
  fab minimum (1d) does not touch the dangling items.
- **In4 islands:** (a) keep with two documented exclusions (C's EXC01 / EXC02 for its no-net In3 copper; D's no-net
  islands); (b) no-net zones instead of +2V8 fill (the user's C4a 4a kept them as +2V8 islands; KiCad flags a no-net
  island the same way, so an exclusion either way); (c) remove (568 mil^2 of In4 copper the photo shows).
- **VCW025:** (a) keep with a documented exclusion (C's EXC03 for VCW023, joined on B.Cu only; A's VL010 / VL011); (b)
  remove the via (the In2 run stays continuous if its two tracks are joined at the centre; but the drill is on every
  photo: not faithful).

---

## Summary for the step-8 discussion

- **Thin copper:** F.Cu necks below 2 mil drawn: N7 0.94 (photo 0.53), N2 0.93 (1.18, a loop), N4 1.13 (2.1-2.2), N5
  1.39-1.76 (1.6-2.1), N6 1.68 (1.8-2.2); **new**: the neck to the land-less piece E of VCE011 (drawn 2.76, **photo 1.16**)
  and (702, 49) 2.68 (3.3). VCE016's arm 3.38-3.48 (as the photo), the g17 SE strip 3.61 (photo 4.33-4.82: H3's rule).
  B.Cu: the 0402-row strips are drawn at exactly 3.94 (0.1 mm; photo 3.4-4.6), y 263 3.7 (photo 4.9-5.5), two horns
  over laminate (60 / 48 mil^2). In1 VW011 2.34 (photo 1.7-3.2); In4 VCW021's spoke feet 3.7-4.2. Tracks: **TFC016 SIO3
  3.15 (photo 3.16-3.60), the only thin track that is a net's only path**; N8 strip 3.54, stubs 2.76 (photo 2.6-2.9).
  No zone neck is an only electrical path (all pieces' GND vias join In1); the land-less pieces behind the F.Cu necks
  total ~3,600 mil^2 (lost under a 3.5 `min_width`). Widening to 3.5 / 4.0 fits everywhere with every gap >= 5.0.
  KiCad's minimum-connection-width check is off (`min_connection` 0).
- **One-spoke reliefs: 46** (F.Cu 17, B.Cu 29; plus 6 closed pockets). No DRC item (tool keep-outs + solid
  connection). The photo shows exactly the drawn spoke at each (5.5-6.5 design); a second spoke would reach same-net
  pour at 19, at 27 it would end in laminate.
- **Lands / pads:** U3's fingers read **3.86-3.89** (drawn 4.08; photo gaps 5.12): a 3.94 finger clears the 17 U3
  items at 5.0. U4.7's sides: the pour fills 2.4-6 per side over laminate (EXTRA ~430 mil^2; photo EP-to-pin gaps 9.9 /
  10.5 vs the 7.87 rule). No visible difference at J1-J9, J2, J6. VCW007's In3 pad r ~9.05 toward the trace (9.6);
  VCE023's In3 bulge 1.3 (smear?); TH2's In3 pad d ~62-63 (60.0). No annulus / via-diameter item.
- **Other DRC:** the 3 dangling tracks are real dead ends in laminate on the photo (tips match within 0.1); In4's two
  +2V8 islands (325 / 243 mil^2) are copper with no via; VCW025 is joined on In2 only (a pass-through of the In2
  CAM_FRAME run), isolated on the other five layers: exclusions (C / A precedents) or removal (not faithful).
