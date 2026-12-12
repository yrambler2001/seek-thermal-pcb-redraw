# Board B, step 6c batch 1: F.Cu pours review, box x 470-900, y 0-473 (reviewer `rfc`)

Frozen build `rfx`; photos and drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`, `zonecheck.py`).
All numbers in mil. Photo readings are raw unless marked "design" (F.Cu offset -0.2: design width = raw - 0.2, design
gap = raw + 0.2). Crops: `work\B\views\rfc\`.

**Result: 0 wrong, 3 doubtful, the rest ok.** Plus the data asked for the N8 stubs (known, for the fixer).

## Doubtful

### D1. VCW024 strip: S edge 9.6 from SPIFI_SCK instead of the 6.89 track rule (not on the known list)
- Place: the strip y ~246-262, x ~654-700 (VCW024's island, zone outline's S side on TFC018/5 at y 273.18).
- Photo (`cut F.Cu --angle 90` at x 665 / 675 / 685): the strip is a constant band 15.46 / 15.51 / 15.46 raw (15.3 design),
  edges y 246.1-261.6; **S gap to SCK 9.38 / 9.37 / 9.44 raw = 9.6 design**; N gap to SIO3 (TFC017/6, y 237.1) 6.81 / 7.00
  raw = 7.0-7.2 design (= the rule). No other-net item explains the extra ~2.7 on the S side.
- Drawing: the rule puts the S edge at y ~264.1 (273.18 - 2.165 - 6.89): ~2.7-3.3 lower than the photo; zonecheck EXTRA
  (671.0, 263.0) 97.9 mil^2, thick 3.3. Joins are unaffected (VCW024 isolated, its E spoke fine).
- Suggested: **a known place** (one rule per type; the rule stays), add it to README "Step 6a results" for the user with
  crop `vcw024.png` / `vcw024_bare.png`. No drawing change. (If the user wants the photo: the only rule-conform way is a
  zone outline on the strip's measured S edge, i.e. a traced edge: not recommended.)

### D2. g10 (+2V8) cusp above TFC013 between VCW019 and VCW020: 51 mil^2 not in the listed g10 extension
- Place: (716.5, 172.9), box x 710-722.5, y 168-175.8 (zonecheck EXTRA 50.8 mil^2, thick 6).
- Photo: bare laminate above the +2V8 trace TFC013 (y ~174-179) all the way from x ~690 to ~726: the trace runs bare,
  no pour beside it (crop `g10_top.png`).
- Drawing: zone ZFC02's top runs through the via centres (700.7, 161.7) - (732.0, 161.8), so the fill rises between the
  VCW019 / VCW020 clearance circles into a cusp up to y ~168 (and the same at x ~685 between VCW018 / VCW019, which is
  inside the known blob). The known item "g10 extension x 627-690 y 168-228 (~2090 mil^2)" equals the two zonecheck blobs
  (669.3, 205.7) 1818.8 + (672.1, 178.9) 270.8; this third blob is the same cause but outside both.
- Suggested: **add it to the known g10 extension** (the user decides the whole extension at C4, now ~2140 mil^2, x
  627-722). If the user removes the extension, the fix is one: ZFC02's outline should stop at TFC013 east of x ~686
  (run the outline along TFC013's centreline (686.69, 177.4) -> east to x ~731, instead of through the via centres),
  which also removes the cusp.

### D3. N8 strip (g06) drawn ~2.9 wide by the rules, photo ~3.6 design
- Place: x ~811-815, y ~55-150 (between R26.1 / L7.1 / C13.1 and R26.2 / L7.2 / C13.2).
- Photo (`cut F.Cu --angle 0 --len 5`): widths raw 3.43 (y 58), 3.73 (74), 3.92 (92), 3.91 (95), 3.98 (106), 3.53 (112),
  3.84 (128), 3.67 (142), 4.02 (150) = **3.2-3.8 design, mean ~3.6**; centres 812.6 -> 813.5 (follows the 0402 column).
- Drawing (from the drawn lands and rules): left = pad pocket 10.4 from the left lands' E edges (800.77 / 800.97 / 801.49
  -> 811.17 / 811.37 / 811.89), right = 8.4 from the right lands' W edges (822.44 / 822.64 / 823.16 -> 814.04 / 814.24 /
  814.76): **2.87 wide** where both sides are lands; the centre matches the photo. Photo edges: the left pocket gap reads
  ~10.0-10.1 design, the right land gap ~7.9 design, so ~0.3-0.5 per side more copper on the photo. zonecheck `--tol 0.3`
  in x 806-819, y 50-150: MISSING (814.5, 100.2) 10.1 and (815.0, 135.7) 8.8 mil^2, ~0.5-1.0 thick along the right edge.
  Still joins R26.1 / L7.1 / C13.1 (trackcheck g06 joined).
- Suggested: **a known place like N4 / N6** (rules 2.9 vs photo 3.6; widening for the fab in step 8), no change; or, if the
  orchestrator wants the photo width now, draw the strip as a GND track w 3.54 (0.09 mm) on x 812.6 (y 55) -> 813.4
  (y 150) (straight, it drifts 0.9 over 95 mil with the part column), together with the stubs below (the user's "small
  joins as tracks"). Crops `n8z.png` / `n8z_bare.png`.

## Known items: data asked for

### N8 stubs (dead ends; the rules cannot make them: their gap to L7.2 / C13.2 is ~7 < 8.4). For the fixer, as GND tracks
| stub | centreline (`cut --angle 90`) | width raw -> design | E end (`cut --angle 0`) | track to draw |
|---|---|---|---|---|
| y 83.4 | 83.42 / 83.38 / 83.38 (x 822 / 830 / 840) | 2.92 / 3.19 / 2.91 -> mean **2.81** | copper to x 848.2 raw (plateau 810.94-848.20 at y 83.6) | (813.0, 83.4) -> (846.7, 83.4), w 2.76 (0.07 mm); round end reaches 848.1 |
| y 118.0 | 118.16 / 118.02 / 117.97 (x 819 / 824 / 828) | 2.79 / 3.05 / 3.10 -> mean **2.78** | copper to x 831.98 raw (plateau 811.47-831.98 at y 118.1) | (813.0, 118.05) -> (830.5, 118.05), w 2.76; end reaches 831.9 |

Gaps of these tracks (design, from the drawn lands / tracks): y 83.4 stub to L7.2's top 6.9, to R26.2's bottom 7.4, to
TFC008/2 9.6; y 118 stub to C13.2's top 7.1, to L7.2's bottom 7.3, to TFC009 9.5. zonecheck MISSING (833.5, 83.6) 85.4
and (825.8, 118.2) 34.1 mil^2 are exactly these. The small nub at y ~48.5 (x 815-822) is already drawn (no blob).

### Necks in the box (photo design vs drawn; all still join)
- **N5** (VCW024's sliver on x+y ~951 to the block x 720-738, y 205-225; `cut --angle 45` at (712, 239) / (706, 245) /
  (718, 233)): 2.02 / 2.10 / 2.30 raw = **1.8-2.1 design**; drawn by the rules (TFC018/6 at x+y 965.08, TFC017's corner
  (704.01, 232.92)) **1.88-1.89**. OK. The block is drawn (no MISSING), so the sliver survives the fill.
- **N6** (VCW027's sliver at y 324.8, x ~606-720; `cut --angle 90` at x 620 / 650 / 680 / 710): 1.96 / 2.06 / 2.03 / 2.14 raw
  = **1.8-1.9 design**, centre y 324.7-324.8; drawn 1.72 (between TFW009/2 y 314.65 and TFW016/8 y 334.48), centre 324.57
  (zonecheck `--tol 0.3`: 0.5-0.7 slivers either side). OK (known place N6).
- **N7** (hairline at (659.5, 383); `cut --angle 45`): 0.73 / 0.68 / 1.02 / 1.05 raw = **0.5-0.85 design**; drawn **0.98**
  (TFC023/4 at x+y 1028.77 to VCW030's clearance r 16.15). Drawn slightly wider, joins; the N7 island x ~608-645, y
  ~400-443 is drawn (no MISSING). OK.
- **N8** strip: D3 above. Stubs: table above.
- Strip x 805-818 (g17, VCE025): narrowest beside VCE020 6.67 raw (y 290) = 6.5 design, drawn ~6.5 (VCE020 r 16.15 to
  x 811.45, track rule on the right); 9.6-12.4 elsewhere. OK.

## OK (checked and found right)

**trackcheck** `--box 470 0 900 473`: 22 groups joined, 0 open, 0 extra joins, 0 loose (whole layer: 42 joined, 0 / 0 / 0).

**zonecheck** (box, tol 1): every blob > ~20 mil^2 explained:
- MISSING (885.9, 197.0) 1071: the g17 piece x 866-900 (known, to the fixer).
- MISSING (546.0, 57.3) 104.8 and (490.6, 74.0) 30.4 (plus (481.3, 31.3) 12.7): round TH1 (known place W4, TH1's
  scattered gaps; rfw's box).
- MISSING (833.5, 83.6) 85.4, (825.8, 118.2) 34.1: the N8 stubs (above).
- MISSING (624.4, 27.0) 26.3: VCW002 / C25.1. The photo's VCW002 E spoke and C25.1's W spoke merge into one bar 8.21 raw
  (y 26.4-34.6 at x 622); the two drawn standard spokes leave the gap piece above it ~2 deeper (also (649.6, 26.5) 14.9 at
  C25.1's E spoke, ~2.5). Relief corner shape, faint at 1x: ok, no change.
- MISSING (751.8, 44.4) 23.1: the VDDA trace's flare into R25.2 (teardrop, not a pour).
- MISSING (743.8, 227.0) 22.8: the SCK track's flare on its SE side into U5.6's corner (teardrop, not a pour; `u56z.png`).
- EXTRA (669.3, 205.7) 1818.8 + (672.1, 178.9) 270.8: the known g10 extension. (716.5, 172.9) 50.8: D2.
- EXTRA (671.0, 263.0) 97.9: D1.
- EXTRA (613.1, 241.5) 75.9: the g11 channel beside TFC026 (known).
- EXTRA (515.0, 207.0) 60.9: the blotch (known).
- EXTRA (643.2, 204.1) 42.4: the void SE of VCW022 (known).
- The rest (< 20 mil^2): edge corners at the top pull-back (591.4, 24.5) 16.4 (g03's NW corner, the photo rounds it), relief
  / pocket corners, teardrop slivers.

**No new pockets without a cause** in the box (besides D1 / D2, which are pour-edge places, not pockets).

**Sides** (`edgeline --angle 90 --thr 155`):
- Top y 23.3: x 470-481 23.35; x 671-682 22.6-22.8; x 714-719 22.6; x 855-878 23.9-24.1. The photo edge tilts ~1.3 over
  400 mil (the known photo distortion), the drawn line sits in the middle: ok. (x 486-530 is TH1's ring; x 884-890 VCE001's relief.)
- Bottom y 440.29: x 488-494 439.9-440.6; x 605-635 440.1-440.4 (7 points); x 825-865 440.3-440.7 (9 points): ok. Between
  U5's bottom lands (x 662-797) no pour reaches the bottom (photo and drawing alike).
- No left / right side, no TL arc in this box.

**Joins** (every GND / +2V8 via and land in the box looked at on crops; spokes `cut` across the middle of the gap; std
spoke 5.91 design, gap 10.4):
- g03: VCW002 spokes N (7.9 raw at y 25: short, flared, reaches the pull-back; drawn N spoke there, no blob), W 5.66, S 6.13
  raw, E merged with C25.1's W spoke (above); C25.1 pocket with W / S / E spokes: S 5.78 raw centred x 637.63 (land
  637.455), E 5.84 raw; drawn the same set. TFC025's finger x 730-736 reaches the top pull-back on the photo, drawn track +
  fill: ok. g03 apart from g02 (VCW001 + VCW004 clearances on the shared outline x ~575): no extra join.
- g10: C22.2's S spoke 6.90 / 6.32 raw (y 182 / 183.5), centre x 637.6-637.8 (land 637.67); the pocket's S side photo
  dark y 178.9-185.25 at x 646 (6.36 raw), drawn pocket edge y 185.29 (5.6 from the land): ok. VCW022 solid (copper all
  round, only the known void SE); U5.8 solid on its W / S sides; L6.1 via TFC013: ok.
- g11: C22.1's W spoke 5.88 / 6.20 raw, centre y 131.6 (land 131.465); VCW009 a closed ring, joined only by the neck /
  track to C22.1: the region's edge 10.0 from the ring (photo, `cut` at y 104) vs the drawn keep-out 10.4: ok.
  TFC024 / TFC026 dead ends drawn as tracks inside the g11 fill: ok.
- g06 / N8: R26.1 / L7.1 / C13.1 one E spoke each, 5.75 / 5.77 / 5.80 raw, centred y 65.85 / 100.50 / 135.47 (lands
  65.77 / 100.52 / 135.37): ok. VCE002 joined by its track only (no pour round it), VCE005 isolated: ok.
- g02 east: VCW026 W 5.96 / E 5.86 / S 6.07 raw, N a gap piece; relief radius 18.02 raw (drawn 18.15). The band y 282-306:
  photo 281.97-305.73 raw at x 670, gaps 6.74 / 6.99 design to SCK / CAM_FRAME, drawn 282.2-305.6: ok. Round U5.6 / U5.5:
  gaps 8.67 / 8.16 design (rule 8.4); the region's top under VCE009 follows the clearance arc: ok. Continuation x 718-795,
  y 207-280 drawn like the photo (no blob besides the SCK flare above).
- Islands: VCW024 E spoke 5.88 / 6.13 raw (relief r 18.1 drawn), the strip / sliver / block drawn; VCW027 N 6.09 / W 6.19
  raw, drawn the same N + W; VCW029 E spoke only 6.03 raw (relief r 18.42 raw), no S / SW copper on the photo (`cut`s
  through the via at 45 / 90 deg: dark between ring and track), drawn E only; VCW027's extension x 720-787, y 298-325 drawn.
- g17 west: VCW031 N 6.22 / W 6.11 / E 5.87 raw, S a gap piece (relief r 17.72 raw): drawn N / W / E; VCE032 N 5.76 /
  5.60, E 5.59 / 6.09 raw, S the mid link to U5.4, W none: drawn the same; U5.4 pad pocket with one E spoke 5.93 / 5.69 raw
  centred y 427.0 (land 426.93), drawn the same (pocket pieces split at y 423.97-429.9). VCE025 E spoke 5.83 raw into the
  strip x 805-818: ok. Via clearances: VCW030's anti-pad r 16.24 raw (rule 16.15): ok; VCE031 / VCW030 inside g17 in
  closed anti-pads: ok.

**The U5 field**: the area round U5's top-row vias (x ~640-790, y ~67-200) is bare on the photo and in the drawing (fill
view `u5top_fill.png`): it lies partly inside ZFC01's / ZFC02's / ZFW02's outlines (through the via centres), the rules cut
it to pieces and the pieces touch no pad / via of the net, so they go as islands: rule-made with island removal, as the
photo. OK.

**Rule-made edges, sample** (design): tracks 6.74 / 6.99 (band), 7.0-7.2 (VCW024 strip N), ~6.9-7.5 (N5 sides) vs 6.89;
lands 8.16 / 8.67 (U5.5 / U5.6) vs 8.4, ~7.9 (N8 right lands, D3); vias: VCW030 anti-pad 8.6 vs 8.4; relief gaps 10.1-10.8
(VCW031 / VCW026 / VCW029) vs 10.4. No NPTH in the box (TH1: rfw's / known).
