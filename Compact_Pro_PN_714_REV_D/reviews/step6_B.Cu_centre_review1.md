# Board C step 6c batch 3 -- B.Cu pours, centre part: independent review 1 (reviewer `rzbc`)

Build reviewed: the combined build `rbx` (`--work rbx`). Area `--box 690 20 1125 445`, the five centre GND pieces
**ZBC01** (top edge, x 700-871), **ZBC02** (left of L3), **ZBC03** (under / right of U6), **ZBC04** (VE037 / J1.6 /
J1.8), **ZBC05** (below C10.2). The bottom pour x ~733-930 (VCE031 / C19.2 / VCE034) and everything at x < 733 is
`rzbw`'s, x > ~1120 `rzbe`'s. Judged from the photo and the drawing only (no decision files, no drafter reports).
Crops: `work\C\views\rzbc\` (`*_ph` bare photo, `*_ov` outline overlay, `*_fill` filled overlay, `zc_*` zonecheck).
All measurements `measure.py C ... B.Cu` with `--thr 150` (the photo's levels ~80 / ~225); design = raw - 0.1 for a
copper width, raw + 0.1 for a gap, a single edge 0.05 in from the photo's.

**Result: 1 wrong (W1, a track neck, not a pour outline), 4 doubtful / minor (D1-D4), the pours themselves right.**
Connectivity: `trackcheck.py C B.Cu --work rbx` 119 groups joined, 0 open, 0 extra joins, 0 loose (in my box 62
joined, 0 extra, 0 loose). `zonecheck.py C B.Cu --work rbx --box 690 20 1125 445 --png work\C\views\rzbc\zc_B.png`:
14 MISSING (111 mil^2), 42 EXTRA (292 mil^2); every listed blob is classified below.

## Findings

### W1 -- the C18.1 - VE011 neck is drawn 3 wide, the photo's is ~5 (MISSING 13.1 + 11.6 mil^2)

- Place: B.Cu (1031-1042, 160-171), the 45-degree neck from C18.1's bottom-left corner down to VE011 (group g34;
  track TBE014/1 (1045.62, 156.08) -> (1031.80, 169.90), w 3, then TBE014/2 8.6 long east-west into VE011).
- Photo: a clean band with parallel edges between the dark lobe left of C18.1 and the dark band under C18.1, centred
  on the track's axis (x+y 1201.64-1201.88 vs the track's 1201.7). Width across it (`cut C B.Cu X Y --angle 45 --len 7`,
  profile along (1,1)): 5.35 / 4.92 / 5.26 raw at x-y 866.3 / 868.3 / 870.3 -> **4.8-5.25 design**; nearer the land
  it widens into C18.1's corner flare (9.6+).
- Drawing: the 3-mil track; VE011's teardrop is built on the short east-west stub TBE014/2 and points east
  (crop `c18b_fill.png`), C18.1's flare reaches only ~4 out of the land, so the middle of the neck is the bare 3-mil
  track. zonecheck: MISSING (1035.4, 161.8) 13.1 mil^2 thick 3.0 (upper-left flank and the land-corner flare) and
  (1038.3, 166.7) 11.7 mil^2 thick 1.1 (lower-right flank). Connectivity is not affected.
- Fix (a track / teardrop item, not in the pour files): give TBE014/1 its own width ~**5.0** (design, from the three
  cuts), as the teardrop step did for the short links TBE013 (5.6) / TBD030 (5.5) / TBE024 (5.8); or a small GND neck
  zone traced to the band. Not listed in C/README.md's accepted teardrop differences.

### D1 -- convex pour corners where two clearances meet: the photo's are rounder (EXTRA 4-8 mil^2 each)

At these corners the original rounds the pour (r ~2-4); KiCad's fill keeps the corner of the two clearance curves
(only min_width / 2 rounding):

| place | blob | the two clearances | photo |
|---|---|---|---|
| ZBC05 east end, bottom (1016.8-1020, 372-375.5) | EXTRA 6.8, thick 2.2 | VE030 (RESET_N) ring 7.5 + J1.3 (TDI) 7.3 | end x 1020.1 at y 370 (= drawn, gap to VE030 8.0 design); bottom 374.9 at x 1010-1016 (drawn 374.66); at x 1019 the edge is already up at 372.0 (`cut --dark` 1019,377: 11.83) |
| ZBC04 top-right (1117-1121, 407.5-410.5) | EXTRA 6.8, thick 2.1 | J1.7 (VBUS) 7.3 + VE034 ring 7.5 | top edge 407.75 at x 1108-1115 (drawn 407.96, gap 7.2 design); 408.5 at x 1117, 409.5 at x 1119 (drawn ~407.1) |
| ZBC03 blob, bottom-right (1081-1086.5, 181-185) | EXTRA 8.4, thick 1.8 | L3.1 (VBUS) 7.3 + VBUS track TBF005/2 7.1 | diagonal gap 7.7 / 8.1 design at x-y 909 / 903 (track found on its drawn axis, x+y 1280.84-1280.88, w 4.4-4.55), 9.6 raw at the corner |
| ZBC05 stem bottom corners (980.5, 396.9) / (989.7, 397.7) | EXTRA 4.3 / 5.2 | J1.1 / J1.3 clearance arcs + TDI track | the stem keeps straight sides x ~980.6 / ~989.6 to its rounded end at y 398.95 (drawn end 398.6, gap 6.9 design); the drawn sides flare out along the J1 arcs at the bottom |

Same effect, under the 4 mil^2 listing limit: the relief "horn" tips of U2.A5-A2's reliefs (x 744-747, 776-779,
807-810, 839-842 at y ~43-46), VCE016's (922.5-924.5, ~250 / ~261), VCE021's (MISSING (968.2, 258.5) 4.1) and VE005's
SW / SE lobes: the photo's relief lobes have rounded corners, KiCad's sharp. Proposal: **accept** as a KiCad
difference (like LCORN); if wanted, the three largest could get a chamfer point in the outline (ZBC03 at ~(1083.8,
183.1) -> (1090.5, 176.4) on x+y ~1266.9; ZBC04 at (1117, 408.3) -> (1121, 412); ZBC05 at (1016, 375) -> (1019.5, 372)).

### D2 -- ZBC05's lower-left flank along J1.1: ~1.5 mil more copper than the photo (EXTRA 9.9 + 8.9 mil^2)

- Place: (969-981, 374-387), blobs (979.0, 383.0) 9.9 thick 1.5 and (971.8, 376.0) 8.9 thick 1.6.
- Photo: the gap perpendicular to the edge (`cut --dark --angle 135` at (970,376) / (972,378) / (974,380) / (976,382) /
  (978,384.5)): 7.91 / 7.18 / 7.56 / 8.85 raw (7.3-8.0 design; 9.9 at the TCK track end); the pour edge at x-y ~597.3.
  The stem's left edge x 980.6 at y 385-394 (drawn ~980.2-981.0).
- Drawing: the J1.1 (TCK_SWCLK) clearance 7.3 from the drawn land; J1.1's photo land is ~0.5-1 larger at its NE end
  than drawn (`cut` y 391.3: 26.86 raw wide, right end 973.6 vs drawn 973.15; ray at 45 deg 9.95-10.47 vs drawn r
  9.35), so the drawn edge sits ~1-1.5 closer to J1.1 than the photo's.
- Classification: a one-rule difference (photo gap 0-0.7 wider) plus J1.1's land size (step 3). Proposal: accept;
  alternative, trace this flank as an edge at x-y ~597.3 from (970, 373) to (980.5, 383.5).

### D3 -- C10.2's S spoke sits 0.8 west of the land centre on the photo

- Photo: the neck from C10.2 down into ZBC05 (`cut` at y 360 / 362 / 364, --angle 0): centre **992.03-992.05**, width
  6.91-6.95 raw (6.8-6.85 design). C10.2's land itself is in place (y 339 cut: 983.44-1002.17, centre 992.80 vs drawn
  992.86).
- Drawing: spoke x 989.46-996.26 (6.8, centred 992.86).
- 0.8 mil, below zonecheck's 1-mil tolerance, invisible at 1x; KiCad centres pad spokes. Proposal: accept (noted only
  because it is above 0.5).

### D4 -- outside the pours: the VDD X band's concave corners (MISSING 14.1 + 13.2 mil^2)

(757.0, 191.3) and (766.0, 200.0): the filleted inner corners of the X-shaped VDD band U2.E5-E4-F4 (track TBC016/1,
w 9, crossing at (756.7, 200.2)); the photo fills the concave corners (crop `x_fill.png`), the drawn 9-mil tracks
cannot. A step-5 track item, for the orchestrator (accept, or a small VDD zone at the crossing).

## zonecheck blobs not in the findings

- **Known one-rule differences (not findings)**: EXTRA (1057.4, 180.2) 7.9 -- ZBC03's blob bottom over L3.1's left
  step (x 1052-1062): photo gap 8.24-8.6 raw (8.3-8.7 design; L3.1's step top 187.6 on photo and drawing) against the
  rule 7.3; EXTRA (1065.3, 165.6) 4.6 (strip-to-blob concave corner, ~1 thick).
- **Drill-hole registration (photo)**: EXTRA (903.0, 237.3) 7.8 VCE014, (722.3, 79.1) 7.9 VCW004, (756.3, 79.9) 5.9
  VCE002, (1106.5, 152.8) 8.1 VE008, (1007.5, 351.3) 5.1 VE027: inside the ring, 5.4-5.6 from the via centre, where
  the photo's larger / offset drill hole shows dark.
- **Land / track edges (steps 3 / 5, not pours)**: MISSING (962.1, 28.2) 7.2 (C20.2's top; C20's lands ~1 larger on
  the photo, README step-8 note), (967.2, 61.7) 4.8 / EXTRA (972.6, 61.0) 5.8 (C20.2 / X1.1 junction), MISSING
  (1027.6, 188.3) 8.1 (no flare at L3.8's end of TBE013: README's accepted teardrop difference), (1103.1, 112.0) 4.7
  (U6.8-VE007 neck), (1082.7, 140.1) 4.4 (TBE015 into C18.2); EXTRA (941.5, 89.4) 8.3 / (941.3, 144.8) 6.2 (X1.4 /
  X1.3 corners), (1109.3, 111.8) 7.1 / (1117.2, 110.2) 5.3 (U6.8's bottom edge / corner), (1053.1, 189.1) 6.5,
  (1075.0, 236.3) 6.3, (1054.0, 236.2) 4.1, (1012.1, 209.9) 4.1 (L3 lands), (968.0, 357.2) 4.6 (R3.8 corner),
  (704.9, 54.4) 4.4 (U2.A6's ball), (973.3, 178.9) 4.7, (946.1, 325.2) 4.4 (land corners).
- **Other reviewers' pours inside my box**: MISSING (857.2, 435.9), (816.0, 398.3), (795.7, 418.6); EXTRA (784.1,
  416.7), (733.4, 425.6), (880.3, 382.6), (696.3, 407.3), (752.8, 421.1), (831.4, 418.8), (741.6, 416.6), (774.5,
  385.6), (868.3, 417.6), (701.5, 421.3), (772.1, 407.4), (854.8, 411.3), (785.9, 390.1) -> `rzbw`; MISSING (1118.0,
  205.9) 4.1 (ZBE04) -> `rzbe`.

## Checked and found right

| item | check (photo, design values) | drawing |
|---|---|---|
| ZBC01 top pull-back | `edgeline C B.Cu 712 26 860 26 --angle 90 --thr 150`: 19 points, y 26.09 raw (rms 0.06, -0.055 deg) -> 26.14 | 26.15 |
| ZBC01 west end at VCW002 (VDD) | edge 702.75 / 703.25 / 703.0 at y 34 / 38 / 41; ring-to-pour gap 7.28 design at y 38 | 7.5 rule: 702.76 / 703.4 / 703.2 |
| ZBC01 gap to U2.A6 (DBGEN) | 7.37 design above the ball (x 710) | 7.3 |
| ZBC01 joins U2.A5 / A4 / A3 / A2 | one N spoke each, narrowest 6.67 / 6.48 / 6.78 / 6.86 design at y 49, centres 740.96 / 773.05 / 803.8 / 836.0 | N spokes 6.8 centred 740.9 / 772.9 / 803.9 / 835.9 |
| ZBC01 lobe dips | 49.23 at x 757 (drawn flat 47.7 between the arcs: < 4 mil^2) | ok |
| ZBC01 east 45-degree free edge | x+y 899.6 raw at three cuts; rounded tip at (870.7, 28.4) | x+y 899.5, traced |
| U2.A1 | no pour spoke (dark lobe 840-870), joined by tracks | ok |
| ZBC02 joins | VCE016 E spoke only, 6.87 design (centre 255.7); VCE021 W spoke only, 7.12 design (centre 262.6-262.8), N / S dark | E 6.9 / W 6.9 |
| ZBC02 VCE014 (VBUS) bay | gap 6.6-6.9 design E / NE / N, 7.7 NW (rays from the via) | rule 7.5 (one-rule difference, <= 0.9) |
| ZBC02 VCE015 (USB_GND_CONN) bay | gap 7.0 W, 7.8 NW | 7.5 |
| ZBC02 top edge vs USB0_DP | gap 6.55-7.2 design (x 905-958); diagonal 7.0-7.15 | 7.1 |
| ZBC02 bottom vs USB0_ID (y 281.5) | gap 6.6-6.9 design (x 925-958), edge 273.45 | 7.1, edge 272.9 |
| ZBC02 west arm (870-893, 185-224), its tip and the U2.E1 / F1 / USB0_ID clearances; west free edge x ~919.7-921.9 (y 266-272) | traced / rule within ~0.5 (arm top 195.8 at x 878 vs ~195.2) | ok |
| ZBC03 joins | U6.1: S spoke 6.9 design (centre 1014.1), E side solid into VE005's copper; VE005: W / E (7.1-7.25) / S (6.96) spokes, N dark (ring edge = pour edge 98.1); C18.1: N 6.78 (centre 1040.2-1040.4), E 7.09 (centre 150.8), W / S dark | as photo, 6.8 / 6.9 |
| pad relief gaps (C18.1, U6.1, C10.2) | 7.8-9.5 design, mean ~8.7 | 8.95 |
| ZBC03 edges | top 102.29 at x 1050 (102.35); NE edge along VE003's / VE007's clearances (VE007 gap 7.34); west edge at X1.2's clearance, the step to x 983.3 and the bottom y 161.3 (crop `u6w_ov.png`) | ok |
| ZBC03 strip x ~1058.4-1063.65 | gap to C18.2 (VDD) 6.66-7.4 design; C18.1's E relief block | 7.3; strip 1058.58-1063.38 |
| ZBC03 blob (1040-1092, 163-183) | right edge 1090.4 (gap to VBUS x 1100 7.2-7.3 design); bottom 183.14 over L3.1 (gap 6.8-6.9); traced left end x ~1040 | 1090.65; 182.7; ok |
| ZBC03 vs VE006's piece (ZBE01), U6.8 / VE007 / C18.2 (VDD) | apart on photo and drawing (VDD copper between); trackcheck no extra join | ok |
| VE011 / L3.8 | tracks + teardrops (TBE012-TBE014), the light region round VE011 is the 5.6-wide TBE013 + flares (zc crop `zc_ve11.png`) | ok apart from W1 |
| ZBC04 joins | VE037 solid on its SE (copper beyond the ring only from y ~418, 1044.1 at y 417.5), J1.6 solid (top / top-left), J1.8 solid (top, top-left into the bridge) | solid |
| ZBC04 edges | tongue left edge 1043.5-1050.3 at y 416-425 (outline 1043.3-1050.3); gap to J1.7 7.2 design; to the VBUS diagonal TBE027 7.3-7.7; J1.5's end 7.85-8.0; bottom arch 445.55 / 445.52 / 446.05 / 446.34 / 448.0 at x 1084 / 1087 / 1078 / 1093 / 1098 | outline 445.5 / 445.46 / 445.99 / 446.28 / ~448.2 |
| ZBC04 dark slot (1068-1106, 422-437) | traced (crop `slot_ov.png`), e.g. 429.43-436.74 at x 1085 | hole on the photo's edges |
| ZBC04 right notch (1114-1121, 422-433) | traced | ok |
| ZBC05 join to C10.2 | S neck 6.8-6.85 design (see D3) | S spoke 6.8 |
| ZBC05 edges | top 365.05-365.2 (x 976-1016; outline 365.15-365.2), left end ~964.8-965.8, bottom to J1.3 374.9 (gap 6.76-7.07 design), east end to VE030 1020.1 (gap 8.0 design), stem end 398.95 (gap to TDI 6.9) | ok |
| ZBC05 vs VE030 (RESET_N) | dark 7.9 raw between them, apart | apart |
| pieces kept apart | the five pieces, VE011's tracks, the bottom pour and the east pieces: no two GND pieces touch in the drawing where the photo is dark | ok |
| pockets | only ZBC04's slot (traced); no other bare-laminate pocket without a cause inside the five pieces | ok |

## Orchestrator's routing (2026-11-28)

- **W1** (the C18.1 - VE011 45-degree neck ~5 wide on the photo, drawn as the 3-mil TBE014): fixer `fzb1` (that
  segment at its own width, as the teardrop step did for TBE013 / TBD030).
- **D1** (sharp corners where two clearances meet), **D2** (ZBC05 along J1.1, ~1.5: the rule and J1.1's land), **D3**
  (C10.2's spoke 0.8 off-centre: KiCad centres spokes), **D4** (the VDD X-band's filled inner corners at U2.E5-E4-F4,
  27 mil^2, step-5 tracks): zoom-level, accepted.
