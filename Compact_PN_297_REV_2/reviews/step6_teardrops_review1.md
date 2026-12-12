# Board B, step 6 -- teardrop review 1 (reviewer `rtdb`)

Frozen build `rtd`; photos and drawing only (view / items / measure / trackcheck / zonecheck). Design width = raw +
offset (F.Cu -0.2, B.Cu +0.2, In2 / In3 0). Teardrops are judged where tracks meet lands / vias; copper that runs into
an undrawn pour is not judged.

## How it was checked

- **494 junctions on all four layers** (F.Cu 101, B.Cu 339, In2 27, In3 27): every track end in a land / via, cut
  across the track every 0.5 mil from the land / ring edge out to 10 mil (links: all the way to the other land). Photo
  width = `measure.py` profile + local Otsu threshold, half length 10 mil (inner layers: median of 3 cuts 0.3 mil apart,
  plateaus split by dark streaks < 2 mil joined); drawn width = the drawn copper (lands, tracks, teardrops) on the same
  line. A helper only batched these cuts at the points named above.
- `zonecheck.py --box` round every junction reported below, and whole-layer zonecheck with the EXTRA blobs tested
  against teardrop-only copper; crops `work/B/views/rtdb/M_m1.png` .. `M_m7.png` (overlay, filled) for every finding.
- Numbers below: `photo/drawn` design widths at the given distances (mil) from the land / ring edge.

## Summary

| class | count |
|---|---|
| wrong | 6 findings (TH2 B.Cu; thin dogbone waists; 7 short links; 7 off-centre ends; U2.E1 / U2.H3 escape fillets; R9.1-TH1.1 link) |
| doubtful | 6 |
| ok (checked, no change) | the classes and points listed at the end |

The class settings fit on average everywhere (median photo - drawn at 1-3 mil: vias +0.1-0.2, inner vias +0.0-0.2,
U2 balls +0.3, 0402 +0.1-0.3, rect lands -0.3..+0.4). What is wrong are particular junction kinds the symmetric KiCad
teardrop cannot follow: dogbones / short links whose two flares do not meet, and track ends that enter a land off its
centre (the photo's fillet then sits on the land-centre side only).

## Wrong

### W1. TH2 on B.Cu (498.5, 385.8): flare on both flanks, the photo has it on the N flank only

- Photo (B.Cu, `measure.py cut ... --angle 90`, raw): x 510: track 379.0-383.1; x 508: 378.6-383.0 (4.41 = the track);
  x 506: 377.2-382.7 (5.44: the N fillet starts); x 504: 374.3-381.4 + pad copper above; x 500-502: lower copper edge
  ~380.1-380.3, i.e. the track's S edge *rises* into the pad (the photo's track bends up-left into TH2). `edges` along
  (492, 395) -> (508, 375): laminate all the way to (503.3, 380.9). So: fillet on the N flank from x ~507, bare laminate
  in the SW wedge between the track and the pad rim. Crop M_m1 (TH2 / TH2photo).
- Drawing: TH2's teardrop (length ratio 0.4 / max 1 mm, width ratio 0.95 / max 2 mm) fills both flanks; the S flank
  reaches (493, 392) - (510, 384).
- **EXTRA 114 mil^2** at (498.5, 385.8) (whole-layer zonecheck, thick 6.0; 73 mil^2 of it on teardrop-only copper,
  the rest the drawn track's S half where the photo's track already bends up).
- **Change:** let the track make the bend the photo shows: TBB011 west end horizontal from (529.71, 381.305) to
  **(507.0, 381.305), then 45 deg up-left to (499.0, 373.3)** (inside TH2's pad, ~22 from its centre (475.9, 361.9));
  keep TH2's teardrop (it then forms round the diagonal, on the N side). If it still spills into the SW wedge, reduce
  TH2's teardrop (e.g. max_width 0.5 mm, length ratio 0.3). TH2's In3 junction (497.1, 340.6) fits as drawn now
  (photo - drawn +0.2 / +0.8 at 3 / 4 mil): re-check it after any change to TH2's per-pad values. Target: EXTRA there
  < ~20 mil^2.

### W2. Thin B.Cu dogbones (U2 ball -> via, links 6-8 mil, w 4.33): waist ~1.1 narrower than the photo (borderline)

Narrowest reading inside the link (photo / drawn, design):

| dogbone | photo | drawn | | dogbone | photo | drawn |
|---|---|---|---|---|---|---|
| A10-VCW001 | 6.42 | 5.35 | | E7-VCW018 | 6.75 | 5.25 |
| A4-VCE002 | 6.29 | 4.67 | | F2-VCE011 | 5.76 | 5.38 |
| A5-VCE002 | 5.75 | 4.88 | | F5-VCW023 | 6.17 | 5.05 |
| A6-VCW007 | 6.12 | 4.93 | | G1-VCE012 | 6.65 | 5.49 |
| A7-VCW006 | 5.81 | 4.99 | | G3-VCE018 | 5.99 | 4.80 |
| B10-VCW004 | 6.41 | 5.25 | | H1-VCE019 | 6.65 | 5.49 |
| B6-VCW012 | 5.99 | 4.87 | | H6-VCW026 | 6.49 | 5.25 |
| B7-VCW011 | 5.99 | 4.99 | | J4-VCE020 | 6.25 | 5.25 |
| B8-VCW010 | 5.75 | 4.93 | | K1-VCE029 | 6.25 | 5.25 |
| C10-VCW008 | 6.29 | 5.25 | | K3-VCE028 | 5.88 | 4.83 |
| C6-VCW015 | 6.59 | 5.28 | | K4-VCE024 | 6.33 | 5.09 |
| C7-VCW014 | 6.49 | 5.21 | | K7-VCW028 | 6.08 | 4.92 |
| D6-VCW016 | 5.95 | 4.83 | | **D1-VCE007** | **4.91** | **4.74** |
| D7-VCW019 | 6.11 | 5.41 | | **J1-VCE022** | **5.09** | **4.90** |
| E3-VCE010 | 5.94 | 5.25 | | E6-VCW020 | 5.90 | 5.38 |

- Both ends fall short by ~1-1.4 at 1-4 mil, e.g. via end VCW016: 8.2/7.1, 7.8/6.6, 7.2/5.8, 6.5/5.2, 6.1/4.8 at
  0.5/1/2/3/4; ball end U2.C6: 8.2/7.9, 8.3/7.4, 8.2/6.5, 7.4/5.8, 6.6/5.3. 16 of the 30 dogbone vias are off by > 1 at
  >= 3 of those distances. Zonecheck lists no blob (each flank <= ~0.7 mil), so this is the class-level limit of the rule
  (~1 mil on most junctions): crop M_m1 (C6dog) shows it; at 1x it is faint.
- D1-VCE007 and J1-VCE022 (the narrow photo waists) are drawn right: keep them as they are.
- **Change (if the orchestrator takes it):** per-via teardrops on the 28 other thin dogbone vias: max_length 0.1778 ->
  **0.254 mm**, max_width 0.3048 -> **0.3937 mm** (the ring); the dogbone balls still in the 5-mil class (A4, A5, A6, A7,
  B6, B7, B8, D6, G3, K3, K7) into the 9-mil dogbone class (0.2286 / 0.3302) like the other 17. Target: waist within
  ~0.5 of the table; VCE007 / VCE022 / U2.D1 / U2.J1 unchanged. Wide dogbones fit (C2, C8, D4, D5, G8, J3, K5 within
  +-0.5; J6-VCW026 +0.6).

### W3. Short links (point 3b): the drawn waist is 1.6-2.8 narrower than the photo

Narrowest design reading along the link (robust: median of 3 cuts), constant part, and the class it fits:

| link (layer, near) | len | photo narrowest | photo along the link | drawn waist | zonecheck | class / change |
|---|---|---|---|---|---|---|
| C11.2-VCW013 (B, 547,132) | 6.9 | **7.37** | 7.4 constant over 3-4.5 | 4.99 | MISSING 6.8 (N) | **mid 7.48** (rule: 7.3-8.5) |
| C19.2-VCE035 (B, 893,412) | 5.6 | **7.36** | 7.4-7.7 | 5.37 | < 1 per flank | **mid 7.48** |
| C19.1-VCE034 (B, 853,412) | 5.9 | 6.90 | 6.9-7.4 | 5.22 | < 1 per flank | band edge; its twin C19.2 is mid -> **mid 7.48** |
| C28.1-VW007 (B, 157,152.5) | 11.3 | 6.98 (cuts x 157 / 159: 7.30 / 7.38) | 7.0-7.4 constant over ~5 mil | 4.33 | MISSING 12.5 (N, thick 2.0) | band edge, straight constant middle -> **mid 7.48** |
| R3.4-VCE021 (B, 937,298) | 9.3 | 7.16 (2 mil from R3.4) | 7.2-7.9 in the R3.4 half (cuts x 937/939/941: 7.87/7.55/7.57), 8.2-11.7 nearer the via | 4.33 | MISSING 18.2 (N, thick 3.5) | **mid 7.48** |
| R3.2-VCE026 (B, 937,332) | 9.3 | 6.71 (2 mil from R3.2) | 6.7-7.3 over 1.5-3.5, 7.5-8.6 toward the via (cuts 8.49/7.08/7.65) | 4.33 | MISSING 13.6 (S, thick 2.5) | **mid 7.48** (exception to the narrowest rule: thin leaves 2.4 missing all along) |
| VW033-R1.1 (F, 443,432) | 9.1 | 6.56 | 6.6-7.0 over 3.5-6 (cuts x 441/443: 7.35/6.62) | 4.52 | MISSING 8.4 + 5.2 | DRAFTING keeps it thin: then per-via VW033 / per-pad R1.1 max_length >= **0.254 mm** so the flares meet at ~6.6; or own width **6.5** (straight constant middle, as the VIN_LDO links) |

- Answer to the R3 question: they do **not** read 7.5-8.6 all along: R3.4-VCE021 7.2-7.9 near R3.4, R3.2-VCE026
  6.7-7.3 near R3.2, both 7.5-8.6+ only toward the vias. Mid 7.48 is within +-0.5 of the R3 halves (R3.2: +0.8 over
  1.5 mil) and the vias' teardrops cover the rest; thin + teardrops leaves 2.4-3 missing over ~6 mil.
- The photo's R3 links also sit off the drawn horizontals: centres 297.4 / 297.95 / 298.8 at x 937 / 939 / 941 (drawn
  299.09) and 332.7 / 331.6 / 331.1 (drawn 330.58): with mid 7.48 on the drawn path the N / S flank keeps ~1-1.5 missing
  near the via; shift the horizontal parts ~0.8 toward the readings if the step-5 rules allow it.
- With mid on all of these, re-check the gaps on their other sides (none is closer than ~5 to other copper on the
  photo).

### W4. Off-centre ends: the photo's fillet is on the land-centre side only

Where a track axis passes the land / ring centre by more than ~1/3 of its half-size, the photo fills the corner on the
centre side; KiCad's teardrop is symmetric about the track axis, so that side stays missing (crops M_m2, M_m3, M_m4,
M_m6, M_m7):

| junction (layer) | track axis vs land centre | photo/drawn at 1 / 2 / 3 / 4 mil | zonecheck |
|---|---|---|---|
| U2.D10 (B) | y 149.3 vs 146.1 | 10.3/6.2, 9.9/5.1, 9.2/4.7, 7.9/4.5 | MISSING 21.2 at (579.9, 145.4), N flank |
| VCE016 (B) (point 3c) | y 245.6 vs 249.2 | 9.6/6.3, 8.8/5.2, 8.3/4.8, 7.5/4.5 (6.2/4.4 at 6) | MISSING 15.0 at (974.5, 249.9), S flank (the blobs at (964.4, 239.9) / (955.9, 248.9) are undrawn pour) |
| X1.3 (B) | y 121.9 vs 124.4 | 11.2/7.4, 9.0/5.9, 8.5/5.0, 7.4/4.5 (5.4/4.3 at 6) | MISSING 10.2 at (921.9, 126.1), S flank |
| C14.1 (B, w 6.5) | y 240.95 vs 237.5 | 12.4/8.3, 11.4/7.2, 10.3/6.7, 10.5/6.5 (8.0/6.5 at 6) | MISSING 14.0 at (483.8, 236.1), N flank |
| L27.1 (B, w 6.5) | y 266.5 vs 271.9 | 12.8/8.0, 12.1/7.1, 11.2/6.7, 10.1/6.5 (8.9/6.5 at 6) | MISSING 22.4 at (483.8, 272.3), S flank |
| VE009 -> C1.1 (B, w 9.84) | y 146.0 vs 141.9 | 13.1/10.6, 13.0/10.1, 12.9/10.0, 12.6/9.9 | MISSING 9.0 (N) + 8.1, EXTRA 6.2 (S) |
| VW022 -> TP2.1 (B, w 9.84) | track N of VW022's centre | 13.1/10.1, 12.9/11.1 | MISSING 15.9 at (317.3, 337.9) S flank, EXTRA 7.1 N flank |

- Each is off by > 2 mil over > 2 mil of length (the single-junction rule); U2.D10 and L27.1 also > 20 mil^2.
- **Change (each):** end the straight run ~6-8 mil before the land edge and step at 45 deg onto the land's centre
  line, then straight into the centre, so the teardrop is centred where the photo's fillet is (e.g. U2.D10: horizontal
  to x ~577, 45 deg up to (580.2, 146.1), then into the centre; VCE016: run to x ~976, 45 deg down to (972.4, 249.2),
  then into the centre; X1.3: run to x ~916, 45 deg down to (918.5, 124.4)); the step lies inside the photo's flare
  copper. Alternative: per-pad / per-via teardrops with max_width up to the land size and max_length ~0.254 mm, if the
  outer flank stays inside the photo (check EXTRA). C14.1 / L27.1 also need the length: the photo's flare there is
  8-10 mil long (the C14.1-L27.1 link itself fits now: keep its end within ~1 of 10.2 / 9.0 at 0.3 / 1 mil).

### W5. U2.E1 and U2.H3 (B.Cu): fillet in the inner corner of the escape's first bend

- Photo: the copper fills the corner between the ball and the 45-deg leg (crop M_m7): cuts across the leg (135 deg,
  raw + 0.2): U2.E1 7.1 at (887.6, 183.5), 4.7 at (894.5, 188.5), 4.2 at (900.5, 194.5); U2.H3 7.0 at (824.0, 278.0),
  4.3 at (831.2, 282.8) -- a ~10-mil taper on the inner side of the bend.
- Drawing: horizontal stub + 45-deg leg, the ball's 5-mil teardrop on the stub only.
- **MISSING 37.9 at (883.8, 184.0) and 38.3 at (820.9, 278.5)** (thick 4.7 each).
- **Change:** per-pad teardrops on U2.E1 / U2.H3 with max_length ~0.3 mm (two segments allowed, so it follows the
  leg) and max_width ~0.4 mm; check the outer flank (bare laminate on the photo) gets < ~10 mil^2 EXTRA; if it cannot,
  a small fillet zone of the net (orchestrator's call). H3's escape has no thin neck within ~12 mil of the ball on the
  photo, so this does not touch point 2.

### W6. R9.1-TH1.1 link (B.Cu, x ~496, y 75-88)

- Photo: 19.9-mil link reads 7.2-8.8 at 1-4 mil from R9.1, **6.6-7.0 at 4.5-7**, 7.4-8.5 at 7.5-10, then widens to 12.4
  into TH1 (narrowest 6.64 design). Drawn thin, waist 4.33 over ~10 mil. **MISSING 33.2 mil^2** at (500.5, 77.3).
- **Change:** a straight constant middle of ~6.6-7.5: **mid 7.48** (or own width ~7.0); TH1.1's 5-mil teardrop is also
  shorter than the photo's ~6-mil flare into TH1: give TH1.1 max_length ~0.2 mm if EXTRA stays small.

## Doubtful

- **D1. U2.F10 -> VCW021** (B.Cu wide dogbone, (585, 212)): photo 12.4-12.6 at 0.3-2.5 mil from F10 vs drawn 10.0-10.2
  (+2.2-2.5 over 2.5 mil, ~7 mil^2, no zonecheck blob). Optional: U2.F10 per-pad max_width ~0.381 mm.
- **D2. In2 VE002** (point 3c, (1069, 55)): MISSING 14.6 at (1069.4, 52.0) (N flank) + 4.0 at (1068.6, 63.6), EXTRA 8.4
  at (1065.8, 56.8) (S flank): the off-centre pattern of W4, but In2 is see-through and streaked. Fix as W4 if wanted.
- **D3. VE030-J1.5** (B.Cu, (1053, 375)): narrowest 7.00 (7.0-7.2 over 3.5-5.5 of 7.5), drawn waist 5.44; no blob.
  Band edge: thin by the rule; mid 7.48 would match the C19 pair. Orchestrator's call.
- **D4. L3.7** (B.Cu, (1018, 206)): photo 6.2-6.9 over 2.5-8 mil from L3.7 vs drawn 4.3 (+2-2.6), sampled ~11 mil^2: a
  wider leg rather than a flare? (step-5 width question).
- **D5. In2 VCW020** (740.1, 156.7): photo flare longer (+1.0-1.6 over 1-8 mil, ~9 mil^2); In2 brightness noise.
- **D6. VE011 -> C18.1** (B.Cu, (1040, 160)): photo flare at VE011 longer (+1.8 / +2.2 / +1.3 at 2 / 3 / 4 mil), ~6
  mil^2.

## Points from the brief (summary of answers)

- **3a TH2:** W1 (EXTRA 114 mil^2; fillet meets the track at x ~507 on the N side; suggested bend (507.0, 381.305) ->
  (499.0, 373.3)).
- **3b short links:** W3 table (narrowest readings and classes); R3 links are not 7.5-8.6 all along.
- **3c** U1.1 / U1.2 / U1.5: photo +2.4-3.6 only within 0.5 mil of the land edge, <= +1.2 beyond 1.5 mil; 2-5 mil^2
  per junction, zonecheck no blob >= 4 mil^2 -> **ok, no teardrop needed**. VE033 / VE034 (F.Cu): MISSING 7.9 / 7.1
  mil^2 (fillet between ring and USB trace), EXTRA 4.0 / 4.2 (thin edges) -> ok. VCE016: ~15 mil^2 (zonecheck) / ~20
  over 8 mil (cuts) -> W4. In2 VE002: ~19 missing / 8 extra -> D2. In3 VCW004: no blob -> ok.
- **3d dogbones:** W2 (D1 / J1 narrow waists drawn right).
- **Necks (point 2), all ok:** U3's F.Cu fan-out: zonecheck EXTRA 0 in (296-350, 214-380), 14 U3 junctions within
  -0.1..-0.5; U2.H2 / H3 escapes: EXTRA 0 (H3's photo copper is wider than drawn, W5); J1.10: none; J1.9: EXTRA 7.2
  at (1174.3, 394.5) on its SW flank (toward the undrawn pour, which the rules will clear); F.Cu USB pair J2 -> J6:
  J2 box 3 blobs of 4-6 mil^2 at J2's land corners (land copper, not teardrop), J6 box 0, the 4.31 gap below J2 untouched
  (J2.2 / J2.3 teardrops end at y ~216, above the jogs); B.Cu USB0 pair: EXTRA 0.
- **Nothing broken:** trackcheck `--work rtd`: F.Cu 36 joined / 3 open / 3 not drawn / 2 loose, In2 11, In3 13, B.Cu 96
  joined / 8 open / 2 not drawn, **no EXTRA JOIN** (as expected). Whole-layer zonecheck, EXTRA blobs on teardrop-only
  copper: F.Cu 1 (9.5 mil^2 at (352.2, 310.8), 2 of it teardrop), B.Cu 10 (181 mil^2; TH2 114, the rest 6-9 each: J1.3
  (1011.4, 394.7), J1.4 (1012.0, 424.1), J1.7 / VE032 (1105.1, 389.6) / (1105.9, 379.3), J1.9, VCW005 (613.4, 64.0),
  C20.2 (975.4, 40.6), R28.1 (101.3, 145.5), (1198.7, 321.8)), In2 1 (5.1 at (418.9, 406.1)), In3 0.

## Checked and right (ok)

- **Vias, outer** (162 junctions; F.Cu and B.Cu, thin / mid / wide): median photo - drawn +0.2 / +0.2 / +0.1 / +0.1 at
  0.5 / 1 / 2 / 3 mil; 125 within ~1 mil; the rest are W2-W4, D-items or run into undrawn pour.
- **Vias, inner** (53: In2 27, In3 27 incl. wide g10 / g12 ends): median 0.0-0.2, 45 within ~1 (others: streaks, D5).
- **U2 balls** (72: 55 in the 5-mil class, 17 in the 9-mil class): ball escapes median +0.3; all F.Cu-side and B.Cu
  escapes fine except W2 / W4 / W5 / D1.
- **0402 lands** (106): median +0.1-0.3, 82 within ~1; wide-track ends (C4.1, C27.1, C6.2, C24.1, C14.2) +2 only within
  ~1 mil of the land; C20.2, C11.1, R22.2, Q1.2 and VCW005 show a drawn flare where the photo has almost none (5-10
  mil^2 each, under the thresholds); C10.1, TP9.1, U2.H10, U2.D8 photo flares slightly longer (+1.2-1.8 over 1-3 mil,
  3-6 mil^2) -- not findings.
- **Rect lands** (77: U1 6, U3 14, U5 7, U6 6, X1 3, J2 6, L3 8, R2 3, R3 7, U4 3, Q1 2, TPs 12): within ~0.5 except
  X1.3 (W4), R3.2 / R3.4 (W3), L3.7 (D4).
- **J1** (8): within ~0.4 at 0.3-3 mil (J1.3 / J1.4 / J1.9 / J1.10 photo +0.6-1.1 at 4-6 mil; one-flank EXTRA 7-9
  mil^2 at J1.3 / J1.4 / J1.7 / J1.9, under the threshold; optional J1 class max_width 0.3937 -> ~0.33 mm).
- **J6** (5), **L1 / L4** (5), **U4.4 / U4.5** (3), **J2.4**, **J1.1**, **J6.4**: within ~0.6.
- **U5's mid links** (U5.1-U5.4 to their vias), the VIN_LDO link C14.1-L27.1 (6.3-6.6 middle, ends fit) and the U1.3 /
  U1.4 ends of the 6.5 links: fit.
