# G3 method survey g3m206: S206_full and S206_half (steps 5-6, routing and pours), 2026-12-02

Agent g3m206 (Opus), report only: nothing in the board files changed, nothing drawn, no git. Brief:
`S_g3m_common.md` (scratchpad) + the orchestrator's board points. Scripts `work/sensors/g3m/g3m206/` (reg_fit.py,
sweep.py, ringfit.py, relief.py, pullback.py, prof.py, radial.py, a copy of lt206's sketch.py that writes to `--out`,
routes_S206_half_s2.yaml); crops `work/sensors/views/g3m/` (list at the end). Builds read: `--work s2` (after the S2
answers). All values in mil, board frame; "raw" = as read on the photo, before any per-photo offset.

Two facts that run through both boards:
- **The two faces read differently.** F.Cu exists only as the sensor side seen through its mask (copper with light mask
  rims; on S206_half also bare gold); B.Cu is the sanded component side. A thin trace reads 3.2-4.8 raw on F but its
  sanded top on B reads only 2.4-3.2 (the same B trace on the unsanded B.Mask photo: ~4.0-4.6 with rims). Rings read
  F 15.54 / B 15.00 (S206_full) but F 17.04 / B 17.71 (S206_half, bare-gold F pads). So **every width / gap class needs
  a per-photo calibration on like features** (B's 5a offsets were only +-0.2; here up to ~1 mil on thin traces).
- **S206_full and S206_half are different designs** (PCB2435 REV3 / PCB1830 REV2): their pour rules differ (section 4),
  their width sets look alike. The sister pairs (S206_full / S304_full, S206_half / S304_half) are the likelier rule
  families.

---

## S206_full (PCB2435)

### 1. Routing inventory (agreed reading)
| Layer | Groups | Pours / areas | Plain traces | Widths seen (raw) |
|---|---|---|---|---|
| F.Cu | 13 | F1 the GND pour (31 members: masked pour + bare-gold areas + the strip round the die; U3.1's trace down the cavity edge inside it) | 12 two-member (the fan: via -> bond land F2-F13) | one class: 3.2-4.3 through the mask (8 cuts: 3.60, 3.49, 4.19, 3.73, 4.34, 3.22, 4.08; one 2.3 on a rim) |
| B.Cu | 23 | B1 the GND pour (48 members); B8 R2's left column = one strip (area); B2 a 9-10 wide strip C9.1-V003-U2.1 | 6 two-member (B4, B9, B10-B13), 16 multi-member (B2, B3, B5-B8, B14-B23: J1 contact -> via -> P3 chains, cap-pair necks + rail traces) | thin 2.5-3.0 sanded (R3 fan, J1 -> P3, R5.2 -> V043: 2.54, 2.58, 2.73, 2.98, 2.90, 2.95, 2.62, 2.41), wide 8.5-10.1 (U2's U-trace B3 8.35 / 8.47, the CAM_VCC rails B5 / B7 8.66 / 8.87, strip B2 10.06): 2 classes |

- Thin necks / slivers: B.Cu spokes and links 3.85-4.4 raw (V014's link 4.1, P3.2 3.9, P3.24 4.4, J1.1 3.85); a pour stub
  beside U2.3 (x 622-628, 6.0); a tiny no-net copper island at (98, 428) beside R2 (reading B7: joins nothing). F.Cu: a
  pour tip poking into the merged clearance of V015 / V022-V037 at (545-552, 335-345).
- **Teardrops: yes on both faces at via-trace joints** (F fan: V018, V021, V025 ...; B: V022, V029, V031, V036 into the
  P3 traces, long smooth fillets), crop `S206_full_teardrops.png`. Bond-land joints: none (traces end square on the
  lands). J1 contact ends run INTO the vias V015 / V022 / V029 / V036 (ring over the contact by 0.5-0.8): a merge, not a
  teardrop. P3 lands: some trace tapers (step 3's lesson).
- The die fan resembles B's U3 fan (B: 3.94 neck-down / 4.33): try B's 0.1 / 0.11 mm on it first.

### 2. B.Cu registration (constant `canvas_B` vs linear)
Two data sets: (a) the 4a drafter's ring centres in `vias.yaml` (B rings already in the canvas_B frame); (b) my own
ring-edge fit (`ringfit.py`, strongest edge in a radius window, 90 rays) at every via + TH1 / TH2 on both faces.

| Data | n | constant as now: rms / worst | linear: rms / worst | leave-one-out const / linear |
|---|---|---|---|---|
| vias.yaml, clean rings (no relief, >= 60 % rays) | 34 | 0.43 / 1.63 (V040, ring merged with R2.7) | 0.38 / 1.43 | 0.41 / 0.42 |
| ringfit, strict (>= 85 % rays, rms <= 0.45; incl. TH1 / TH2) | 20 | 0.33 / 0.52 | 0.31 / 0.47 | 0.34 / 0.36 |
| ringfit, loose (>= 75 %, rms <= 0.65) | 30 | 0.52 / 1.31 (V027, ring merged with a trace) | 0.45 / 0.96 | 0.52 / 0.49 |

- **The linear term buys nothing** (leave-one-out equal or worse). The "~0.8 at the left edge" (rvv206f) is read on
  RELIEF vias whose ring edge only shows in the spoke-gap lenses (V017 +0.74, V019 +0.84, V050 +0.89 in x); the clean
  left-edge rings say +0.2..+0.4: V026 +0.30, V046 +0.21, TH1 +0.37, TH2 +0.18. Residual ~0.3 mil rms = the photos'
  local scatter. **Keep the constant.** Crop `S206_full_bcu_residuals.png`.

### 3. Inner layers
- X-ray (`netlist/xray/Inner.yaml`): a pour over the whole interior on at least one inner layer, ~3-mil traces in
  ~5-mil gap pairs (x01 profile: gap 533-538 / copper 540-542 / gap 544-549), 9 paths (6 medium), plane p01 joined at
  exactly the 9 unnumbered vias (V001, V013, V032, V038, V039, V047, V053, V059, V060), every numbered via cleared, the
  thermal-spoke vias undecided (V051 / V052 / V058 lean "cleared"). x08 crosses x09 inside pour: two inner layers carry
  traces in a fill.
- **Anti-pads**: radial X-ray profiles at clean cleared vias (V044, V043, V055): black (no copper on any layer) out to
  r 14.5-15, half-rise at r 18.3-19.3 (XRay and XRay@2 agree within 0.5); here the outer clearances (F r 15.9, B r 17.0)
  mix in. On S206_half's bare fan the inner anti-pad alone reads r ~16-17.5 (below). Proposal: **inner anti-pad d 34**
  (r 17) for both 206 boards, refined by the plane surveyor.
- **Plane edge**: the X-ray's copper step from the outline: left 20.2-21.0, right 23.1-23.8, top 22.2, bottom
  22.6-23.3: the same as the outer pours (one step, as the reader said) -> In1 / In2 outlines at the outer pull-backs.
- TH1 / TH2 (FLAG- / FLAG+, not GND): inner copper reaches r ~33-35 (p04) inside the outer clearance d ~78: an inner pad
  ~d 61-70 on the layer where the FLAG trace leaves, the plane's anti-pad as the outer clearance (~d 75-78). H1 / H2:
  faint inner rings r 80-85 / 50-55 (anti-pads; the holes are GND but not plane-joined on the X-ray).
- **The trial (lt206, `S206_full_inner_xray.png`)**: In1 = plane + 3 channels (FLAG+ TH2 -> x03 / x04 / x07 -> V036 ->
  V056 669 + 263 mil; FPA_EN x05 258; FLAG- x02 304), In2 = 11 routes in a GND fill (min clearance 4.6-5.4, the +2V8 B1
  "not seen"). The S2 answers change no join here (names only; TH1 / TH2 swapped consistently in routes.yaml and the s2
  build: my re-run of its measure on `--work s2` gives the same clearances). It stands as the S3b starting point.
- Proposal for S3b: follow the X-ray paths x01-x08 on their gap-pair centrelines (0 / 45 / 90 where the X-ray is not
  clearly another angle), far ends inferred; +2V8 by the shortest clean path (lt206's B1); inner trace width = the
  board's thin class (~3-3.5; the X-ray reads ~3), fill / channel clearance 5 (the X-ray gaps); In1 joins exactly the
  9 X-ray-joined vias, solid (they are solid on both faces too); via inner pads only where joined
  (`via_unconnected_layers: remove_except_start_end`, B's setting), size = the outer ring (15.1 / 18.6): no inner-layer
  photo says otherwise.

### 4. Pours (step 6)
- **F.Cu**: one GND pour (F1) over the masked green AND the bare-gold areas (the mask / gold borders are NOT copper
  edges: the copper runs on across them); under the die = the gold pour (hidden, obviously continuous). Pull-back
  (median of 4-5 profiles per side): **left 22.35, top 21.4, right 23.1, bottom 23.9**. Via clearance: pour edge
  circle d 31.6-32.2 (5 isolated vias) -> 8.2 raw per side. Reliefs: **4 spokes at 0 / 90 / 180 / 270**, spoke 5.3-6.1
  raw, relief outer r 17.85 (S) / 19.1 (L); the x 175 GND column gets only E / W spokes (its N / S gaps merge into
  X-lenses: what a 4-spoke rule gives where the neighbours' reliefs overlap). Solid: V001, V032, V038, V039, V047, V053,
  V059, V060, H1, H2, H3.
- **B.Cu**: one GND pour (B1). Pull-back **left 22.3, top 22.15, right ~24.7 (where the pour reaches it), bottom
  24.45** (the copper sits ~1 mil right / low of the outline's centre, as B's ~4.4 high: per-side values). Via
  clearance d 34.0 raw -> 9.45 raw per side; trace gap 9.0 raw (one clean cut; the fan traces lie in a wide dark
  island, 17 between traces); reliefs 4 spokes N / E / S / W, spoke 3.9-4.7 raw, outer r 18.9 (S) / 19.8 (L); R5.1 a pad
  with 4 corner gaps; the cap pads .2 joined to the x 175 vias by necks (tracks); solid the 9 + H1-H3.
- Compared with B: via clearance (~8.2-9.5 raw) and relief gap / spoke (outer r ~18-19, spoke ~5) are B's (8.27-8.4,
  10.24-10.4, 5.91); the trace gap is wider (~8.5 design vs B's 6.89 / 7.0).
- Pockets without an other-net cause: the **bond-land cavity** (bare laminate, rounded rectangle x 270-305, y 223-398,
  in the gold pour: the die window, a copper keep-out like B's J6 field); everything else (the fan island, P3's odd-row
  field x 660-710, J1's tab boxes, R2's frame, the merged clearances, figure-8 / dumbbell pairs) is rule-made.

### 5. Hidden copper
No S2 inferred join on this board. Hidden: the pour under the die (continuous gold), the +2V8 inner route (unseen).

### 6. Does not fit B / C
- F.Cu has no sanded photo: F widths / gaps through the mask need the per-photo offset; the gold / mask borders are
  mask features (step 7), not copper edges.
- The bond-land cavity is a keep-out, not a clearance.
- J1 (unfitted FPC) is copper-live: its contacts carry the P3 nets and the vias sit on its contact ends (DRC hole
  clearance, step 8); its tabs J1.13 / J1.14 are no-net pads the pour clears by rule. P3's odd row: bare lands only.

---

## S206_half (PCB1830)

### 1. Routing inventory
| Layer | Groups | Pours / areas | Plain traces | Widths seen (raw) |
|---|---|---|---|---|
| F.Cu | 13 | F1 the outer pour ring (13 members; broken at the bottom x 298-497); the central "olive" window is bare laminate (no copper, no mask) | 12 two-member (the fan; F5 V008 -> U5.12 the long one) + V036's trace into the die-attach pad (reading: isolated, no drawn object) | one class: ~3.5-4.8 through the mask (3.51, 4.33, 4.8 by profile; Otsu erratic on the rims); bond lands 3.46 bare gold as a reference |
| B.Cu | 33 | B1 the GND pour (40 members), hugging every trace; B8 R2's left strip; B9 R2.8's wide land run + C9.1-C10.1 link | 17 two-member, 15 multi-member (B2-B10, B12, B29-B33; **B31-B33 under the potting = from the user's screenshot of another unit**) | thin 2.4-3.2 sanded tops (2.42, 2.56, 2.78, 2.82, 3.08, 3.15, 2.75, 2.74), mid 6.6-7.4 (B9 6.63 / 6.66, U4.3's neck 7.44, C1.2's link 7.21), wide 8.3-8.7 (U2's U-trace B4 8.62 / 8.72, V014's trace B5 8.33): 3 classes |

- Trace channels: the pour runs 5.8-7.7 raw from each thin trace (cuts at (300, 421) 5.8 / 7.7, (520, 170.5) 6.4 / 6.2).
- Thin necks: F V004's single spoke 6.5; B the GND finger y ~527 (12.3), U4.3's / C1.2's necks 7.2-7.4.
- **Teardrops: yes** on F (V026, V031 -> fan traces: fillets to ~10 wide) and B (V046 / V047 / V044 run into the U4 / U3
  lands as keyholes), crop `S206_half_teardrops.png`; bond-land joints none.
- **Bond lands 13 and 15 are longer than the land type**: bare gold to x ~309-312 (the type ends at 293.5) on F, the
  X-ray shows the same extensions (grey at the F parallax); each carries two bond wires. Step 5: dead-end F.Cu stubs at
  the land width (B's TFC024 rule), or a land variant (step 3 fix).

### 2. B.Cu registration
| Data | n | constant as now: rms / worst | linear: rms / worst | leave-one-out const / linear |
|---|---|---|---|---|
| vias.yaml, clean rings | 34 | 0.49 / 0.88 | 0.35 / 0.73 | 0.46 / 0.40 |
| ringfit, strict (incl. TH2) | 18 | 0.51 / 0.86 (V029) | 0.33 / 0.71 | 0.51 / 0.41 |
| ringfit, loose (incl. TH1 / TH2) | 33 | 0.58 / 0.96 (V005) | 0.43 / 0.87 | 0.56 / 0.49 |

- A real trend in y: B - F -0.6..-1.1 at the upper-left fan (V011, V013, V015, V021), +0.5..+1.0 at the P3 side and the
  bottom (V005, V009, V018, V024, V027, V029, V045-V049). Linear fit on all clean rings (to ADD to `canvas_B`, per 1000
  mil from the origin): **dx += +0.44 - 0.94 u - 0.05 v, dy += -1.10 + 1.47 u + 2.11 v**. It removes ~0.15 rms and
  ~0.15-0.2 of the worst; the local scatter (+-0.4) stays; **TH2 gets worse** (constant leaves 0.38, linear 0.81:
  as frame.yaml already noted).
- Cost of switching: every component-side part was placed on the constant frame; to stay on its photo copper each would
  move by the field difference: up to **0.81 (C13), P3 0.54, U4 0.67, U3 0.47** (a scripted shift + a check), as B's
  step-4a lesson.
- At 1x: 0.5-0.9 mil is 1-2 px on the whole-board review view, ~5-9 px on a 10 px/mil crop (1/6-1/4 of a 4-mil track):
  only a measuring reviewer sees it (B's reviewers flag > ~0.5). **Recommendation: keep the constant on both boards**
  and tell the B.Cu reviewers that offsets up to ~0.9 between the B photo and the F-drawn vias are registration on
  S206_half (upper-left fan, P3 side), not drafting errors. If the user prefers the linear field, do it on S206_half
  only, before S3a, with the parts shift. Crop `S206_half_bcu_residuals.png`.

### 3. Inner layers
- X-ray (`netlist/xray/Inner.yaml`): no via-to-via trace with certainty; plane p01 under the fan (both faces bare
  there): ~1.5-2 layers of copper with an anti-pad round every fan via; p02 board-wide: 36 vias cleared incl. the x 165
  GND column, possibly joined V001, V043, V048, V049 (and V008, not GND: a spoke or inner trace), unreadable V002, V004,
  V009, V010, V036, V037, V038. Paths: x01 TH2 -> V006 band (gap-trace-gap on the tilted shot), x02 a band right of the
  die (x ~505, then diagonal to (592, 110)).
- **New: the F window is bare laminate, and inner copper shows through it.** The olive area is the same colour as the
  relief gaps of the bare-gold top band (= no copper, no mask). Contrast-stretched (`S206_half_Fwindow_enh.png`) it
  shows x02's band (diagonal from (650, 85) to (510, 190), then down x ~505 to y ~470) and plane edges: In1 can be
  checked against the F photo inside the window, not only the X-ray.
- **Anti-pads**: in the bare fan (no outer copper) radial X-ray profiles at V017, V022, V026, V021, V031, V012: black to
  r 15.5-16.5, half-rise r 17-18 -> **inner anti-pad d ~33-35** (via pad 17.4: ~8 per side). Plane edge on the X-ray:
  left 13.8, right 16.3, top 17.2, bottom 17.35 = the outer pours' pull-backs again.
- **The S2 answer 4b changes the trial.** lt206's D10 (V006 -> V034 down x 302, the X-ray band) is dropped. V006 must
  reach CAM_VCC2 (V031 / V039 / lt206's D7 trace). Straight down x ~300 it would cross In2's D8 (CAM_DATA0) and D9
  (CAM_PCLK) and In1's C3 (ARESET_N, east from V026 at y ~372), and on In2 it is boxed in by D1 (FLAG+, which wraps V006's
  west and north along x01) and by D5 / D6 (the rails to V014 / V023). Clean option found:
  **E1 on In1: V006 -> (285, 160) -> west along y 160 (between H1's and TH2's inner copper) -> (100, 175) -> (57, 200)
  -> down x 57 (between +2V8's V019 / V041 and the cap column V014 / V023) -> V039**, 575 mil, min clearance 5.2 (V019),
  no crossing, >= 55 from the edge (`sketch.py --measure` on `routes_S206_half_s2.yaml`; crop
  `S206_half_inner_s2.png`). The other routes stay as lt206 (In1 C1 FPA_EN / C2 U3_VCC / C3 ARESET_N; In2 D1-D9, D11).
  Alternative: FLAG+ (D1) to In1 as a channel and E1 on In2 along the same path. The X-ray is blind on E1's path (n05,
  n12): supposed, nothing contradicts it.
- Proposal for S3b: follow x01 (FLAG+) and x02 (FPA_EN; also visible through the F window); the rest shortest clean
  paths at 0 / 45 / 90; trace ~3-3.5, channel / fill clearance 5, anti-pads d 34, TH inner pads as S206_full; In1 joins
  the GND vias the X-ray does not show cleared (V001, V002, V004, V009, V010, V036, V037, V038, V043, V048, V049), the
  rest cleared (as the X-ray shows: odd for a GND plane, but GND is complete on the outer faces).

### 4. Pours (step 6)
- **F.Cu**: the GND ring pour (left light-green, top bare-gold band, right band, lower right), broken at the bottom.
  Pull-back **left 14.55, top ~16.3, right 17.7, bottom ~15.7**. Reliefs 4 spokes N / E / S / W, **spoke ~7.0** (6.96-7.22
  raw), outer r 18.5; the x 165 column E / W only (6.4); V004 one spoke (6.5). Via clearance in the left pour d 31.0 (V019).
  The **central window** (copper-free polygon with 45-deg chamfers round the die, the fan's teal mask area excluded) is a
  copper keep-out rule area (the original's construct, B's J6 precedent), not pour edges by clearance.
- **B.Cu**: one GND pour hugging the traces. Pull-back **left 14.65, top 15.7, right ~18.0, bottom 17.1**. Via clearance
  d 32.3-33.4 raw (V034, V042, V046, V047) -> ~7.6 raw per side; trace gap 5.8-7.7 raw (~6 design); reliefs 4 spokes,
  spoke 6.6-6.9 (one 8.8-9.0: a spoke merged with a land / trace), outer r 18.4-19.0. H2 keep-out d ~91 (step 2); H1's
  surroundings unreadable (dark residue blob): by rule. **The potting window**: our B photo shows a dark ring round the
  dome = the pour's edge on a circle (left edge x ~249 at y 130, right ~483; centre ~(368, 130), d ~235, merging with the
  top pull-back); the user's screenshot of another unit shows bare laminate with plain traces inside it; the X-ray shows
  the same circle (less copper) -> a circular copper keep-out on B.Cu, traces inside from the screenshot (supposed).
- **One rule set per family? No, not for the 206 pair**: pull-back 22-25 (full) vs 14.5-18 (half); via clearance ~9
  vs ~7.5 raw; trace gap ~8.5 vs ~6; spoke ~5 vs ~7. Width sets look alike (thin ~3-4, wide ~8.5-9; the half adds a mid
  ~6.6-7.4). Likely families: the sister pairs (PCB2435 / 2436 full, PCB1830 / 1887 half): to confirm with g3m304's
  numbers.

### 5. Hidden copper (S2 inferred joins)
- **4b X1's supply** (C11.1, X1.1, X1.4 via V006 -> CAM_VCC2): E1 on In1 (section 3), supposed; plus the B.Cu copper
  under the potting from the screenshot (fx3c list, supposed): C11.1-X1.1 and C11.2-X1.2 diagonals, C11.2-V002, X1.1-X1.4
  (x ~328.7), X1.4-V006 (down to y ~142, right to X1.4), X1.3-V008, V008 on toward R1.1 (under the flex: inferred);
  thin class, inside the circular keep-out. Crop `S206_half_hidden_copper.png` (a) and fx3c's
  `work/S206_half/views/fx3c/pot_compare_shot_xray.png`.
- **The die-attach pad** (under the die, GND by V036's visible F trace x ~378-390 into the die's bottom edge): its
  edges peek out as a gold rim along the die's top (y 211-216, x 330-452) and right side (x 468-471); propose a supposed
  F.Cu GND zone x ~318-471, y ~211-400 (the die outline + those rims), joined to V036's trace; separate from the ring
  pour (the window lies between).
- **3a U5.15 on GND: no copper path is visible.** Land 15's extension ends at x ~310; between it and the die's edge band
  (x 317-318) the F photo shows 6-8 mil of bare laminate; the X-ray's black band (no copper on any layer) between the
  lands and the die is broken only on rows 15 and 13 by the land extensions themselves, and their end and the die's edge
  meet within the X-ray's blur (undecidable). No via in or near the land (no barrel). Crop
  `S206_half_hidden_copper.png` (b). Options: (a) no copper: U5.15's ground is through the die (its two bond wires to the
  die's ground pads); keep the net, one documented DRC "unconnected" exclusion (faithful to the photo); (b) supposed
  F.Cu stubs from land 15's end (and land 13's, the same shape, for symmetry) ~8 mil under the die edge into the
  die-attach pad (contradicts ~7 mil of bare laminate on F). **Recommended: (a).**

### 6. Does not fit B / C
- The F window (bare laminate, inner copper visible through it), the B potting window (copper read from another unit),
  the die-attach pad, lands 13 / 15 longer than their type, U5.15's join: all new (above).
- F.Cu through the mask only; sanded B tops narrow: per-photo calibration.
- `canvas_B` trend (section 2).
- In1 joins few GND vias on the X-ray (the x 165 GND column cleared): following the X-ray gives a plane with few joins.
- Risk: E1 runs 575 mil through an X-ray-blind area; D1 (FLAG+) passes V006 (now CAM_VCC2) at 4.6.

---

## 7. Proposals for the G3 method (the 206 pair; the orchestrator merges with the other boards)

**Before S3a**
- `canvas_B`: keep the constant on both (recommended); the reviewers' tolerance note for S206_half's B side.
- Width survey (report only, then the orchestrator decides the classes): **one surveyor per sister pair** (S206_full +
  S304_full, S206_half + S304_half; S304_full_27 alone), measuring each class on both faces with per-photo offsets
  calibrated on like features (bare bond lands 3.46, P3 lands 7.25, via rings; B.Mask for the true edge of B traces).
  Round metric first (the drills are 0.15 / 0.2 mm: 6.0 / 7.9); B's 0.1 / 0.11 mm on the die fans as the first
  hypothesis. Expected: thin ~3.5-4, mid ~6.5-7 (half only), wide ~8.5-9.
- Step-3 fix: S206_half lands 13 / 15 extensions (stubs or a land variant).

**S3a outer (per board, small batches)**
- F.Cu: **one drafter for both 206 boards** (24 fan traces, U3.1's cavity trace, V036's trace, the land stubs);
  reviewer 1.
- B.Cu: S206_full 1 drafter (22 trace groups); S206_half 2 drafters (left x < 365: R3 fan, rails, long traces to U3 /
  U4; right: P3 / U2 / R3 -> P3 + the screenshot traces under the potting, marked supposed); reviewers 3 (one per area).
- Fixers ~5 findings each (2-3 expected), 1 re-reviewer. ~11-12 agents for the pair.

**S3b inner**
- 1 drafter per board (S206_full: lt206's 14 pieces on the X-ray paths; S206_half: 15 pieces incl. E1), 1 reviewer per
  board with the X-ray overlay (and the F window on S206_half), 1 shared fixer, 1 re-review: ~6 agents.

**S3c pours / planes / teardrops**
- Teardrops first (as B): 1 drafter for the 206 pair (via-trace fillets on both faces; keyholes into lands on S206_half),
  1 reviewer.
- Rule surveyors (report only): F + B pour rules **per board** (2) and one plane / anti-pad surveyor for all five (X-ray
  only; small). The orchestrator writes `rules.yaml` per board.
- Pour drafters: S206_full F (pour incl. the gold areas + the cavity keep-out), S206_full B, S206_half F (ring pour +
  the window keep-out + the die-attach pad), S206_half B (pour + the potting circle): 4; In1 / In2 fills: 1 for both
  boards. Reviewers 4-5, fixers 2-3, re-review 1: ~14-16 agents.
- Total for the 206 pair: roughly 32-36 Opus agents over S3a-S3c.

**Points for the user**
1. S206_half U5.15: (a) no copper, join through the die, one DRC exclusion (recommended) vs (b) supposed stubs from
   lands 13 / 15 under the die edge into a supposed die-attach pad.
2. S206_half V006 -> CAM_VCC2: E1 on In1 round TH2's north and down x ~57 to V039 (recommended) vs FLAG+ moved to In1 and
   E1 on In2.
3. `canvas_B`: constant on both (recommended; S206_full gains nothing, S206_half ~0.15 rms but parts move up to 0.8 and
   TH2 gets worse) vs linear on S206_half.
4. Copper-free windows as keep-out rule areas (B's J6 precedent): S206_full's bond-land cavity, S206_half's F die window,
   S206_half's B potting circle (with the screenshot's traces inside, supposed).
5. Rules per board (or per sister pair), not one set for the 206 pair; width classes may still be shared.

## Crops (`work/sensors/views/g3m/`)
| File | Caption |
|---|---|
| `S206_full_FCu_fan.png` | F.Cu fan (through the mask): one thin class, teardrops at the vias, the x 175 column's E / W reliefs, the bond-land cavity in the gold pour |
| `S206_full_BCu_j1p3.png` | B.Cu J1 -> P3: thin sanded traces, vias on the J1 contact ends with teardrops, pour pockets round P3's rows, the bare odd row |
| `S206_full_BCu_left.png` | B.Cu left: 4-spoke reliefs (N / E / S / W), the wide rail traces, R2's frame, the ~22 mil pull-back |
| `S206_full_teardrops.png` | via-trace fillets on F (left) and B (right) |
| `S206_full_inner_xray.png` | lt206's In1 / In2 sketch over the averaged X-ray (s2 names): channels, bus, anti-pads, plane edge |
| `S206_full_bcu_residuals.png` | B ring - F ring per clean ring (x60): red = constant now, green = linear: no pattern |
| `S206_half_BCu_traces.png` | B.Cu: thin traces in ~6-mil channels of the pour, via keyholes into the U3 / U4 lands |
| `S206_half_teardrops.png` | F fan via fillets (left), B V046 keyhole into U4.5 (right) |
| `S206_half_Fwindow_enh.png` | the F window contrast-stretched: bare laminate showing inner copper (x02's band), the die-attach rim, V036's trace |
| `S206_half_inner_s2.png` | the inner sketch after S2 4b over the X-ray: E1 (V006 -> V039, In1) new, D10 dropped |
| `S206_half_hidden_copper.png` | (a) the potting: B.Cu's circular pour window and the X-ray; (b) lands 13 / 15 extended, the 6-8 mil gap to the die, the X-ray |
| `S206_half_bcu_residuals.png` | B ring - F ring (x60): the y trend (upper-left -, P3 side / bottom +) and what a linear field leaves |
