# Board C teardrops: fixer ftd1 (2026-11-28)

Opus; ~291k tokens, 92 tool calls. The fixer's final report (saved by the orchestrator):

All four findings fixed in two files; DRC the same 63 violations + 4 unconnected item for item (vs `tdc/drc.json`),
trackcheck unchanged. U5's wide links still ~0.5-1 narrower than the photo. Widths at 0.5 / 1 / 2 / 3 / 4 (/ 6) from
the land edge; photo by the reviewer's `tdw.py` (measure.py's cut code); C23.1, U4.4, TP7.1 re-measured with
`measure.py cut` (within 0.05 of the batch). Every entry's note carries its before / after numbers.

**W1 (0402 / U5 lands with 9-mil tracks)**: `C/decisions/teardrops/lands.yaml` TDL001-TDL049.
- 32 0402 lands: length 10, width ratio 1.0 (the full 18.95 land), curved (the review's list + every other 0402 land
  with a 9-mil track). Mean of 29 junctions: photo 14.8 / 13.7 / 11.8 / 10.9 / 10.4 / 9.5; before 11.5 / 10.3 / 9.4 /
  9.1 / 9.1 / 9.1; after 14.7 / 13.4 / 11.8 / 10.9 / 10.3 / 9.6 (C15.2 rms 2.45 -> 0.22; length 7 still ~0.8 narrow).
- U5.1-U5.4: width ratio 1.6, length 10. U5.1 14.4 / 13.1 / 11.6 vs photo 15.0 / 13.9 / 13.0 (before 10.1 / 9.2 /
  9.2); U5.2 within 0.5; the land's top edge stops one side of the flare; U5.4's photo neck dirty (direct cut 11.55 at
  d 1, drawn 12.4).
- Lands with a thin and a wide track: C10.1, U5.8: the thin one decides (no class; the wide class drew their 3-mil
  tracks 1.5-2.3 too wide; their 9-mil ends meet an abutting via / a short stub into the pour). C2.2 (9-mil + the 7.4
  strip): length 5 (9-mil rms 2.34 -> 1.49, the strip 0.96 -> 0.62).

**D2 (round pads with 9-mil tracks)**: U2.J6 / G8 / E4 / F10 / F4 / E5: 15 x 7 (mean photo 10.7 / 10.5 / 10.0; before
9.4 / 9.3 / 9.1, after 10.7 / 10.4 / 9.9; G8's thin escape within 0.7, rms 0.77 -> 0.48). TP7.1 19 x 12 (rms 1.47 /
1.91 -> 0.42 / 0.90); J1.7 19 x 8 (1.01 -> 0.46). U2.C2 / C8 / D4 / D5 / J3 / K5 and TP8.1 left (fit, rms 0.1-0.5; C2's
photo shows no flare).

**W2 (U4.4 / U4.5)**: width ratio 2.0 (21.7 wide), length 9, curved. U4.4 17.0 / 15.3 / 13.2 / 11.8 / 10.9 vs photo
16.8 / 15.9 / 14.4 / 12.1 / 10.6; rms 3.78 / 3.41 -> 0.56 / 0.28. KiCad does draw past the land's short side (the
drafter's ratio-1.3 trial was held back by its max width 11). U4.4's diagonal TBF010/6 now gets a flare matching the
photo's broad joint (+1 piece; total 555 unchanged since ftd2's TH2 change removed one).

**W3 (U4's footprint class)**: `WSON6_2x2_EP_BE.yaml` `teardrops:` curved, width 0.8 (8.7 at the land), length 4.
U4.2: photo 6.1 / 5.3 / 4.1 / 3.3; before 9.0 / 8.2 / 6.5 / 4.7, after 5.9 / 5.0 / 3.8 / 3.3 (rms 1.86 -> 0.22; the
review's 0.6 drew 4.6 / 4.0 / 3.4, too narrow). U4.3 keeps the old straight class as its own entry (fit 0.55). U4.1
(the same kind of 9-mil land as W2): 1.7 x 6, rms 1.61 -> 0.31.

**Zonecheck** (blobs >= 4 mil^2 within 2.5 of these lands, `tdc` -> after): B.Cu MISSING 40 / 226 mil^2 -> 3 / 16.5,
EXTRA 5 / 24.5 -> 6 / 35.9; F.Cu MISSING 7 / 38 -> 0, EXTRA 9 / 48.8 -> 11 / 61.1 (new EXTRA 1-2 thick: TP7.1's lower
edge (10.4, the track off-centre), land corners at C2.1, C7.2, U5.4, C25.2 (the photo's corners rounded)). Whole layer
MISSING: B.Cu 75 -> 37 blobs, F.Cu 437 -> 399 mil^2.

**Checks** (`draw.py C --work ftd1 --drc`): no PROBLEM, readback 0, 555 teardrop pieces; DRC no new / gone item;
trackcheck F.Cu 48, In2 13, In3 14 joined (In3's 2 loose = Z304 / Z305), B.Cu 112 joined / 5 open, no EXTRA JOIN.

Crops `work\C\views\ftd1\` (`c23_tdc.png` / `c23_ftd1.png`, `u44_tdc_ov.png` / `u44_ov.png`, `u4_final.png`,
`u5_final.png`, `tp7_ov.png`, `zc_final_B.Cu.png`, `zc_final_F.Cu.png`); helpers in the orchestrator's scratchpad
`ftd1\`.
