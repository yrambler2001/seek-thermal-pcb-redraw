# Phase 3, agent tq: the five pair projects, their role maps and checks

Date 2026-12-04. Brief: `SCH3_pairs.md` (scratchpad). Written: the pair parts of `tools/sch.py` and
`tools/schcheck.py`, the five role maps `schematic_common/pairs/<pair>.yaml` (S304_half+A rewritten from tc's test
map). Built from the current decisions (after commits 5252ca9 and 8d84b7d): `work/pairs/<S>_<M>/`. Nothing in `out/`,
no board decision, template or other tool function touched. Scratch: `work/schematic/tq/`.

## Result

| Pair | Complete | Pages | Own boards: differences | Complete board: nets same / differences (known, unexplained) | ERC: items, on the boards' lists, new in the pair (accepted), left |
|---|---|---|---|---|---|
| S206_full + A | B | 10 | 0 | 81 same / 15 (15, **0**) | 10, 9, 1, **0** |
| S206_half + A | B | 11 | 0 | 78 same / 18 (18, **0**) | 11, 10, 1, **0** |
| S304_full + A | C | 10 | 0 | 88 same / 10 (10, **0**) | 15, 9, 6, **0** |
| S304_half + A | C | 11 | 0 | 89 same / 7 (7, **0**) | 10, 10, 0, **0** |
| S304_full_27 + D | C | 9 | 1 (known: the open contact P3.12 / J3.14) | 84 same / 13 (13, **0**) | 11, 11, 0, **0** |

"Own boards" = the pair netlist against the two boards' `nets.yaml` + the 24 mated pins (what the copper of the mated
pair does): no net merged by a shared name (the sensor's `+2V8_CAM` stays apart from A's / D's `+2V8`; VIN_A /
D's +2V8 joined through J3.4 <-> P3.22 as the copper is). `--from-decisions` (the boards' nets + the mating table, no
KiCad) gives the same counts on all five.

## 1. Tool changes

**`tools/sch.py`** (only pair code: `cmd_pair`, `write_pair`, new pair helpers; 2 docstring / help lines):

| Change | Why |
|---|---|
| `pair_folder()`: one rule for both tools: stem = pair name with `+` -> `_`; `work/pairs/<stem>/<stem>.kicad_sch`; `--work NAME` -> `work/pairs/NAME/`; `--publish` -> `out/pairs/<stem>/` | the path mismatch ("+" vs "_"); `--work` was in the docstring but ignored |
| stale `*.kicad_sch` of an earlier build removed from the pair folder | the old trial folder held tw's test sheets `A_j3`, `A_ldo` |
| map keys checked (`PAIR_MAP_KEYS`); new keys `contacts`, `title`, `split`, `notes`, `erc`; `extra` / `absent` as refs or `{refs, note}` groups | the decisions for 3 and 5 |
| **contacts**: a mated pin pair whose two sides carry different nets is either joined on the pair root (`join: true`: a global label pair, one per side, on one wire) or listed as open (`join: false`); the writer refuses a join of a non-global name and verifies every join / open in the final netlist; a mated pair not joined and not in `contacts` is a PROBLEM (exit 1) | task 3: the pair netlist says what the copper does |
| `pair_root()`: the A3 overview (below) | task 5 |
| `pair_drop_flags()`: the sensor board's PWR_FLAGs on nets the pair joins with the main board are left out of the pair (with their 200 mil stub + power symbol, and the 'ERC power flags' frame when it is left empty); a note on the root says so | rv10-8 (orchestrator): two flags on one net, or a flag on D's LDO output, is a KiCad ERC error; flags are ERC devices; the board's own build is not touched (in-memory, pair only) |
| intersheet references count the root's contact labels (page 1) | A's MOSI / SCLK / SCT_NSS / MISO labels now show `[1]` on S304_full + A, pointing at the contact |
| title block: "Pair <S> + <M>: split variant of board <C>", the boards' latest date, 3 short comments (prefixes, "Redrawn from photos, 2026 (tools/sch.py --pair)", the originals' names / revs) | task 5 |

**`tools/schcheck.py`** (`check_pair`, `load_pair_map`, new `pair_folder`, `pair_groups`, `pair_erc`,
`report_pair`; the `--pair` branch of `main()` now calls `report_pair`; docstring lines). Note: the orchestrator's
commit bc4c2e9 already carried part of this code (it committed the file while I worked); the rest is uncommitted.

| Change | Why |
|---|---|
| finds the project by the writer's rule (`pair_folder`), report in `<pair folder>/check/` | the path mismatch |
| a no-net pad of a symbol without pins (holes drawn as `MountingHole`) is a note, not "missing"; such parts count as present for extra | the `S304_half:H2.1` difference |
| a pair net that ties one part's own no-net pads (D's P1 shield S1-S4, a stacked pin) is a note, as the board check does | D's known in_part case |
| open contacts (`join: false`) explain the split they cause and the "mate not joined" item | S304_full_27's P3.12 / J3.14 |
| a join is reported per complete-board group joined into the group with the most pads ("joins C's (no net U2.K1) into GND"); a `known` entry explains it when it covers both sides (net named or a pad listed); a split with `pads` is explained only when the split-off pads are listed (an entry without pads: by net name) | one wide "GND + K1 + F8 ..." item could not be explained by two reasons; a net name alone explained every split of GND |
| stale map entries reported (extra / absent refs not found, known entries that match nothing) | map hygiene |
| **pair ERC**: KiCad's items minus each board's own `erc_accepted.yaml` (on that board's sheets, the item's `Symbol S_U3` read as `Symbol U3`; items KiCad lists under "/" tried against both lists) minus the map's `erc` list (`where` = text, list of texts all present, or [x, y]) | task 4 |
| summary: own boards / complete board each as known + unexplained; ERC as board lists / pair list / left | the report |

**Board builds byte-identical** (pre-edit copy of `tools/sch.py` run as `work/schematic/tq/run_old.py` vs the final
tool, same current decisions, `--work tq_old_<B>` / `--work tq_<B>`): **C** 5 sheet files + `family.kicad_sym` +
`C.kicad_pro` identical; **S304_half** identical. (S304_half's own `int` build is older than the reviewers' fixes, so
the pre-edit tool on today's decisions is the reference; C also equals my build made before the first edit.)

## 2. The role maps (`schematic_common/pairs/<pair>.yaml`)

Every pair part is a role, passed through (connector, series parts), or extra; every complete-board part is a role or
absent; checker: 0 parts undeclared on all five.

| Pair | Roles (sensor / main) | Through | Extra (groups) | Absent on the complete board (groups) | Known |
|---|---|---|---|---|---|
| S206_full + A | 10 / 43 | P3, R3 100r; A: J3, R2, R4, L2, L5 (A's 304 bus filters, to P3's open odd row) | own LDO (U2, C3, C9, R5); J1 FPC (DNP); holes | Q1 / R28 / C28 (land-17 bias), TPs, U6 block, J6, contact lands, holes / FIDs | 6 |
| S206_half + A | 11 / 43 | as S206_full | own LDO; X1 clock (X1, C11, R1 DNP); flash block (U3, U4, R6, R7, C9, C10, C13); holes | as S206_full minus TP4 (= S206_half's TP1) | 8 |
| S304_full + A | 10 / 46 | P3, L1-L3 (sensor filters), R1 51R; A: J3, R2; C: R5 | own LDO; TP1-TP18; holes | TP1-TP5, TP8, TP9, C7, U6 block, holes / FIDs | 4 |
| S304_half + A | 8 / 46 | P3, L1-L3; A: J3, R2; C: R5 | own LDO (+ C2 1n); X1 clock; flash block; holes | C15-C17 (one 2u2 per rail), TPs, C7, U6 block, holes / FIDs | 6 |
| S304_full_27 + D | 10 / 49 | P3, U1, U2, L3 (filters), R1 51R; D: J3, R2; C: R5 | holes; D's U7 + R5 (USB-C switch, CC); D's C13 4.7 uF | TPs, C7, holes / FIDs | 8 |

Review of tc's test map (S304_half + A), changed: A's L2 / L5 take C's L2 / L5 roles (same refs, same template
`cam_mcu`), the sensor's L2 / L3 pass through (was the reverse); **R1 (DNP) no longer passed through**: a part that
is not fitted is no copper path, and passing it hid a real difference (the die is clocked by X1, not by A's CLK0:
now a known split); TP1 -> C's TP5 (both on die land 4: matches); the F8 / F9 entry names GND (a pad-only entry
could not cover the join side); C15-C17 declared absent; extra / absent grouped with reasons. Main-board pin maps
(swap / array maps) checked net by net against B / C; D's USB-C P1 -> C's J2 by a 4-pin map, D's MFI343 U6 -> C's
MFI337 U6 by a 4-pin map (pins left out of a map have no counterpart: checker rule, documented in the map header).

The known differences (each with its reason, all from the nets, the 4c sense checks and the drafters' notes):

| Pair(s) | Difference vs the complete board | Reason |
|---|---|---|
| all four A pairs | +2V8 split: R2's common side on the sensor's +2V8_CAM | the sensor's own LDO U2 feeds the die rails (inventory 4) |
| S206_half, S304_half | CAM_MCLK split: die | U2 CLK0 | the die runs from the board's X1; R1 (MCLK from A) not fitted |
| S206_half | B's TP4 land 3 vs TP1 on land 4 | sc206 odd 5 |
| both 206 | die reset on A's J5 + K4 (B: F5 + K4); select on A10 + J2 (B adds J4) | sc206 (c): A puts F5 / J4 on its 304 bus |
| both 206 | the buck's MODE from A's H6 (B: from K7, H6 on GND) | A / B MCU difference (found by the pair check; as built on both) |
| both 206 | A ties U2 C9 / F6 / F8 / G5 to GND; joins J4 + J7 + K7 (FRAME) and H8 + J9 + K10 (RW) | A's unused-ball ties and its 304 camera bus (open P3 odd row here) |
| the three 304 / C pairs | A / D join U2 A10 + J2, A8 + J1, B10 + H1; A ties F8 (C: F9) | the main board's SSP0 / strap wiring; C leaves them open (inventory 3) |
| S304_full | A's K1, A8 + J1, A10 + J2, K2 (via R2) on GND | S304_full grounds P3.4 / 6 / 10 / 14 (S2 7a), shown as contacts |
| S304_full_27 + D | D: F6 / F8 on VDD, H7 on GND; auth chip MFI343 + pull-ups + bypass on +2V8 (C: VDD); USB through the switch U7; no ID line (ESD array's ID pin on GND, F1 open) | D's own MCU ties and D's own USB / auth blocks (style 8: "D's own blocks") |

No difference without a reason. Found by the pair check and not written before (as built, reasons from the nets):
B drives the buck's MODE from U2 K7 while A uses H6; D ties F6 / F8 to VDD and H7 to GND where C has F6 on GND.

## 3. The mated pins whose two sides carry different nets

Decision: **the pair netlist says what the copper does**. On the pair root, frame "Contacts between different
nets", each such contact (`contacts`, `join: true`) is a short wire between two global labels, the sensor's net name
left and the main board's right, with "S_P3.n <-> A_J3.m" and a one-line reason; KiCad merges the two nets (the
merged net keeps `GND`: of two global labels the alphabetically first wins, and GND precedes every partner here).
The mating table on the same page marks each pin pair `name` / `contact` / `open`.

| Pair | Contact | Shown as |
|---|---|---|
| S206_full + A, S206_half + A | P3.7 (open, one-pad net P3_7) <-> J3.17 GND | joined: P3_7 -- GND |
| S304_full + A | P3.4 / 6 / 10 / 14 (GND) <-> J3.22 MOSI / J3.20 SCLK / J3.16 SCT_NSS / J3.12 MISO | joined: GND -- MOSI, SCLK, SCT_NSS, MISO (A's SSP0 lines held low while mated) |
| S304_full_27 + D | P3.12 (FPA_EN, open) <-> J3.14 (no net, no-connect on D) | **open**, listed: no global name on D's side to join (a label on D's pin would change D's sheet); both pins touch nothing else, so the join would change no circuit |

New ERC items these joins bring, accepted in the maps' `erc` with the reason: `multiple_net_names` (GND + P3_7 on the
206 pairs; GND + MOSI on S304_full) and, on S304_full + A, 5 x `pin_to_pin` (A's U2 K1, A8, J1, A10, J2 now on GND
meet A's GND PWR_FLAG: the copper does hold them low).

**PWR_FLAGs (rv10-8)**: solved in the writer, not accepted: `pair_drop_flags` leaves out the sensor board's flags on
nets joined with the main board (VIN_A + GND on the four A pairs; +2V8 + GND on S304_full_27, whose +2V8 flag met D's
LDO output). The main board drives or flags those nets; the root says "S304_full's PWR_FLAGs on GND / VIN_A (ERC
only) are left out here". The sensor's other flags (die rails, FLASH_VCC) stay. Result: no flag item in any pair ERC.

## 4. ERC new in the pairs (against the boards' own lists)

| Pair | New items | Accepted (map `erc`) |
|---|---|---|
| S206_full / S206_half + A | 1 `multiple_net_names` (P3_7 / GND contact) | yes |
| S304_full + A | 1 `multiple_net_names` (GND / MOSI), 5 `pin_to_pin` (A's SSP0 balls on GND) | yes |
| S304_half + A, S304_full_27 + D | none | - |

Board entries that match nothing in a pair are expected (e.g. the 206 boards' `isolated_pin_label` PCLK ... DATA7:
those labels now meet A's nets); they are listed in `pair_check.json`, not as problems.

## 5. The pair root page (A3) and pictures

Frames: **Boards** (the two sheet symbols, 2000 x 1000 at x = 1000 / 3500, y 1700; role, refs, pages under each);
**Pair <S> + <M>: a split variant of board <C>** (what plugs into what, the split line, sheets unchanged / refs
prefixed, how nets join, contacts, dropped flags, the map's notes); **Board-to-board connector** (the mating rule and
the 24 mated pin pairs, P3 odd row left / even right: P3 pin, sensor net, J3 pin, main net, joined by);
**Contacts between different nets**; **Differences from board <C>** (the known notes, extra / absent groups; two
columns when long). Refs: `S_` (sensor), `A_` / `D_`; the boards' own sheets keep their own title blocks.

Pictures (150 dpi, every page): `work/schematic/tq/<stem>-<n>.png`, stem `S206_full_A`, `S206_half_A`,
`S304_full_A`, `S304_half_A`, `S304_full_27_D` (root = `-01`, S304_full_27_D `-1`); PDFs beside them. Crops:
`work/schematic/tq/S304_full_A_j3_crop.png` (A's J3 labels with `[1]`), `work/schematic/tq/S206_full_A_diff_crop.png`.
Drawing lint over each whole pair project (`schcheck.py A --dir <pair> --no-erc --no-parity --no-net`): 0 on the
three 304 pairs; **6 `text_overlap` on each 206 pair**: S206_full / S206_half Sensor sheet, the split array R3's
references "S_R3B / C / D" (2 characters longer with the pair prefix) run over its pin numbers 7 / 2, 6 / 3, 5 / 4
(crop `work/schematic/tq/S206_full_A_R3_crop.png`, 2x). The board builds are clean (0 lint): a 50-100 mil higher
Reference (`field_at`) for R3's units on the two 206 Sensor sheets would clear it in the pairs too (board decision:
for the orchestrator / drafter ys1).

## 6. For the orchestrator

- **DRAFTING.md** (yours): "Commands" line -> `tools/sch.py --pair S304_half+A  pair project in work/pairs/S304_half_A/
  (--work NAME: work/pairs/NAME/)`; the "Pair projects" paragraph could add: "mated pins whose sides carry different
  nets are listed in the role map's `contacts`: joined on the pair root by a global label pair (the copper joins them)
  or open; the sensor board's PWR_FLAGs on nets joined with the main board are left out of the pair; the role map
  format: `schematic_common/pairs/S304_half+A.yaml` header".
- Rebuild command for all five (builds, checks, renders): `sh work/schematic/tq/run_all.sh` (logs
  `work/schematic/tq/log_*`); `--publish` writes `out/pairs/<stem>/`.

## 7. Questions for the user

1. On S304_full + A the pair page draws P3.4 / 6 / 10 / 14 (GND) joined to A's MOSI / SCLK / SCT_NSS / MISO, so the
   pair netlist puts those A balls on GND (as the copper does). Keep it so, or show such contacts only as a list?
2. S304_full_27 + D's P3.12 (FPA_EN) meets D's J3.14, which has no net: listed as "open, not joined" (both pins touch
   nothing else). Fine?
