# Step 7c review: top solder mask (F.Mask) of board C -- reviewer r7tm (2026-11-29)

Build reviewed: private build `r7x` (`work\C\drafts\r7x`). Photo: `F.Mask` (main top mask photo, registration applied by the
tools). Crops: `work\C\views\r7tm\`. Helper scripts (they only batch `measure.py` calls at chosen points or do arithmetic
on the drawn shapes): scratchpad `r7tm\lands.py`, `isect.py`, `vias.py`.

**Coordinates.** "Photo" values are positions on the registered photo. "Drawn" values are the drawn openings moved by
the fab's mask registration (-0.56, -1.18) (`frame.yaml fab_shift`), i.e. what the `--overlay auto` shows over the
photo. Design = photo + (0.56, 1.18).

**Edge readings.** The mask edge was taken where the photo changes from mask to opening: S channel threshold 110 for
mask over laminate (S ~150) against the laminate band / finish inside an opening (S 0-70); grey threshold 185 for
finish (~245) against mask (~107-135); r channel threshold 50 on U3's right side (laminate in the window r ~69 against
mask over laminate r ~31); g / S at the U1 window sides (stated there). Mask over copper (S 55-93) reads like bare
laminate in S, so profiles running out along a trace were dropped (marked `*` in the raw output).

**Independence note.** While listing the drawn F.Mask graphics I ran one `grep` on `C\decisions\graphics\mask_top.yaml`
to get the window polygon, and it printed part of GMT02's note (U1's window; it mentions a left-side bulge). I noticed
and read no further decision files; the GMT02 findings below come from my own measurements (two channels) and crops.

## Findings

No drawing errors (W) found: every land type, both windows and the via tenting match the photo within ~1 mil per side.
Three doubtful / minor points:

### D1 -- U1's window: a short bulge on the left side (design (1183.7-1185.3, 344-358))

- Photo: the window's left edge (bare laminate band inside the window against the mask) is straight at photo x
  1181.5-1182.5 along y 321-341 and 359-380, but bulges inwards along photo y ~343-357, where the trace outside the
  window bends towards it. `measure.py C edgeline F.Mask 1182.5 320 1182.5 380 --angle 0 --len 3.5 --step 2`:
  `--ch s --thr 60 --rising down` reads 1182.1-1182.5 (y 322-341), **1184.0-1184.7 (y 343-355)**, 1182.3-1183.1
  (y 357-368); `--ch g --thr 121` reads 1181.5-1182.2 elsewhere, **1182.3-1183.5 (y 343-361)**. So the photo's edge
  sits 1-2.5 mil inside the drawn line over ~14 mil. Crops `u1.png` (whole window, 1x: a thin teal strip between the
  orange line and the brown laminate is just visible there), `u1_left.png` (zoomed).
- Drawing: GMT02's left side straight at design x 1182.36 (photo 1181.80).
- Judgement: the mask keeps a web over the bent trace outside; this reads like the fab's CAM (mask dam to a nearby
  trace) rather than a designed notch, and it hardly shows at 1x. **Proposal: leave as drawn** (if the orchestrator
  wants it anyway: a notch of ~1.5 mil, design x 1183.9, between design y 344 and 358).

### D2 -- J2's two mounting tabs: openings ~0.5-1 mil per side wider in x than drawn (design (875.97 / 1012.97, 248.8))

- Photo (`measure.py C cut F.Mask --at X,Y --angle 0 --len 17 --ch s --dark --thr 110`, 4 rows per tab): left tab
  opening widths 25.69 / 24.70 / 25.64 (mean 25.3 -> expansion **2.8** per side over the 19.70 land); right tab 26.30 /
  26.36 / 26.42 / 25.92 (mean 26.25 -> **3.3** per side). Heights (`--angle 90`, `--len 28`): 43.58 / 44.28 (left),
  ~43.7 from the top / bottom side readings of the right tab -> **2.0-2.3** per side. Crop `j2_tabR.png`: the right
  tab's laminate band reaches ~0.8 beyond the orange outline on both sides in x, top / bottom on the line.
- Drawing: both tabs 24.30 x 43.90 (expansion 2.3 both ways).
- Judgement: y fits; x is under-drawn by ~0.5 (left) / ~1.0 (right) per side, at the limit of the ~1 mil rule and barely
  visible at 1x on the whole-J2 crop (`j2.png`). **Proposal: leave** (KiCad's single pad margin cannot give x 3.0 /
  y 2.2; if wanted: tab margin 2.2 plus a filled F.Mask rect per tab of the measured size 25.8 x 43.9, centred on the tab).

### D3 -- the board's left and right ends: the mask stops short of the outline (no opening drawn)

- Photo, left end (`edgeline F.Mask 4.5 125 4.5 315 --angle 0 --ch s --thr 110 --rising up`): the mask edge runs at
  photo x 4.3-6.1 (16 points, fit **x 5.04, direction 90.19 deg**, rms 0.24) from y 125 to 315, i.e. ~5.0 mil from the
  outline (x 0). It continues onto the start of the top-left arc (photo y 95: x 5.2, ~3 mil from the arc; y 105: 6.4,
  ~5.8 mil) and the bottom-left end (y 320-345: ~5). Right end (`edgeline F.Mask 1366 15 1366 458`, `--rising down`):
  photo x 1364.8-1366.3 (21 points, fit **x 1365.56, 89.99 deg**, rms 0.37), i.e. ~**6.3** mil from the outline
  (1371.84), the whole height including next to the corner arcs (y 3: 1366.3; y 462: 1366.4). The strip is bare
  laminate: olive, h 55-58 / S 69-89 (`level`, (1, 280), (1369.5, 240)) against mask over laminate h 82-86 / S 130-143.
  The **top and bottom edges carry mask right to the edge** (top: S edge at photo y -0.35 at x 300 / 700 / 1100;
  bottom: mask to 471.1-472.8 at x 400 / 900 / 1340). Crops `end_left.png`, `end_right.png`, `arc_tl.png`,
  `arc_bl.png`.
- The photo's own cut edge on the left tilts (`edgeline F.Mask -4 125 -4 315 --thr 40`: x -0.3 at y 125 to -5.0 at
  y 315, 1.4 deg), while the mask edge stays parallel to the drawn outline at a constant distance.
- Judgement: a constant pull-back of 5-6 mil along the two routed ends only, parallel to the design outline and not
  to the physical cut, with the mask running through the long top / bottom edges (panel / score edges): this looks
  like the **fab's edge clearance for the routed ends, not a designed opening**. **Proposal: keep it undrawn** (as
  now); put it in step 9's fab notes ("mask pull-back from the routed board ends ~5-6 mil, fab default"). A question
  for the user only if they want the original's look copied exactly (then: two F.Mask strips, 5.0 wide at x 0 and 6.3
  wide at x 1371.84, from end to end of each straight side).

## maskcheck (`maskcheck.py C F --work r7x`, whole side and `--box` round U3, U1, FID1)

Whole side: WHITE 731 blobs (16 804 mil^2), OPEN+ 334 (56 510 mil^2), SILK+ 46. Every WHITE / OPEN+ blob >= ~15 mil^2
that is not silk was put in one of these groups (blobs looked at on crops `w1.png` .. `w8.png`, `w4to8.png`,
`fabmarks.png`, `u5_all.png`, `mc_u3.png`, `mc_u1.png`, `mc_fid1.png`):

| group | blobs (examples) | what the photo shows | verdict |
|---|---|---|---|
| fab marks | (929.0, 126.9) 906, (913.7, 100.9) 539, (1011.3, 109.3), (1064.5, 101.6), (1053.7, 115.9), (994.0, 150.6), (896.7, 138.2), (1066.5, 143.7), (1023.3, 137.1), (1014.6, 151.7), (976.1, 141.5), (1001.2, 139.8), (969.0, 100.2) | the printed UL logo, "JK1", triangle, "94V-0", "3321" in white ink (`fabmarks.png`) | photo: F.Fab by decision, not printed |
| shine along copper under the mask | (991.9, 317.3) 536, (594.5, 327.4), (1155.0, 340.4), (836.7, 351.1), (583.9, 451.3), (958.0, 288.0), (973.8, 285.6), (809.8, 94.5), (723.5, 318.2) (U5's centre: no exposed pad, `u5_all.png`), (543.4, 33.0), (472.6, 31.0), (553.5, 357.1), (839.1, 54.9), (324.3, 26.8), the thin red lines in `mc_all.png` | bright reflections on the edges of traces / pours under cream mask (thick 2-4.6, cu 85-100 %) | photo effect |
| short link R25.2 - C12.1 | (769.4, 38.8) 15.6 | cream mask over the link trace, not finish (`w7.png`) | photo effect |
| board-end strip | (2.4, 104.7) 58 | the bare-laminate strip at the left end (D3) | not a drawing error |
| silk | designators at y 6-25 (C25 / R25 / C12 / C27 / R22 labels), U1 (1179.3, 390.8), J2 (882.6, 176.2), R26 (745.6, 70.0), C14 (1210-1220, 228), U5 (619.8, 453.4) ... | printed ink not covered by the drawn texts | for the silk reviewer, not mask |
| OPEN+ in U3's window | (206.1, 306.0) 47 590, (322.2, 194.9) 69, (164.6, 237.0), (265.1, 247.7), (122.2, 309.3) | the copper under U3 with its brown adhesive residue and stains, and bare laminate round the land row (read as mask by the tool, `mc_u3.png`) | photo effect (expected, `frame.yaml maskcheck` note) |
| OPEN+ rings of the holes / fiducials | H5 (61.3, 372.2) 713, H1 (162.3, 55.9) 666, FID1 (270.4, 40.7) 351, TH1 (500.9, 30.6), TH2 (469.5, 344.1), H4 (68.7, 179.0) / (70.3, 219.6) / (20.1, 200.8), H3 (1255.1, 421.5) / (1336.8, 424.0) / (1346.4, 394.6), H2 (1340.5, 59.1) / (1345.4, 85.1) / (1336.3, 109.9) | the dark bare-laminate annulus between ring / land and mask edge (`fid1.png`, `h1.png`, `th1.png`, `th2.png`) | photo effect |
| OPEN+ land bands | R25.1 (707.1, 29.1), C25.2 (672.3, 27.1), R25.2 (741.5, 27.1), U5.7 (699.9, 231.1), L27.2 (1165.3, 298.5), R22.2 (974.9, 74.0), J2.4 (957.6, 207.1), C12.2 (812.5, 36.4), U5.5 (797.7, 199.4), C14.2 (1217.5, 287.7) and ~90 smaller ones at land-opening edges | the bare-laminate band (2-3 mil) inside each land opening | photo effect |
| OPEN+ in U1's window | (1202.6, 378.1), (1183.4, 349.2), (1183.3, 372.7), (1225.5, 319.9) ... | bare laminate inside the window; (1183.4, 349.2) also contains D1's bulge | photo effect (+ D1) |

No WHITE blob shows a finish area (silver) that the drawing lacks, and no OPEN+ blob lies away from a drawn opening's
laminate band, hole ring or window interior.

## What I checked and found right

| item | measured (photo) | drawn (photo position) | result |
|---|---|---|---|
| 0402 openings, 13 parts / 26 lands (C7 C12 C13 C14 C22 C25 C27 R22 R25 R26 L6 L7 L27) | `cut --ch s --dark --thr 110` at 3 rows per side (lands.py); clean sides photo - drawn: left -1.3..+0.4 (mean ~-0.35), right -0.4..+0.6 (~+0.25), top -0.5..+0.9 (~+0.2), bottom -0.4..+0.4 (~0); crops `c25.png`, `c12_r26.png`, `c27_r22.png` | expansion 3.0 (24.95 square) | OK (photo ~3.3 x / 2.9 y: within noise) |
| U5 (8 lands) | L/R -0.8..+1.0 (mostly +-0.5), T/B -0.5..+0.8 on free sides; U5.4's "+4.2" is a narrow S > 110 line at the land's edge (`u54.png`; the real edge at 784.0 against 784.4); crops `u5_bot.png`, `u5_all.png` | 3.6 | OK |
| J2 contacts 1-5 | widths +0.1..+1.5 over drawn (mean ~+0.8: ~2.0 per side), web J2.1-J2.2 ~4.5; tops ~0.8 higher than drawn; crop `j2.png` | 1.6 (14.73 x 39.67) | OK (within ~0.5 per side) |
| J2 tabs | see D2 | 2.3 | D2 |
| FID1-3 | FID3 `circle --ch s --thr 110` d 35.65 at (1216.41, 76.12); FID2 d 34.58 at (557.35, 425.18); FID1 `fid1.png` on the line | d 35.02 at (1216.58, 76.45) / (557.88, 424.88) | OK |
| TH1 / TH2 | TH1 circle d 66.95 at (508.36, 54.31); rays (`edges --ch s --thr 110`, 8 directions) r 33.0-34.0 on both (outliers at stains) | d 66.64 (r 33.32) at (508.06, 54.22) / (467.90, 367.96) | OK |
| H1-H3 | H1 edges top 29.01 / bottom 131.05 / left 121.49 / right 224.41; H2 circle d 103.49 at (1295.59, 80.23); H3 d 103.40 at (1295.95, 394.76); crop `h1.png` | H1 28.57 / 131.69 / 121.49 / 224.61; H2 d 103.12 at (1295.54, 80.41); H3 at (1295.93, 394.64) | OK |
| H4 / H5 (mask side) | rays at 100-260 deg: r 31.0-31.8 (one stain 29.0 / 30.5); crops `h4.png`, `h5.png` | r 31.46 | OK |
| U3 window, top | `edgeline` grey 185: y 175.00-175.75 (18 points, x 140-320) | 175.44 | OK |
| U3 window, right | r 50: x 324.4-326.3 (mean ~325.4, y 180-405) | 324.97 | OK |
| U3 window, bottom-right step and lower right side | along the step's normal 6.48 (drawn 6.0); x 320.9-321.2 at y 418-424 | step (324.97, 408.14)-(320.70, 415.42); x 320.70 | OK |
| U3 window, bottom | y 424.8-425.2 (x 171-245, 307-318; the residue band at x 255-290 reads high, the green edge at 425 on `u3_bottom.png`) | 424.88 | OK |
| U3 window, lobe | x 100: 447.58; x 80: 442.07; x 118: 448.29; steep side 131.42 (y 436) / 130.06 (y 445); lower-left side 58.57 (normal at y 418.5); crop `u3_lobe.png` | 447.43 / 441.47 / 449.00; 131.90 / 130.02; 58.49 | OK (<= 0.7) |
| U3 window, left between H4 and H5 | x 58.64-59.02 (9 points, y 246-334, rms 0.08) | 58.83 | OK |
| U3 window, left above H4 and top-left | x 60.14 / 58.95 / 57.55 / 56.15 at y 146 / 150 / 155 / 160; top y 142.96-143.08 (x 66-94) | 60.10 / 59.00 / 57.61 / 56.23; 143.02 | OK |
| U3 window, the diagonal | edge along the normal at 6 points: 7.79-8.49 (drawn 8.0) | (97.91, 143.02)-(135.12, 175.44) | OK |
| U3 window meets H4 / H5 | the window line runs inside the holes' openings; the dark ring on the window side (pour clearance, r ~38) is laminate inside the window; mask side of the rings as above | union of window + circles | OK |
| U1 window, top / bottom / right | top y 317.09-317.27 (x 1199-1206; the necks above are cream mask, `u1_top.png`); bottom 381.2-382.0; right (S 70) 1226.2-1226.9 at y 339-380 (corner rounding above) | 317.20 / 381.45 / 1226.65 | OK |
| U1 window, left | 1181.5-1182.5 except D1 | 1181.80 | D1 |
| vias (137, all tented) | ring S median per via (8 points on the ring, `level --ch s`; tented rings read S ~40-50); the six lowest (VCW002 27, VCE015 29, VCE023 29, VCE002 32, VCE007 33, VE032 33) looked at (`vias_low.png`): all cream mask over copper (low S from a neighbouring opening, silk ink or a filled hole) | tented | OK, none bare |
| vias in windows | VE032 / VE033's ring tops lie in U1's window (photo: finish up to the ring's cream part, as drawn) | the same overlap drawn | OK |
| openings on the photo the drawing lacks / drawn ones the photo lacks | none (maskcheck WHITE / OPEN+ groups above) | | OK |

## Orchestrator's routing (2026-11-29)

No drawing error. D1 (U1's window's left side 1-2.5 in over ~14 mil, under a bending trace) and D2 (J2's tabs ~0.5-1
wider in x than drawn) are at the ~1-mil limit and barely show at 1x: **accepted as drawn** (no over-polishing). D3 (the
mask stops ~5.0 / 6.3 short of the left / right board ends): read as the fab's routed-end clearance by drafter and
reviewer alike; **asked of the user with crops** (draw a band or not). The reviewer's one look into `mask_top.yaml` (for
U3's outline) is noted in the report; D1 rests on its own measurements.
