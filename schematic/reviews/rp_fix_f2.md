# RP fix F2: the bead arrays' field blocks on the 304 Sensor sheets (agent rp4, 2026-12-07)

Finding F2 (`rp_review.md`): on the Sensor sheets of S304_full, S304_half and S304_full_27 each array's four-line block
(Reference, Value, MPN, "Replacement MPN: ...") stood halfway between its own array and the next one (about 125 mil
clear each way), so the L1 block could be read as the label of L2. Only private builds were used. Nothing in out/,
out/pairs/, out/review_sch_* or the shared work/<B> PCB builds was written (checked with `find -newer`).

## The change

Each block now sits close under its own array, with a clear gap before the next array. The blocks stay centred under
the bodies, so they match the column of labels and R1's centred block. Putting them beside the bodies does not fit:
the 1410 mil replacement line has no room between the DATA / CAM_* label columns.

- **The blocks move closer to their own arrays.** Each Reference is 100 mil under its body's lower edge (it was 150).
  The Value, MPN and Replacement MPN lines follow 100 mil apart.
- **The arrays move one grid step apart.** L2's rows move down 100 mil (now 2700-3000) and L3's rows 200 mil (now
  3800-4100), so the arrays stand 1100 mil apart instead of 1000. L1 and R1 stay where they were.
- **The frame grows.** The "Camera bus filters" frame grows by 300 mil to 2800 x 4100 (bottom at y 4800). It stays
  inside the A4 border and well clear of the title block. The die block is unchanged.

Measured on the 150 dpi renders (ink rows in the filter column, mil):

| array | its body ends | its block | clear to its own body | next item starts | clear to the next array |
|---|---|---|---|---|---|
| L1 | 1947 | 2020-2387 | 73 | 2620 (L2's pin numbers / labels) | 233 |
| L2 | 3047 | 3113-3487 | 66 | 3720 (L3) | 233 |
| L3 | 4147 | 4213-4587 | 66 | 4793 (frame line) | 206 |

Before the fix the gaps were about 125 mil to the own body and about 120 mil to the next one (the review's 19 / 18 px).
The new 66-73 mil gap matches R1's block, which sits just as close above R1. All three boards measure the same.

## Files

- `schematic_common/templates/filt304.yaml`: `frame_a` size 2800 x 3800 -> 2800 x 4100.
  - T_L1 field_at: Reference / Value -2750 / -2650 (were -2700 / -2600).
  - T_L2 at y -2000 (was -2100), fields -1650 / -1550.
  - T_L3 at y -900 (was -1100), fields -550 / -450.
  - The L2 and L3 wires, the DATA0-7 global labels and the CAM_DATA0-7 local labels move with their arrays (rows
    -2100 ... -1800 and -1000 ... -700).
  - Comments updated: a placement note above the arrays, the header's row and frame ranges, and the S304_full_27 and
    S304_half board lines.
- `S304_half/decisions/schematic/sheets/sensor.yaml`: its own filters frame (frame_a's place) is now 2800 x 4100.
- `S304_full_27/decisions/schematic/sheets/sensor.yaml`: its own L1 field_at moves to 2050 / 2150. Its own L2 moves to
  [2300, 2900] (on T_L2's new pin points) with field_at 3150 / 3250. The header's placement paragraph is rewritten.
- S304_full uses the template as it is, so its sensor.yaml is unchanged.

## Checks (private builds)

| Check | S304_full | S304_half | S304_full_27 |
|---|---|---|---|
| `sch.py <B> --work rp4` | 0 errors, 0 warnings | 0 / 0 | 0 / 0 |
| sheet files vs out/<B> | only `_sensor` differs | only `_sensor` | only `_sensor` |
| `schcheck.py <B> --work rp4`: ERC | 1 item, 1 accepted, 0 left | 2, 2, 0 left | 5, 5, 0 left |
| Parity | 4 known, 0 left | 3 known, 0 left | 5 known, 0 left |
| Netlist vs nets.yaml (same pad sets) | 36 / 36 | 42 / 42 | 38 / 38 |
| Net names that differ | 0 | 0 | 0 |
| Drawing lint (problems / style notes; texts) | 0 / 0 (348) | 0 / 0 (387) | 0 / 0 (276) |
| kicadxml netlist rp4 vs the unchanged baseline rp4_0 (nets by name + nodes, components + fields) | 40 nets, 40 comps: identical | 45 / 28: identical | 43 / 18: identical |

Baseline: before the edit, `--work rp4_0` builds of all eight boards were byte-identical to out/<B>.

**Pair projects**: `sch.py --pair P --work rp4_<S>`, then `schcheck.py --pair P --dir work/pairs/rp4_<S>/<S>.kicad_sch`,
then the lint call as in `rp_shared.sh`.

| Pair | vs its two boards | vs complete C | ERC | Drawing lint |
|---|---|---|---|---|
| S304_full+A | 0 differences, 0 unexplained | 88 nets match; 10 known, 0 unexplained | 15: 9 on the boards' lists + 6 in the map; 0 left | 0 / 0 (1229 texts) |
| S304_half+A | 0, 0 unexplained | 89 match; 7 known, 0 unexplained | 10: 10 on the boards' lists; 0 left | 0 / 0 (1255) |
| S304_full_27+D | 1 known, 0 unexplained | 84 match; 13 known, 0 unexplained | 11: 11 on the boards' lists; 0 left | 0 / 0 (1244) |

In each pair, only the sensor sheet differs from out/pairs/<S>/. The other sheets and the .kicad_pro are
byte-identical.

**Unaffected boards**: A, C, D, S206_full and S206_half do not use filt304 (grep). After the edit their `--work rp4`
builds are byte-identical to out/<B> (A 5, C 5, D 5, S206_full 4, S206_half 5 sheet files). The S206 pairs do not
include a 304 sheet.

## Outputs

- Sensor sheet PDFs: `work/S304_full/rp4/S304_full_rp4_sensor.pdf`, `work/S304_half/rp4/S304_half_rp4_sensor.pdf`,
  `work/S304_full_27/rp4/S304_full_27_rp4_sensor.pdf`. Full-page PNGs at 150 dpi sit beside them (`*_rp4_sensor.png`).
- Crops of the arrays (the "Camera bus filters" frame, 150 dpi): `work/S304_full/rp4/S304_full_rp4_arrays.png`,
  `work/S304_half/rp4/S304_half_rp4_arrays.png`, `work/S304_full_27/rp4/S304_full_27_rp4_arrays.png`.
- Builds: `work/<B>/schematic/rp4/` (schcheck logs `work/<B>/schematic/rp4_schcheck.log`) and
  `work/pairs/rp4_S304_full_A`, `rp4_S304_half_A`, `rp4_S304_full_27_D` (logs in `work/pairs/rp4_<S>_logs/`).

## Left for the orchestrator

Publishing: `sch.py <B>` for the three boards, their schcheck, the review pages and PDFs, and the three pairs with
`--publish`. The PCBs and fab sets do not change.
