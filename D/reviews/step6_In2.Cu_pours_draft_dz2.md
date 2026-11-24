# Board D step 6c, In2.Cu pours: drafter dz2's report (2026-11-24; saved by the orchestrator)

## Checks (build `dz2`)

- `draw.py D --work dz2 --drc --no-photos`: no PROBLEM, no "zone has no fill", readback 0 differences.
- trackcheck In2.Cu: 22 groups joined, 0 open, 0 extra joins; 1 loose = ZI202 (the floating island, expected).
- zonecheck: MISSING 7808 -> 977 mil^2, EXTRA 3576 -> 633; no blob left over 19 mil^2 except one 41 mil^2 sliver at the
  bottom-left notch corner (doubtful list). ~90 MISSING blobs are the plated via barrels ~6 mil +x of each drawn via centre
  (outside zonecheck's d 10 exclusion); the rest small edge spots (ragged left edge, left step) and one 2.1 neck by VU029
  the rules cannot keep. Picture `work/D/views/dz2/zc_In2.Cu.png`.
- DRC: nothing involving the zones / tracks except one expected `isolated_copper` (the floating island), one
  `track_dangling` (TGI2006, a dead end on the photo too), and 13 new In2 clearance pairs from the round 18.2 pads of nine
  GND vias (pads that exist now because the pour joins those vias; the six trimmed ones below). The other 43 In2 pairs
  are the step-5 tracks / pads, unchanged.

## Files

- `D/decisions/zones/in2.yaml`, 19 entries:
  - ZI201 the GND pour (priority 0, min_width 2.5): g01, g18-g22 and the VU038 / VL005 islands incl. the x+y ~1052 strip;
    GND vias solid; VU045 no pad on In2 (as on the photo).
  - ZI202 the floating island beside the VDD vias VU011 / VU020 / VU031 / VU040: no net, `island: never`, min_width 2.5 (its
    "1.7 neck" is only the rounded top tip).
  - 11 signal pad zones `PZ2_<via>` (d 18.2, priority 2, min_width 1), each fill checked on a crop sheet (`pz_sheet.png`).
  - 6 GND pad zones (priority 1; see below).
- `D/decisions/rules/in2.yaml`, 20 rules: RI201 zone to zone 7.45 (changes no other gap on In2); RI202-RI218 one clearance
  per pad zone, re-measured at 5 offsets across each flat, 4.4-5.0 (the step-5 review's values in the notes); RI219 hole
  clearance 8.2 for PZ2_VU061 toward VU052's bare hole; RI220 the VU038 / VU035 pair 4.7.
- `D/decisions/tracks/In2.Cu/gnd6.yaml`, 6 thin GND tracks, each a strip the rules cut below 2.5, on its measured centre:
  TGI2001-TGI2003 the three R4 necks (without them R4 was dropped; TGI2002 / TGI2003 run 14.5 / 16 deg off 45 as on the
  photo); TGI2004 the x ~468.6 sliver; TGI2005 the y 416 strip with its 45-degree bend (TGI2004 / TGI2005 restore the
  VL005-island pieces and the wedge); TGI2006 the dead-end finger at x+y 1020. T2018 untouched; no joins file needed.

## Pour outline (per board-edge segment, raw + 0.2; survey in brackets)

| segment | mine | survey |
|---|---|---|
| top | 10.06 | 9.87 |
| right | 10.15 | 9.97 |
| chamfer | 13.82 | 13.45 |
| tip | 10.32 | 10.18 |
| body flats R / L | 7.95 / 11.90 | 7.79 / 11.84 |
| notch sides R / L | 13.86 / 11.42 | 13.63 / 11.18 |
| steps R / L | 11.30 / 12.51 | 11.13 / 12.27 |

- Left side: the ragged edge traced in pieces 13.05, 11.62, 13.84, 10.21, 11.2, 10.21. Right tongue 10.65 above, a
  flat-bottomed dent at x 471.22, 11.15 below. Left tongue: the copper steps outward below y ~911 (x 170.3, 169.1, 164.84)
  and does not follow the board's dent.
- Corners: the copper's own fitted fillets: top-right r 66.84; bottom R / L r 63.5 / 58.79; notch inner r 34.46 / 35.5,
  notch outer ~r 1; shoulders r 15.0 / 17.58; tip corners r 16.64 / 9.0; chamfer blends r 5.7 / 3.2.

## Holes in ZI201

- The VU045 channel (bare laminate between U0_RXD and SPIFI_MOSI on the photo; without the hole the rules left a strip
  joining VU045); the floating island's outline; seven small pockets where pour finger tips stop 2-6 mil short of a
  trace on the photo (the J3_6 via column, VU023, VU052 (two), VU068, the VU041 / VU042 waist, VU072's anti-pad merging
  into the J3_7 channel): why the original stops them there is not clear.

## Survey items

- VU035's S side, VU038's island near g02, VU061 and the VU001 strip are trimmed GND via pads, not pour.
- GND pad zones for VU001, VU027, VU038, VU061, VL009, VL043 (GND, one priority above the pour, merged with it). They take
  effect only once each via gets an In2 `dia_layers` (vias files, not the drafter's): proposed 2 x the smallest trimmed
  edge: VU001 14.6, VU027 15.6, VU038 15.0, VU061 15.5, VL009 15.2, VL043 15.5. Until then the round pads overshoot the
  photo by ~0.8-1.8. VU015 is only 0.75 smaller on one side (as VL058): left round.

## Doubtful (for a reviewer, in this order)

1. The 7 finger-tip pockets. 2. The GND pad zones and the proposed dia_layers. 3. The left tongue's outward step and the
flat-bottomed right dent (registration extrapolated below y 760). 4. The ragged left edge pieces. 5. The bottom-left notch
corner (scratched, 41 mil^2 EXTRA; edge points fit r 35.5). 6. PZ2_VU035: E side reads 4.1 vs the one rule value 4.7;
PZ2_VU059: NW 4.1 / N 4.85 vs rule 4.4. 7. The VU029 neck (597.5, 173.7), 13 mil^2 missing. 8. TGI2006 as a dead end.
