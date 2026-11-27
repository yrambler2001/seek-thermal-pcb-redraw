# Board C step 6c batch 2: F.Cu pours, east part (x ~635-1372): independent review 1 (`rzfe`)

Drawing reviewed: the combined build `rfx` (zones ZFE01-ZFE05 with their relief keep-outs JFE001-JFE024; the west
pour ZFW01 / ZFW02 / ZFW03 (g24's strip, VCW028's piece) belong to `rzfw` and were not judged). Judged from the photos
and the drawing only (`view.py --work rfx --overlay auto --fill` / `--overlay none`, `items.py`, `measure.py`,
`trackcheck.py`, `zonecheck.py`); no decision file or drafter report opened. Crops: `work\C\views\rzfe\`
(zonecheck picture `zc_F.png`, its enlarged pieces `zc_*.png`). All numbers raw photo readings unless marked design
(F.Cu: design width = raw + 0.2, gap = raw - 0.2, a single edge 0.1 into the copper).

## Summary

- **Connectivity: right.** `trackcheck.py C F.Cu --work rfx`: 48 groups joined, 0 open, 0 extra joins, 0 loose
  (g02, g44, g46, g47, g24 joined). The three necks that carry joins are in the fill and on the photo's line: N1 (x
  1157.7, photo 1.65-1.82 raw = 1.85-2.0 design, drawn ~2.0), N2 (the arc round VCE022, narrowest (931.5, 287.0)
  1.65 raw, 2.16 at (934.7, 290.6)), N3 (the band above VE023-VE026, ~2 design). Pieces the photo keeps apart are apart
  (VCW034's neck at (661-667, 385), VE029's piece bounded by the USB pair / USB0_ID, VCE021 in a closed ring).
- **zonecheck** (box 635 0 1372 472): 56 MISSING (437 mil^2), 136 EXTRA (1294 mil^2); every listed blob looked at (below).
- **1 wrong (W1, a step-5 track, not a zone), 1 doubtful (D1, five edges by the track rule where the photo's gap is ~8.1).**
  Everything else (joins, spokes, edges, free edges, necks) agrees within ~0.5 mil or is a known / accepted effect.

## Findings

### D1 (doubtful: rule policy) -- five pour edges facing a track sit at the rule 7.0, the photo has ~8.0-8.3

At five places a thin track runs off-centre in its channel: on one side the photo's pour-to-track gap is the rule
(6.8-7.1 design), on the other side it reads **7.9-8.3 design** (raw 8.1-8.5, outside the survey's 6.91-7.81). The drawing
makes 7.0 on both sides, so it has **~1.0-1.3 mil more copper along 25-100-mil edges** (visible on the overlays at zoom
5; zonecheck EXTRA thick 1.5-2.1, together ~280 mil^2 = ~22 % of all EXTRA in the box). The track positions agree with
the photo (centres within 0.05-0.1), so it is the pour edge, not the track. Measured with `measure.py C cut F.Cu X Y
--angle A --len L` (light plateau = pour edge; design edge = raw edge -/+ 0.1 toward the laminate):

| # | place | track (design edge) | photo pour edge, design | photo gap (design) | other side of the track | drawn edge (rule) | zonecheck EXTRA |
|---|---|---|---|---|---|---|---|
| a | P_M's east edge, x ~826, y ~281-310 and ~342-383 | TDI x 836.0 (834.5) | x 826.25-826.3 (cuts at y 290 / 300 / 360 / 375: plateau right edges 826.15-826.2 raw) | 8.2-8.25 | P_J side 6.97 | 827.5 | (827.0, 296.1) 37.1, (827.1, 361.9) 55.8 |
| b | P_M's west edge, x ~734, y ~304-346 | BUCK_MODE x 724.6 (726.1) | x 733.9-734.4 (y 310 / 320 / 335: 734.26 / 734.19 / 733.8 raw) | 7.8-8.3 | west side 7.04 | 733.1 | (733.9, 319.5) 36.8, (734.0, 341.2) 11.8 |
| c | P_J's east part, x ~895, y ~317-361 (west of the TMS run) | TMS_SWDIO x 904.95 (903.45) | x 895.3 (y 325 / 340 / 355: 895.21-895.33 raw) | 8.1-8.15 | east side 7.08 | 896.45 | (896.1, 339.3) 53.7 |
| d | the strip x ~1175, west edge, y ~354-410 | USB_DM_CONN x 1163.35 (1164.85) | x 1172.85 (y 365 / 370 / 380 / 395 / 405: 1172.9-1172.98 raw) | 8.0 | (pair side) | 1171.85 | (1172.6, 382.5) 66.9 |
| e | the south pour's top edge, y ~383, x ~994-1023 | RESET_N y 373.6 (375.1) | y 383.0-383.25 (x 1000 / 1010 / 1018: 382.93-383.15 raw) | 7.9-8.15 | finger side ~7.3 | 382.1 | (1016.6, 382.9) 19.0 |

Other track gaps sampled in the area are at the rule (raw 6.8-7.8: TDI y 391.5 both sides 7.19 / 7.21; TMS x 940.1
7.14; TFC021's diagonal 7.77 / 6.99; USB_DM diagonal 6.81; USB0_ID y 281.5 7.12 / 7.29; USB_DP y 412.4 7.00; TFC016 y
247.8 7.24; RESET_N diagonal 7.69 / 6.91), so the five are local, not a different rule.

Why doubtful: the method says "elsewhere the decided rules make every gap", and the user's choice keeps the rule where
the photo's gap is "~1-2 mil off" -- but the listed known differences (LOWLAND, VE023, TH1, H4 / H5) are all places
where the photo is *narrower* than the rule; here it is wider, which an outline can reproduce without a local rule.
**Proposed fix (if the orchestrator wants it faithful):** trace these five edges in the zone outlines at the measured
design edges (ZFE01: a x 826.3 from y ~281 to ~383 (leave VCE026's N / S spokes, centred x 819.8, inside), b x 734.2
from y ~304 to ~346 (meeting VCW032's clearance arc at the bottom), d x 1172.85 from y ~354 to ~410, e y 383.1 from x
~994 to ~1023; ZFE02: c x 895.3 from y ~317 to ~361); or accept them as the one-rule-per-type difference and add them
to the known list.

### W1 (wrong; a step-5 track, outside the zone scope) -- TFC013's end at L6.2 (834-844, 174-188)

- Photo: the USB0_VDDA3V3 trace from VCE008 runs down the diagonal x + y = 1020 (cuts at (853, 167) / (845, 175) /
  (865, 155), angle 45: x + y 1019.84-1020.03, w 2.31-2.45 raw; vertical cuts x 844 / 846 / 848: centres on x + y
  1019.7-1019.9) only to about **(842.3, 177.6)**, then **turns horizontal** into L6.2's east side: vertical cuts x 842 /
  840 / 838 centre y 177.03 / 177.59 / 177.87 (w 2.77 / 2.47 / 2.85: a plain trace), x 836 y 177.71 w 6.61 (the flare
  into the land). Below it (834-842, 180-188) is bare laminate.
- Drawing: TFC013 (833.6, 186.6) -> (882.9, 137.3) keeps the diagonal down to L6.2's lower-right corner: its last ~12 mil
  run 2.4-4 mil below the photo's trace over bare laminate. zonecheck: EXTRA (838.0, 182.8) 34.4 mil^2 thick 3.2 and
  MISSING (837.1, 177.8) 22.8 mil^2 thick 3.5 (the horizontal stub not drawn).
- Fix: TFC013 path `[L6.2, [842.1, 178.1], VCE008]` (the horizontal at the land centre's y 178.1, 0.2-0.5 off the
  measured 177.6-177.9: within the "Ends" rule; the diagonal keeps x + y = 1020.2 to VCE008 at exactly 45 deg). Re-check
  the NE pour's west tip edge at (845-860, 180-190) after the change (its clearance to the drawn track end moves).

## Notes (not findings): known / accepted effects seen at the zonecheck blobs

- **LOWLAND-type land sides not in the README list** (photo gap 1.4-1.7 narrower than 7.2; the drawing has the rule,
  as the user chose; no join cut off): R22.2 east (dark 5.70-6.01 raw at y 70 / 77 / 84 -> 5.5-5.8 design; its west side
  7.47-7.65 raw) -> MISSING (981.4, 76.7) 27.1 mil^2; L27.1 north (5.80-5.82 raw at x 1170 / 1175) -> MISSING (1174.0,
  243.8) 14.1; J2.MP (1013) north (5.82-5.97 raw at x 1009 / 1013 / 1018) -> MISSING (1014.6, 222.8) 15.4. The listed
  R25.2 W (MISSING (728.6, 39.8)) and C12.2 W ((807.8, 39.2)) are in the west reviewer's pours.
- **LCORN / relief corners**: KiCad's rounded relief and land knockout corners leave ~2-3 mil more copper at the outer
  corners of pad reliefs: R22.1 (EXTRA (948.7, 53.4) 26.9, (946.4, 28.2) 10.6), C27.1 ((850.7, 54.0) 21.9, (882.3, 55.9)
  11.0), C14.1 ((1236.2, 275.2) 19.2, (1236.9, 244.7) 12.3; MISSING (1230.6, 266.0) 5.7), R22.2 SW (950.2, 92.9) 14.0, the
  land corners round L27 / C14 / U1 (zc_u1.png).
- **Relief petal shape**: the original's via reliefs are lens-shaped (petals taper at their ends); KiCad's are square-ended
  quarter annuli: small EXTRA at the petals' outer corners (VE010 (1325.4, 129.6) 13.7 / (1336.2, 121.2) 11.9, VE012
  (1255.2, 162.3) 10.1, VE019 (1322.9, 252.2) 10.9) and MISSING slivers where a petal end nearly meets a clearance
  (VE014's SW petal - VE015's clearance (1107.2, 200.0) 11.6, thick 2.1; no join involved).
- **KiCad's sharp fill corners** where two clearances meet (the original rounds them): P_J's top at VCE016's relief /
  the channel (920.6, 268.2) 13.3 and (893-897, 266-275); VE037's NE wedge (1046.8, 402.6) 9.6; the finger root (993.2,
  351.8) MISSING 5.5. All ~2-2.5 mil, not at 1x.
- **Teardrops** (KiCad adds them later): MISSING at VCE022 / TFE002 (912.5, 304.1), the RESET_N via VCE0.. / TFE003
  (930.2, 319.0), (930.0, 324.5), VCE029 / TFE001 (916.3, 394.6), (916.1, 389.2), VE030 (1026.9, 376.8), VE021 (1111.2,
  279.3), C7.1 / TFE010 (1197.5, 428.1), (1186.1, 427.8), U5.2 / U5.3 wide links (707.3, 421.1), (758.1, 421.1), (756.3,
  432.2), U5.4 / TFE013 (794.7, 417.2), VCW024 (703.2, 297.4), VCW032 (715.6, 355.2), (727.5, 348.2), VCE008 / TFC013
  (878.5, 145.7), U5.5 (799.6, 235.7).
- **Clearances ~1 mil off-centre** (fab registration of the clearance artwork; not at 1x): VE008 (photo clearance circle
  centre (1109.5, 148.75) r 15.63 design vs the ring (1110.3, 148.8): EXTRA (1094.8, 148.6) 19.0); FID3 (photo outer
  r 21.57 about (1217.2, 78.2): EXTRA (1232.8, 92.0) 32.4 thick 1.8); H2's right tip (EXTRA (1351.3, 93.5) 16.7, the
  last ~12 mil of a 2-mil tip); VCE022 W 7.98 design (rule 7.5); VE001-VE002 waist (1062.4, 70.1) 12.1; VE031 top
  (1075.7, 362.8), (1086.0, 360.0); VCE033 top (844.9, 410.1). All <= ~1.5 mil.
- **Tips** (2-mil-wide slivers, +-1-2 mil at their very end): H3's tip (photo x 1351 / 1352 / 1353 to y 381.3 / 384.2 /
  388.7 design, drawn 382.5 / 384.7 / 386.9), the top tip at H2 (1286, 26) (MISSING speck only).

## What I checked and found right

| item | photo (raw unless noted) | drawing |
|---|---|---|
| g02 one piece | centre piece -> VCW022 -> P_M -> VCE031 / U5.4 -> column x 813-835 -> bottom strip -> VCE034 -> south pour -> bottom edge -> strip x ~1175 -> region (1158-1178, 312-345) -> N1 -> NE pour -> SE pour | same; trackcheck joined |
| N1 sliver x 1157.7 | 1.72 / 1.82 / 1.79 / 1.61 at y 255 / 265 / 295 / 310 (centres 1157.73-1157.77) | x ~1156.9-1158.7, between the USB_DM rule (1156.85) and L27.1 / L27.2's (1158.7) |
| N1's blind bar y 279.5 | 6.48-6.84 wide (design 6.7-7.0), tip x 1180.3 | 276.3-282.8 (6.6, the two land clearances), tip ~1180.3 |
| N2 (arc round VCE022) | narrowest 1.65 at (931.5, 287.0), 2.16 at (934.7, 290.6), 3.55 at (926, 282.4) | present, outlines on the photo's edges (zc_n2.png) |
| N3 (above VE023-VE026) | band y ~290-292 | present (zc_n3.png); VE023 W = the known VE023 difference |
| VCE016's S neck into P_J | x ~903-910 | same (zc_vce016.png) |
| band x-y 638 -> VE027 (solid W neck), finger to (1002.5, 364.8) | | same (zc_ve027.png) |
| VE029's piece, strip from (951, 227) | strip top y 227.2 design, w 7.87 design at y 240; necks between VE024 / VE025 and VE025 / VE026 | same; separated from P_J / NE / south pour by the USB pair and USB0_ID |
| VIN_LDO pour (L27.2, U1.4, U1.3, C14.2) and the GND edges facing it | | traced; zc_u1.png shows no difference beyond land corners |
| U1.5 - U1.2 GND neck; U1.2-VE033-VE036-C7.2 band | | ZFE05 and the tracks on the photo's copper |
| VCW034 separation (663.5, 402.3) | dark neck at x ~661-667, y 383-387 | same (a6_vcw034.png) |
| edges: top | 25.64 raw line fit x 1000-1180 (rms 0.07), 25.84-25.97 at x 910-943, 25.37-25.56 at x 1255-1280 -> 25.5-25.9 design | 25.59 |
| edges: right | x 1353.85 (fit y 120-340) / 1353.99 (y 290-340) -> 1353.95-1354.1 design | 1353.94 |
| edges: bottom | 453.32 (fit x 820-1185, rms 0.08) / 453.29 (x 1040-1185) -> 453.4 design | 453.41 |
| H2 / FID3 clearances, the tip near (1286, 27), H3's knockout and tip, the SE pour's free west edge (1229-1236, 300-340) | | follow the photo (zc_toptip.png, c5_se.png) within ~1 mil |

Joins (spoke widths raw at the middle of the relief gap; drawn spokes 7.1 unless noted):

| GND via / land | photo | drawing |
|---|---|---|
| VCW022 (725.6, 263.9) | W solid, S 7.01, N / E none | same |
| VCW035 (698.7, 402.2) | W 6.90, N 7.08, E 6.92, S none | same |
| VCE026 (819.8, 325.6) | N 7.00, S 7.16 (E: the strip edge, W: gap) | same |
| VCE031 (800.0, 402.6) / U5.4 | VCE031 copper to the ring N / E / S, W gap (dark reaches the ring's outer edge, 791.7); U5.4 E spoke 6.48-6.55 at y 434.2, link TFE013 | same (a4_vce031.png) |
| VCE034 (885.7, 424.5) | N 6.65, W 7.11, S 6.91, E merged into VCE035's clearance | same |
| VE037 (1035.2, 417.5) | N 6.85, W 7.04, S 7.20, E merged into the channel | same |
| VE029 (1138.4, 370.5) | W 7.06, S 7.02; N / E merged | same |
| VE027 (1010.2, 346.4) | solid W neck from the band, closed elsewhere | same |
| VCE021 (983.9, 262.8) | closed dark ring | closed ring |
| C27.1 | W 6.96, S 6.64; N: land reaches the pull-back dark; E: TFE014 to VCE001 | same |
| VCE001 | E, S spokes; W the track; **N none** (the relief merges into the top pull-back) | same |
| R22.1 | W, E, S spokes; N none (land top 28.2-29.0 raw = pull-back dark above) | same (b3_r221.png) |
| VE005 | W 6.82, S 6.89, E 6.66; N merged into VE002 / VE003's clearance | same |
| VE006, VE010, VE011, VE014 | four spokes 6.64-7.36 | four spokes |
| VE012 / VE013 | VE012 W, S (N cut by VE009's clearance, E merged); VE013 N, E, S | same (b6_ve1213.png) |
| VE018 | N 6.56, W 6.99; S / E merged | same |
| VE019 | **W wide: 8.90 / 9.12 / 9.86 at x 1298 / 1296.5 / 1295 (9.1-10.1 design)**, N 6.55, S 6.87 | W 9.3 (relief pieces 260.65 / 269.95), N, S |
| VE020 | N 6.52, S 6.86; W merged with VE019's; **E none** (the petal runs into the right pull-back) | same |
| C14.1 | **E broad: 10.24-12.74 (narrowest 10.4 design)**, N 6.84, S 6.72; W merged into the VIN channel | E 10.6 (pieces 254.05 / 264.65), N, S |

## Commands (main ones)

- `trackcheck.py C F.Cu --work rfx` (and `--groups g02,g44,g46,g47,g24`)
- `zonecheck.py C F.Cu --work rfx --box 635 0 1372 472 --png work\C\views\rzfe\zc_F.png`
- `items.py C 635 0 1372 472 [--kind ...] --work rfx`
- `measure.py C cut F.Cu X Y --angle A --len L [--dark] [--at ...]` (spokes, necks, gaps, track positions; ~60 profiles),
  `measure.py C edgeline F.Cu ... --thr 150` (top x 910-1000 / 1000-1180 / 1240-1280, right y 120-340, bottom x 820-1185),
  `measure.py C circle F.Cu ...` (VE008, FID3, VCE027 / VCE033 / VE031 / VCE029 / VE030 clearances)
- crops `view.py C F.Cu X Y W H --zoom Z --work rfx --overlay auto --fill [--labels]` and `--overlay none`, in
  `work\C\views\rzfe\` (a1-a9, b1-b7, c1-c6, d1-d5, e1-e2 + zc_*.png)

## Orchestrator's routing (2026-11-27)

- **W1** (TFC013's end at L6.2) -> fixer `fzf1` (the step-5 track's path, then the pour edge beside it re-checked).
- **D1** (five one-sided track gaps 7.9-8.3 vs the rule 7.0: P_M E / TDI, P_M W / BUCK_MODE, P_J / TMS_SWDIO, the
  strip x ~1175 / USB_DM, the south pour's top / RESET_N): **accepted as known differences** (the user's "one rule per
  layer and type"; the drawing has ~1-1.3 more copper, nothing carrying a join is cut; the same kind was accepted on
  In2 / In3 and in the west pour). Listed in C/README.md with the unlisted LOWLAND-type sides (R22.2 E, L27.1 N, J2.MP N).
