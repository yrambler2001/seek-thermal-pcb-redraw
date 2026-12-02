# S304_half step 6 (S3c) review 1 -- reviewer r3c304h, 2026-12-02

Independent review of the frozen build `--work s3c`: outer pours and areas (F.Cu, B.Cu), reliefs and joins, keep-outs,
teardrops, the supposed In1 plane. Photos and drawing only (view.py, items.py, measure.py, zonecheck, trackcheck,
innercheck); the X-ray reading `netlist/xray/Inner.yaml` was read for its via tiers only. Crops:
`work/S304_half/views/r3c304h/`. Units mil; design = raw + offset (B.Cu +0.1; F.Cu masked pair-mid -0.2, F bare 0).

Result: **5 wrong** (F+B 1, B.Cu 3, In1 1), 7 doubtful / minor, the rest ok.

## Wrong

**W1 -- F.Cu and B.Cu: H2's copper clearance is too small (drawn r 41.45, photo r ~45.0).**
- Photo F.Cu (bare cream copper, olive laminate ring round the NPTH): 36 rays from H2's centre, last dark->light edge:
  r 42.1-47.5, circle fit centre (649.7, 563.9) r **45.04** (rms 1.6). Clean spots: upper-left (620, 528.5) r 47.4,
  right (695, 564.5) r 45.0, top r ~48; only the lower-left (617-630, 590-600) reads ~42, where white residue fills the
  ring. Crops `f_h2.png`, `f_h2_ul.png`, `f_h2_r.png`, `f_h2_ll.png`.
- Photo B.Cu (stain over the left half): the clean upper-right quadrant (angles -70..+20) reads r 41.7-45.7, the same
  as F.Cu over the same angles (42.3-45.1); B.Mask shows a mask-over-laminate ring of the same size there (`bm_h2.png`).
- Drawing: rules `pour_H2_F` / `pour_H2_B` hole_clearance 0.2032 mm (8.0) -> fill edge r 33.45 + 8.0 = 41.45 (green
  circle in `f_h2.png`); zonecheck F lists the EXTRA ring (626.6, 537.0) and blue arcs round H2 in `zc_F.Cu.png`.
- **Change**: H2 hole clearance on F.Cu and B.Cu 8.0 -> **11.5** (0.2921 mm), i.e. fill edge r 45.0 (In1's 10.75, r 44.2,
  is close to it).

**W2 -- B.Cu, U2 cluster: a relief gap and a channel hole that the photo does not have.**
- (a) **C8.2 (620.49, 34.95), south-west quadrant.** The drawing has KiCad's thermal gap in all four corners of C8.2;
  the photo (B.Cu and the unsanded B.Mask, which shows mask over copper there) has copper in the SW corner region
  x 602-617, y 38.5-54, with only two small bare pockets: a round one centred (604.9, 41.6) d 4.6 (measure holes /
  cut --dark: 4.4 x 4.7) and a vertical oval centred (613.6, 54.8) 4.2 x 9.0. Zonecheck: the largest B MISSING blob,
  (609.7, 47.1) 126 mil^2, thick 8.9. The NW, NE and SE pockets are on the photo and right. Crops `m_c8.png`,
  `b_u2_bare.png` / `b_u2_fill.png`.
  **Change**: join C8.2 on B.Cu without the SW gap (e.g. `join: spokes` with the gaps NW / NE / SE only, or a small GND
  zone over x 602-617, y 38.5-54 joining ZB08), with the two pockets as holes at the positions / sizes above.
- (b) **ZB01's hole (583, 50.5)-(599, 50.5)-(599, 83.5)-(588, 83.5)-(588, 66)-(583, 66)** (the channel between U2.1 /
  U2.4 and U2.2): its top edge removes a GND finger that both photos show (B.Mask: teal finger with white rims,
  `bm_592.png`): copper x 583.5-600, y 50.8-54.4 (cut at x 586 / 590 / 594: 3.3 / 3.8 / 3.7 raw, centre y 52.6, 6.4-7.1
  below C8.1's copper), rounded tip at x ~583.5, joined to the GND copper at x 600. Zonecheck MISSING (592.2, 52.8)
  52 mil^2. Its right edge (x 599) also sits ~2.5-3.4 left of the photo's channel edge at y 55-66 (photo 602.1 /
  602.4 / 601.4 at y 57 / 63 / 66; zonecheck EXTRA (600.9, 60.6) 35 mil^2).
  **Change**: hole top edge y 50.5 -> **54.6** between x 584 and 600 (the finger's lower edge; keep the finger's rounded
  tip at x 583.5), right edge x 599 -> ~602 for y 55-66 (ZB08's left edge x 600.5 likewise to ~602 there).

**W3 -- B.Cu: the GND lands' links to their vias / neighbours are drawn as 7.1 relief spokes; the photo has bars of
~8.4-13.6.** The ordinary land spokes are right (photo 6.3-7.7 raw = KiCad's 7.1, relief gap ~9.0), but every link that
joins a GND land to a GND via or to the next GND land is a wider bar (the user's widths answer: the halves' bars /
links joining GND lands are areas at the photo width). Photo = cut across the link where neither the land nor the via
ring is in the cut (or in the middle of the land-ring gap when that is shorter than ~3), design = raw + 0.1; drawn =
the same cut through the drawn fill:

| link (spoke of the land <-> spoke of the via / land) | cut at | photo design | drawn |
|---|---|---|---|
| C1.2 E <-> V033 W (axis y ~333.8) | x 157-160 | ~12.5 (12.4-14.1) | 7.0 |
| C4.2 E <-> V046 W (y ~405.3) | x 157-160 | ~12.5 (12.5-12.9) | 6.7 |
| C5.2 E <-> V057 W (y ~476.1) | x 157-160 | ~12.5 (12.3-15.3) | 6.7 |
| C2.1 N <-> V023 S (x ~43.2) | y 296.4 | 12.2 | 7.0 |
| C10.2 S <-> V067 N (x ~176.5) | y 578.5 | 12.2 | 7.0 |
| U4.3 E <-> V062 W (y ~493.6) | x 482.5 | 11.8 | 5.9 |
| C8.2 E <-> V003 W (y ~34.7) | x 631.2 | 13.6 | 6.9 |
| C3.1 N <-> V005 S (x ~678.8) | y 60.7-62.1 | 10.2 (10.2-10.9) | 6.5 |
| R5.1 E <-> C3.1 W (y ~75.2) | x 660-666 | 9.4 (9.4-11.1) | 7.1-7.6 |
| R5.1 W <-> the U2.2 / ZB08 copper (y ~74.8) | x 630 | 10.8 | 7.1 |
| R7.2 E <-> V054 W (y ~458.8) | x 460.7 | 9.1 | 6.4 |
| C13.2 E <-> V068 W (y ~597.1) | x 471.0-471.4 | 8.4 (8.4-8.7) | 6.9 |

Zonecheck shows the difference as 2-3.5-mil MISSING slivers on both sides of each link, e.g. (157.5, 339.0),
(157.6, 400.4), (157.5, 470.9), (163.5, 394.9), (630.2, 79.4), (630.3, 70.3), (656.9, 79.6), (667.7, 70.6),
(674.7, 61.7), (683.5, 61.1), (483.1, 497.8), (52.5, 290.6), (48.1, 296.0). Crops `m_ccol.png`, `m_c42.png`,
`m_lands.png`, `b_u2_bare.png` / `b_u2_fill.png`, `m_v054.png`.
**Change**: for each row, widen both spokes of the link to the photo width in the table (land: `join: spokes` on B.Cu,
gap 9.0, spokes N E S W with `spoke_w` 7.1 except the link spoke; via: its B.Cu `join: spokes` entry's `spoke_w` for the
spoke facing the land), centred on the axis given; the other spokes stay 7.1.

**W4 -- B.Cu: U2.5's (the EP diamond, GND) bar to the GND strip left of U2 is missing.** The photo joins U2.5's left
vertex to the GND strip at x ~560-566 by a bar between U2.1 (+2V8) and U2.4 (VIN): cut across it at x 577 / 581.2 /
585: 6.3 / 7.9 / 12.2 raw (y 89.8-96.1, 89.6-97.5, merging into the diamond), 6.5 design from U2.1's bottom and U2.4's
top (dark plateaus 6.57 / 6.56 raw at x 581.2). The drawing has no fill at x 581.2 and a 2.8-wide sliver at x 577
(the `pour_U2_B` rule keeps all zones 9.1 from U2's pads; the outer gaps of U2.1 / U2.4 to the strip are right with it:
photo 9.0-9.3 / 8.7 raw). Zonecheck MISSING (576.4, 91.4). Crop `m_u2bar.png`.
**Change**: a GND area on B.Cu, y 89.7-97.4 (centre 93.5, ~7.8 wide; ~6.3 wide at x 577), from the strip (x ~566) to
U2.5's left vertex (x ~585), 6.5 from U2.1 / U2.4; it needs its own clearance (e.g. limit `pour_U2_B` to the main pour by
zone name, or a rule for this zone of 6.5 to U2's pads).

**W5 -- In1.Cu: V009 is joined to the plane although the X-ray clears it and nothing needs the join.** Of the 7 GND
vias the X-ray reading clears from the GND plane: V011 / V051 (P3's corner-tab T-bars ZB04 / ZB05 with P3.MP + P3.2 /
P3.24) and V022 (P3.7, track TB034) and V060 (the U3.4 + ZB09 island, `m_v060` crops) have no other GND copper on
F or B (checked with items.py and the B.Cu photo: those bars / islands are bounded by bare gaps all round), so they
must join In1 (V011 / V051 / V054 / V062 are the X-ray's weak-ring vias, "joined to one inner layer", so a join on the
single inner plane matches; V022 / V060 have full rings: forced, see D7). V054 (B relief spokes into the main B pour,
`m_v054.png`) and V062 (B spokes, U4.3) have their own B paths. **V009** (279.71, 166.99) (the die-pad stub via, inside
the F keep-out and the B potting circle, no B copper) has a full ring on the X-ray (tier 2); the die-pad group (ZF02,
U5.1 / 18 / 20, V009, V054) keeps its GND path through V054's B spokes and V054's In1 join. My 8-bit X-ray crops
(`m_xray_gnd.png`, `m_xray_amb.png`) are saturated in the potting area and cannot separate one plane at V009; the
reader's raw-count ranking can.
**Change**: In1.Cu `join: none` at V009 with the gap that gives the signal vias' anti-pad (d 31.4, In1 hole clearance
12.65). innercheck will then report number 1 open at V009 (joined through F / B only): accept as S206_full's H1.

## Doubtful / minor (no change asked unless the orchestrator wants it)

- **D1 teardrops, vias (B.Cu)**: 6 junctions (V025, V065, V066, V024, V017, V020), width at 0.5 / 1 / 2 / 3 / 5 mil
  from the ring: photo e.g. V065 7.8 / 7.0 / 6.2 / 5.3 / 3.7, drawn (class L 8, W 12) 6.8 / 6.2 / 5.1 / 4.4 / 3.4; the
  photo is on average 0.8 fuller at 1-3 mil (V017 1.3-1.5): within ~1, ok; if wanted, via class W 12 -> ~13.5.
- **D2 teardrops, rect lands with thin tracks**: R7.1, U4.4, P3 left column match the W 11 class (within ~0.5); P3 right
  column (P3.9, P3.13) the photo is 1.0-1.5 fuller at 0.5-1 mil. **U3.5 / U3.6** (USON, thin SCLK / MOSI): photo
  5.8-6.0 / 4.7-5.4 / 4.0 / 3.3-3.7 vs drawn 8.0 / 6.8 / 5.3 / 4.4 at 0.5 / 1 / 2 / 3 (photo land ends at the drawn ends):
  drawn ~1.5-2 fuller. **U4.1's top** (thin TB068 from R7.1) inherits U4.1's W 16 class (chosen for the 9-mil link to
  V061, which is all flare): drawn 11.2 / 9.3 / 6.9 / 5.2 vs photo 8.6 / 7.3 / 5.3 / 3.4. Zoom-only; optional: U4.1 ->
  the W 11 class, U3's thin-track lands -> a smaller class (~W 7, L 3). Wide-track lands (U3.3, U4.5, U2.3, W 16):
  photo 0.5-1.5 fuller, ok. TP1 (round) ok. U5's bond lands and L1-L3: no teardrops, photo no flare (L3.1 3.6-4.0
  flat) -- right.
- **D3 B.Cu pocket between V061, R7.1 and TB068** (394-406, 464-481): the photo's bare pocket begins at x 394.2 (y 474);
  the drawn GND fill keeps a 7.3-tall finger to x 398.4 (zonecheck EXTRA (394.7, 475.3) 33 mil^2). Optional hole.
- **D4 ZB02 (+2V8 comb at R2) ends**: the bar's width 7.3-8.0 raw (drawn 7.9) is right; at its top the photo's left edge
  runs (29.5, 384) -> (37, 361), ~2-2.5 left of the drawn (28.15, 384.5)-(30.5, 377)-(35.5, 371); ZB01's hole edge x 22
  (y 372-384) is ~2-3 left of the photo's GND edge (x 24-25.5). 17 mil^2 each (zonecheck (32.5, 373.5), (26.4, 366.6));
  bottom end similar (EXTRA (32.3, 455.9)). Zoom-only.
- **D5 F.Cu top band, V001 / V002**: small fill slivers (~4 x 4) where the lower relief arc meets the keep-out line
  y 47.8 (x ~370-376 / 394-399 and 473-477 / 500-505); the photo's olive bulge meets the band with fillets
  (`m_frelief2.png`). Zoom-only. Likewise the F relief petals' outer corners are drawn sharp, rounded on the photo
  (~1-1.5 at the corners, all 12 F reliefs), and the keep-out notch corner (168-176, 178-186.3) is a chamfer where the
  photo has a round corner r ~3.
- **D6 In1 anti-pad size**: X-ray rings at isolated signal vias (V032, V056, V044, V064) read r 16.4-17.8 on vertical
  profiles (blur sigma ~3); the reader's annulus r 8-15; drawn r 15.7 (d 31.4). Consistent within the blur.
- **D7 V022 / V060 on In1**: joined although the X-ray shows full rings (cleared from both inner pours of the original);
  forced in 4 layers (sole GND path of P3.7 and of the U3.4 / ZB09 island). The original's route is not visible.

## Checked and right

**F.Cu**
- Board-edge pull-backs (edgeline, bare / masked): top 12.64 / 12.69 / 12.93 (drawn 12.65), right 710.66 / 710.61 /
  710.55 (710.63), bottom 626.07 / 626.20 / 626.61 (626.18), left 15.11 bare, 15.57 masked (15.70). Corner arcs TL
  (r 54 about (69.7, 66.65)), TR, BR, BL follow the photo edges (`f_tl.png`, `f_tr.png`, `f_br.png`, `f_bl.png`).
- Round keep-out ZF03: big arc photo r 295.2-295.9 about (392, 313) on 28 clean rays vs drawn r 295.18 about
  (392.58, 313.17) (e.g. 295.33 / 295.24 / 295.23 / 295.06 at 0 / 90 / 45 / 120 deg); straight top photo y 47.49 /
  47.69 (drawn 47.8); small top-left arc photo mean r 174.96 about the drawn centre (drawn 174.98); left straight edge
  x 190.08-190.17 pair-mid (drawn 190.03); the fan strip's top y 186.2 (186.3), right end ~221.3. The olive window is
  bare laminate and the blue islands inside it (right via island, bottom field, fan) are mask over laminate: no pour
  there -- right. Die-area hole (285-490, 176-428) in ZF01 / ZF03 fine.
- Pour rules over the masked photo (pair-mid, gap = raw + 0.2): via 6.49 / 6.56 / 6.55 / 6.65 / 6.63 / 6.55 / 6.73
  (V032 x2, V040, V044, V055, V056 x2; rule 6.6); track 5.98 / 6.08 (CAM_MCLK at x 229 vs the strip; rule 6.1); pad
  6.23 / 5.87 / 6.10 / 6.23 / 5.94 (TH2 E / W / S, TH1 E / N, + ~0.1; rule 6.0).
- Fan pour fingers and necks (V013 / V014 strip y 186-202, the fingers at (195-207, 228-236), (197-209, 254-266), the
  waist at (184-187, 330-342), the edge (185, 345)-(205, 370)): follow the photo (`f_notch_*`, `m_fanlow.png`).
- Reliefs: V001, V002, V003, V005, V012, V023, V033, V046, V052, V057, V067, V068: petals, spokes and the V068 bite into
  the keep-out as the photo (`m_frelief.png`, `m_frelief2.png`, `fr_V068_*`); V009 / V054 stubs to the supposed die pad.
- Supposed die pad ZF02 (291.5-481, 183-417.5) under the die (die body ~291-490 x 183-420), joins U5.1 / 18 / 20 and the
  V009 / V054 stubs (trackcheck); plausible. No teardrops at the bond lands.
- H1: pour solid to the torn hole on F, as the photo. F via teardrops at the fan vias by eye: consistent.

**B.Cu**
- Pull-backs (edgeline): left 16.00 / 15.84 (16.00), bottom 625.86 / 626.22 (626.08), top 13.20 / 12.85 (13.20), right
  710.37 / 710.45 (710.43). Corner arcs TL r 63.8, TR 66.1, BR 63.2, BL 61.0 + short joins: follow the photo
  (`m_bcorners.png`).
- Potting-circle keep-out ZB03, centre (363.47, 128.59) r 118.57: photo copper edge r 118.3-119.3 on 16 clean rays
  (right side mean ~118.8, left ~118.6). **It cuts the top band, as the photo shows**: B.Cu and the unsanded B.Mask both
  end the band at x ~330 and resume at x ~398 with mask-over-laminate between band and potting (`b_pot_top.png`,
  `bm_pot_top.png`); the sister S206_half's B.Cu shows the same cut (copper to x ~327 and from ~400,
  `sis_B_pot_top.png`). So the B pour's top-right piece (x 397-710, y 13-205) joins the rest only through vias / In1: the
  photo shows no copper path round the circle's lower right either (trace bundle at y 150-215, P3's land column, no pour
  beside P3's right row; `b_split.png`).
- H1 / H2 stains: irregular dark residue over copper (B.Mask shows exposed copper all round both blobs): the drawn
  pour across them is right (zonecheck EXTRA (127.2, 74.4) 7134 and (620.7, 588.2) 4530 mil^2 are the stains).
- Pour rules: via-pour V053 6.05, V061 6.25 (r 14.3), V055 / V040 6.4-6.5 raw (survey 6.09 mean; rule 6.0); U2 outer
  gaps 9.0-9.3 / 8.7 raw (rule 9.1); land / track / TP1 / TH as the survey (5.9 / 6.0 / 7.8 / 6.0).
- Via reliefs: spokes 6.6-7.6 raw at 13 vias (V002, V003, V005, V012, V023, V033, V046, V052, V054, V057, V062, V067,
  V068; drawn 7.1), gap ~9.4; land spokes away from links 6.3-7.7 (KiCad 7.1), pocket extents ~ gap 9.0.
- Areas: P3 T-bars ZB04-ZB07 (8.4 wide, survey 8.32-8.36) V011 / V012 / V051 / V052 to P3.MP / P3.2 / P3.24 as the photo;
  ZB02 +2V8 comb bar 7.9 (photo 7.3-8.0 raw, centre x 32.1-32.35); ZB08 over U2.2; ZB09 + V060 + U3.4 island bounded by
  bare gaps as the photo; the R2 slots (47.6-53.4, 64-70.7) as the photo.
- Supposed X1 / C11 copper under the potting (S2 5a) plausible; the hand wire loop at (320-336, 106-170) is not copper
  design (zonecheck blobs there ignored).

**In1.Cu**
- One plane piece, pull-back 12.4-12.6 with r 64.2 corners (the X-ray shows no plane edge), anti-pads at every signal
  via, H1 hole r 41.5 (X-ray halo ~42-45), TH1 / TH2 / H2 clearances by rule, the three island tracks (FLAG+, ARESET_N,
  FPA_EN) cleared 6.0 and the plane still one piece (`x_in1_all.png`); the 12 relief GND vias joined solid (the X-ray's
  no-ring vias). In2 has no pour.

**Joins / DRC**
- trackcheck F.Cu: 19 joined, nothing else. B.Cu: 60 joined, 1 EXTRA JOIN C11.1 / X1.1 / X1.4 / V050 (the meant S2 5a
  copper). innercheck: 19 joined, no EXTRA JOIN, no loose.
- DRC 7 / 0: H1 annular width and six track-to-L1 / L3-land clearances (land shapes, step 8); none involves a zone.
