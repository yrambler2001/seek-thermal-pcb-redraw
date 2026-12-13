# Step 3, type agent fp3a: P3, the passives, the 8-land arrays and filters (2026-12-02)

Brief: the orchestrator's `S_fp3_common.md` + `S_fp3a.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Scratch scripts and measurement JSON `work\sensors\fp3a\`; check PNGs there: check_S304_full_27,
check_S304_full, check_S304_half (+ _extra), check_S206_full, check_S206_half (+ _extra).

11 land types in `sensors_common/footprints/`; all load in `tools/decisions.py` on all five boards with no problems.
Every land type drawn over its B.Cu lands with a scratch script; one first placement was off (S304_half's bottom-right
cap) and was moved, so every drawn land now sits on its photo land.

## Decision for the user: P3 is a DF40C-24DP-0.4V(51) plug (header), on all five boards
That reverses the user's reference table, which puts the plug (DP) on the processor side and the receptacle (DS) on
the sensor side. On these boards the sensor side carries the plug, and A's / D's J3 is the matching receptacle,
DF40C(2.0)-24DS. The plug and that receptacle mate as one Hirose pair, so A / D's J3 is consistent; only the reference
table's sides are swapped.

### Identification
- Body: S304_full_27 with the plastic off measures 1.74 x ~6.2 mm. The catalog's 24-contact plug (p.14) is 6.32 mm
  long; the receptacles (p.8 / p.9) are 2.88-2.94 x 7.4 mm. "HRS" moulded on one end; the four A-family bodies look the
  same.
- 28 contacts: 2 x 14 at 0.4 mm. The catalog's plug note 3: "Use the 4 corner contact as a retention tab. It will not
  be energized." So 24 contacts + 4 corner tabs (the user's working reading confirmed); on the boards the tabs join GND
  copper.
- Land pattern: not Hirose's recommended plug pattern; 28 equal lands on one pitch, ~1.0 mm long; drawn as measured.
- Crops: `work\sensors\fp3a\v\p3_bodies.png` (the four A-family bodies), `p3_27w_B.Mask@NoPlastic.png`,
  `p3_27w_B.Mask@Parts.png` (S304_full_27), `work\sensors\fp3a\cat\p14_plug.png`, `p9_rec.png` (catalog pages).

### Pad numbering
Odd pins 1-23 on one row, even pins 2-24 on the other, pin 2 facing pin 1 (A's J3 convention), numbered as the
reference table's plug column. The table maps P3 to J3 as odd n <-> J3 pin 24-n, even n <-> J3 pin 26-n. The 4 tabs are
pad `MP`, repeated (decisions.py accepts it and gives them one net).
- In top view the right row is the odd row, pin 1 its top contact.
- Evidence: the left row's end contacts join their tabs to GND (the user's via number 1 on S304_half, S206_half,
  S304_full). The 4th right-row contact is GND on S304_full_27, S304_half and S304_full, matching the reference's pin 7.
- On S206_half the shutter vias sit at pins 18 / 20, which fits.
- The S206 boards' odd row is bare, which fits a sensor with no parallel data bus.
- Placement: every P3 `side: bottom, rot 270`.

### Row spacing
The step-1 spread (2.406 / 2.43 / 2.459 mm) is not real: the S206 step-1 readings used lands with traces on their
ends. Free ends only:

| Board | Row centres apart | Land length | Land width |
|---|---|---|---|
| S206_full | 94.37 mil | 37.30 | 7.3 |
| S206_half | 94.53 | 36.95 | 7.1 |
| S304_full | 94.25 | 37.85 | 7.0 |
| S304_half | 94.12 | 38.0 | 7.55 |
| S304_full_27 | 94.96 | 39.6 | 8.5 |

The four A-family boards share one pattern; S304_full_27 has its own. S304_half's rows read the lowest, ~0.2 mil under
the mean: weakly consistent with its +0.36 % x-field being a little high.

## Land types
| Name | Part | Lands | Boards | Verdict |
|---|---|---|---|---|
| `DF40C_24DP_P0.4` | P3 | 28 lands 7.25 x 37.55, 0.4 mm, rows 2.4 mm apart (round metric) | S206_full, S206_half, S304_full, S304_half | own |
| `DF40C_24DP_P0.4_S27` | P3 | 8.5 x 39.6, rows 94.96 apart | S304_full_27 | own |
| `SMD0402_19x19_P1.0mm` | 0402 C / R | 19 x 19 at 1.0 mm | the four A-family boards (not S206_full's left column) | A's values; 6 clean parts 18.95 x 18.7, pitch 39.28-40.35 |
| `SMD0402_P34.6` | 0402 caps | 18.35 x 19.8, pitch 34.6, gap 16.3 | S206_full's left column of 6 only | own |
| `SMD0402_P36` | 0402 caps | D's 19.8 x 22.4 at 35.58 | S304_full_27 C1, C2, C4-C7 | D's values; 12 lands, 19.83 x 21.8, pitch 35.18-36.05 |
| `SMD0402_P39` | 0402 R | D's 20.05 x 19.9 at 39.5 | S304_full_27 R1 | D's values; 19.65 x 19.9, pitch 39.68 (board C has a different type with this name) |
| `ARRAY0804_8P_D` | 0804 8-terminal arrays | D's ARRAY0804_8P | S304_full_27 R2, U1, U2, L3 | D's values; 32 lands within ~0.25 |
| `ARRAY0804_8P_A` | 10r array | A's ARRAY0804_8P (20 x 9, columns 1.1 mm) | S304_half | A's values; within ~0.45 |
| `ARRAY0804_8P_L23` | 8-pin bead / EMI filter arrays | 23.0 x 9.25, gap 22.65, 0.5 mm | S304_full's 3, S304_half's 3 | own; A's and D's are 1.5 mil short on the outer ends |
| `RARRAY4_0804_END_L17.9` | 10R arrays with wide end terminals | 17.9 long; end lands 13.8, middle 8.7 | S206_full, S206_half, S304_full | own |
| `RARRAY4_0804_END_L21.1` | 100r arrays, same pattern, longer lands | 21.1 long | S206_full, S206_half | own |

No 0603 or 0805 parts on any of the five boards. S304_full_27's L3 is an 8-land array, not an inductor.

## Instances (all `side: bottom`; rot 0 = axis along x, rot 90 = vertical)
- **S304_full_27** (P3 at 545.3, 403.05)
  - R1 (549.8, 216.2) `SMD0402_P39`, 51R
  - `SMD0402_P36`: C1 (466.6, 258.8) 2u2; C2 (463.7, 219.7) 1n; C4 (375.3, 195.7); C5 (311.6, 172.7); C6 (243.4,
    172.7); C7 (243.3, 208.8). C4-C7 read roughly 2u2 / 1n / 2u2 / 1n; the drafter should confirm.
  - `ARRAY0804_8P_D`: R2 (297.6, 111.6) r0, marked "100" = 10R x 4; U1 (395.1, 336.5) r90; U2 (395.1, 431.4) r90; L3
    (291.3, 498.2) r0.
- **S304_full** (P3 at 643.2, 316.1)
  - 51R (393.5, 167.9) r0
  - Left column x 131.1, y 298.3 / 333.2 / 369.2 / 404.7 / 441.1 / 475.2, r0
  - Top-right: (606.0, 36.2) r0, (648.5, 94.7) r90, (684.3, 95.0) r90 (photo: 2u2, 22k, 2u2)
  - All `SMD0402_19x19_P1.0mm`; 10 parts, which matches the values photo.
  - L1 (470.7, 227.5), L2 (391.5, 306.3), L4 (470.4, 384.4) r0 `ARRAY0804_8P_L23`; 10R (54.5, 395.0) r0 `END_L17.9`.
- **S304_half** (P3 at 637.8, 315.6)
  - `SMD0402_19x19_P1.0mm`: (363.2, 57.2), (362.3, 201.2), (43.3, 327.6) r90, (125.6, 333.3), (126.25, 405.0), (126.1,
    475.9), (322.3, 427.9), (177.0, 548.5) r90, (430.0, 459.2), (438.8, 597.5), (600.8, 34.9), (642.0, 94.1) r90,
    (679.1, 95.7) r90. That is 13 parts against 12 labels on the values photo.
  - Filter arrays (457.1, 244.9), (329.8, 315.6), (457.0, 383.4) r0 `ARRAY0804_8P_L23`; L designators from the silk.
  - 10r (59.1, 414.3) r0 `ARRAY0804_8P_A`.
- **S206_full** (P3 at 638.3, 318.4)
  - Left column `SMD0402_P34.6` x 133.5, y 306.4 / 340.7 / 377.6 / 412.1 / 449.5 / 483.0
  - `SMD0402_19x19_P1.0mm`: 22k (301.3, 381.7) r90; (601.3, 39.0) r0; (645.0, 97.6) r90. 9 parts, which matches the
    values photo.
  - 100r (385.0, 280.1) `END_L21.1`; 10r (51.2, 398.15) `END_L17.9`.
- **S206_half** (P3 at 639.8, 319.2)
  - `SMD0402_19x19_P1.0mm`: left column x 126.2, y 302.9 / 336.4 / 373.1 / 408.2 / 445.4 / 479.3; (441.0, 421.0),
    (441.2, 458.4), (439.4, 600.5) r0; (140.5, 551.8), (176.3, 551.9) r90; (602.1, 40.0) r0; (644.0, 97.8), (680.8,
    98.6) r90. 14 parts, which matches the values photo.
  - R3 100r (493.15, 293.45) `END_L21.1`; R2 10r (47.6, 416.9) `END_L17.9`.

## Doubtful places and notes for others
- Top-right clusters on the four A-family boards (x 600-690, y 35-100): the lands sit in pours; centres from the one
  free land plus the type's pitch.
- Left-column caps: pad 2 in a GND pour with relief slots. On S206_full pad 2's real outer end is unknown (the copper
  reaches 163-165).
- `ARRAY0804_8P_L23` length +-0.8 mil: most outer ends run into traces.
- `END_L17.9` on S206_full rests on only 2 clean readings.
- For fp3b / the orchestrator:
  - S206_full has two single bar lands, 38 x 18, at (576, 179) and (576, 458) at P3's ends, with something fitted:
    not two-terminal parts; probably shield contacts or test lands.
  - S304_full_27's U1 / U2 are 0804 chip arrays with no exposed pad, typed here; bodies unmarked, no datasheet to
    request.
  - On S304_half the user's "100n" label sits beside the 4-land box at (365, 120) that fp3b typed as an oscillator
    (`XO_4P_2.5x2.0_S`): worth a second look.
- Missing datasheets: none needed.

## The orchestrator's routing (2026-12-02)
- P3 DP on the sensor side vs the user's reference table (DS on the sensor side): a question for the user at stop S1b,
  with the crops above. Placement goes ahead with P3 = `DF40C_24DP_P0.4*` as identified.
- S206_full's two bar lands at P3's ends = fp3b's `FPC12_P0.5_TABS` tabs (pins 13 / 14, 37.85 x 19.4 at y 179 / 458):
  one footprint; the placement drafter checks what is fitted on them.
- S304_half's "100n" label vs fp3b's oscillator box: the placement drafter decides with crops.
