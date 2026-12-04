# Sensor boards S206_half and S206_full, sheet "Sensor" + templates `die18` (owned) and new `mclk_osc` (drafter ys1, 2026-12-04, phase 3)

Written: `S206_half/decisions/schematic/sheets/sensor.yaml`, `S206_full/decisions/schematic/sheets/sensor.yaml`, the
new template `schematic_common/templates/mclk_osc.yaml`, and the header comments of `die18.yaml` (the 206 boards'
final placements; no drawn item changed). `schematic.yaml` / `symbols.yaml` need no change. Scratch (git-ignored):
`work/schematic/ys1/` (private sch-dirs `S206_half_sch`, `S206_full_sch`, the S304_half proof `S304_half_sch`,
integration previews `int_<B>_sch`, `run.sh`).

Pictures (150 dpi, page 4): `work/schematic/ys1/S206_half_ys1-4.png`, `work/schematic/ys1/S206_full_ys1-4.png`
(private builds); with the other drafters' current sheets (intersheet references shown):
`work/schematic/ys1/S206_half_int-4.png`, `work/schematic/ys1/S206_full_int-4.png`; crops `c_osc.png`, `c_bus.png`,
`c_funnel.png`; the mclk_osc proof on S304_half `work/schematic/ys1/S304_half_ys1proof-4.png`.

## 1. What each sheet holds

Both pages: one block (frame), A4, the same bus geometry, read left -> right: P3's lines come in as global labels in
one column at x 2000 (in the die's pin order), R3 (`R_Pack04_Split`, one unit per line, P3 side left), then a funnel
into the die's left pins (100 mil pitch); the die18 supply above (R2 -> three rails -> the VCC lands).

| Board | Frame (title) | Parts | How it is drawn |
|---|---|---|---|
| S206_half | [1000, 700] 9500 x 5750, "Image sensor: +2V8_CAM -> die (U5), clock X1, SPI from P3 via R3" | U5, R2, C1, C2, C4-C7 (die18), X1, C11, R1 (mclk_osc), R3, TP1 | die18 at [9200, 4900]; mclk_osc at [3400, 3100] (left, above the bus): its clock line MCLK -> R1 (DNP) -> CAM_MCLK is the bus's top line (y 4100), X1's OUT drops into it, a local label CAM_MCLK at x 4600; ARESET_N 4300; SCT_NSS / SCLK / MOSI / MISO at 4600 / 4900 / 5200 / 5500 through R3 (units in two columns x 2500 / 3500, so texts of lines 300 mil apart never meet; MPN once, under R3A); the die-side nets CAM_SCT_NSS / CAM_SCLK / CAM_MOSI / CAM_MISO each take a **global** label on a 100 mil drop at x 4600 right after R3 (the flash on the Flash sheet shares them); funnel bends at x 7700-8300. R2.8 -> FLASH_VCC (power symbol down) with its PWR_FLAG on a stub (made here). TP1 on land 4; no-connects U5.3 / U5.17 (+ the template's 5 / 6 / 18). Notes along the bottom in two columns: as-built die; "Inferred: land 15 to GND and X1 / C11 on CAM_VCC2 (joins under the potting, not visible)"; "As built: R1 not fitted: X1 clocks the die; the main board's MCLK is not used"; "To be supplied: X1 frequency" |
| S206_full | [1000, 700] 7000 x 5750, "Image sensor: +2V8_CAM -> die (U3), SPI from P3 via R3" | U3, R2, C1, C2, C4-C7 (die18), R3 | die18 at [6800, 4900] (no oscillator: the block 2400 mil shorter, free space right); the same columns and line levels as S206_half; MCLK straight from its label to land 12; die-side CAM_* nets **local** labels on their lines at x 4600 (this sheet only, as B's die lines); own R2 + comb (+2V8_CAM on top), R2.5 no-connect; land 4 (U3_4, one pad: vias only) a 200 mil stub with a local label U3_4; no-connects U3.3 / U3.17. Notes: as-built die; "As built: land 4 (U3_4) ends in vias, no part on it (a probe point)" |

die18 placements (refs / nets / turn / omit as xb's proofs, written into the template header):

| Board | refs | turn | omit | own |
|---|---|---|---|---|
| S206_half | T_U3 U5, T_C3 C1, T_C15 C2, T_C4 C4, T_C16 C5, T_C5 C6, T_C17 C7; nets +2V8 -> +2V8_CAM | T_C3, T_C4, T_C16, T_C5, T_C17 | T_R2, T_TP1-4, nc_4, T_Q1, T_R28, T_C28, bias, note_bias, note_die | R2 rot 270 + mirror x at [4600, 2300] (texts right-justified left of the comb), FLASH_VCC + flag, TP1, nc, bus, notes |
| S206_full | as S206_half with T_U3 U3 | as S206_half | as S206_half + `comb` | R2 at [2200, 2200] + own comb (x 1800), nc R2.5, U3_4 stub, bus, notes |

## 2. Templates

**`mclk_osc` (new)**: X1 (`Oscillator:ECS-2520MV-xxx-xx`), C11, R1; origin = X1. CAM_VCC2 power symbol at the
left end of a short rail -> C11 (100nF, GND under it) -> the OE tie (OE = VDD: always on) -> VDD; X1 GND on a stub.
The clock line 1000 mil below X1: global label MCLK (input) -> R1 (DNP, texts above the line so the board's next
line may run 200 mil under it) -> T where X1's OUT drops in -> output end [1000, 1000], which the board wires on to
the die's MCLK pin. No frame (the board's sensor frame holds it, as die18 / die23). Notes `note_freq`,
`note_r1` (omit when the bus runs under the clock line and write them along the frame's bottom, as S206_half).
Refs identical on both boards (X1 / C11 / R1, same pads on the same nets: no turn).

| Proof | Build | Result |
|---|---|---|
| S206_half (pilot) | `--work ys1_S206_half` | 0 errors; its pins on CAM_VCC2 / GND / CAM_MCLK / MCLK, 0 split / 0 joined |
| S304_half (for ys2) | `work/schematic/ys1/S304_half_sch`, `--work ys1_S304_half` (die23 as dc2's proof, moved to [9200, 4800]; mclk_osc at [3400, 3100], its output wired straight to U5.17 MCLK_P) | 0 errors, netlist 21 nets same pads, 0 split, 0 joined, lint 0. Tip: die23 at y = template y + 1700 puts MCLK_P on the clock line (a straight wire) |

**`die18`**: only the header comments changed (the S206_half / S206_full lines: placements [9200, 4900] /
[6800, 4900], R2 texts, the bus; the A4 rule "die at y 4900"). Re-check of B from its real decisions (`--work
ys1_B`): tool 0 errors / 0 warnings, ERC 5 accepted / 0 left, parity 0 left, netlist 53 / 53 same pads, 0 split /
0 joined, names 0 differ, lint 0; `B_camera.kicad_sch` byte-identical to `out/B/` (nothing moved).

## 3. Checks

| Board | Build | Tool | Lint | Netlist | Parity |
|---|---|---|---|---|---|
| S206_half | private, Sensor only (`ys1_S206_half`) | 0 errors (warnings: other sheets' parts not placed / empty sheets) | 0 | 18 nets of my parts same pads, 0 split, 0 joined | names only: CAM_MCLK -> /Sensor/CAM_MCLK, U5_4 -> Net-(TP1-Pad1) |
| S206_half | from the decisions with the other drafters' current sheets (`ys1_dec_S206_half`) | 0 / 0 | 0 | **35 / 35 same pads, 0 split, 0 joined** | names only (+ /Flash/FLASH_CS_N, yf's) |
| S206_full | private (`ys1_S206_full`) | 0 errors | 0 | 16 nets same pads, 0 split, 0 joined | names only: CAM_SCT_NSS / CAM_SCLK / CAM_MOSI / CAM_MISO / U3_4 -> /Sensor/... |
| S206_full | from the decisions (`ys1_dec_S206_full`) | 0 / 0 | 0 | **32 / 32 same pads, 0 split, 0 joined** | names only |

ERC. In the private builds only items that the other sheets close (P3-side labels "connected to only one pin",
ARESET_N / MCLK inputs "not driven", +2V8_CAM / GND "not driven"): all gone in the builds with the other sheets
(tested: P3's passive pins count as drivers). Left from my sheets, for `erc_accepted.yaml`:

| Board | Item | Accepted-list line |
|---|---|---|
| S206_full | isolated_pin_label, local label U3_4 | `{type: isolated_pin_label, where: "Label 'U3_4'", note: "die land 4 (U3_4) ends in vias, no part: a one-pad net named by its local label, as built"}` |
| S206_half | pin_to_pin x 2 on the Flash sheet: U3 pins 3 / 7 (WP#/SIO2, HOLD#/SIO3, bidirectional in the stock symbol) with the FLASH_VCC PWR_FLAG (my flag on the Sensor sheet, a power output) | `{type: pin_to_pin, where: "~{WP}/SIO2", note: "U3 WP# tied to FLASH_VCC as built; FLASH_VCC is flagged where R2.8 makes it"}`, `{type: pin_to_pin, where: "~{HOLD}/SIO3", note: "U3 HOLD# tied to FLASH_VCC as built; FLASH_VCC is flagged where R2.8 makes it"}` (yf may list the same two: one entry each is enough) |

The other ERC items in those builds are the Connector sheet's (P3's unused odd row: ya's lines). Observed, not
mine: S206_half's H2 has no symbol yet in the current Overview (yp's root).

Names for the PCB sync (13a): S206_half CAM_MCLK -> `/Sensor/CAM_MCLK`, U5_4 -> `Net-(TP1-Pad1)` (as C's U3_4 /
B's U3_3); S206_full CAM_SCT_NSS / CAM_SCLK / CAM_MOSI / CAM_MISO / U3_4 -> `/Sensor/<name>`. Every P3 net and the
S206_half die-side SPI nets keep their names (global labels), the rails and FLASH_VCC too (power symbols).

## 4. Rules bent, and why

| Rule | What | Why |
|---|---|---|
| 2.4 / 2.7 | R3's units in two staggered columns (lines 300 mil apart) | 400 mil per line does not fit A4 under die18's rails (the die sits at y 4900: its rail symbols need the top, the notes the bottom); staggered, every text keeps >= 165 mil from the next line |
| 5.2 | the S206_half die-side globals hang on 100 mil drops (T + drop) | the lines run on to the die, so a global label cannot end the wire; one label per net on the sheet (5.1) |
| 7.2 | S206_half's four notes in two columns along the frame's bottom | the bus fills the height above them |
| 1.3 | S206_half's frame spans the page; its top-left is empty inside the frame | die18's R2 / comb sit 5000 mil left of the die, so the oscillator needs the die at x 9200 |
| 3.5 | (none) | no crossings; at most 2 bends per wire |

Seen at 1x, not changed: X1 is KiCad's stock `ECS-2520MV-xxx-xx` (symbols.yaml): its pin names inside the small body
nearly touch ("Tri-State" beside the vertical "VDD" / "GND"); the symbol's own look.

## 5. Questions for the user

| Board / place | Question |
|---|---|
| S206_half, Sensor B2 (X1; also S304_half's X1) | X1's frequency: the part is unmarked, drawn `?MHz` with the note "To be supplied: X1 frequency" (a measurement of CAM_MCLK on a working board would give it) |

## Fix round (reviews rv8 / rv9 / rv10)

| Item | Where | Was | Now |
|---|---|---|---|
| rv9-1 | `mclk_osc` | the output-end stub `[[700, 1000], [1000, 1000]]` had no id | `{pts: [[700, 1000], [1000, 1000]], id: out_end}`; the header says a board that takes the clock from X1's OUT corner [700, 0] (S304_half) omits it. S206_half rebuilt: `S206_half_sensor.kicad_sch` identical to the build before the edit |
| rv8-1 (major) | S206_half [5300, 5850] (above the right note column); S206_full [1200, 5850] | land 17 (VBIAS) open with no word | "As built: land 17 (VBIAS; biased by Q1 on board B) has no trace on this board: open" |
| rv10-4 | both 206 boards, R2 | Reference / Value / code right-justified left of the +2V8_CAM comb | centred above R2, as on the 304 boards: S206_half R2 [4600, 2300] -> Reference [4600, 1800], Value [4600, 1900] (code 2000); S206_full R2 [2200, 2200] -> [2200, 1700] / [2200, 1800] (code 1900); clear of the +2V8_CAM text and the rail-A riser |
| rv10-5 | S206_full [1200, 6250] | "As built: land 4 (U3_4) ends in vias, no part on it (a probe point)" | "As built: land 4 (U3_4) goes only to vias, no part on it" |

`die18` not changed in this round (no B re-check needed). Copied to `<B>/decisions/schematic/sheets/sensor.yaml`;
whole boards from the real decisions (`--work ys1_<B>_fix`):

| Board | Tool | ERC | Netlist | Lint | Parity |
|---|---|---|---|---|---|
| S206_half | 0 / 0 | 14 items, 14 accepted, 0 left | 35 / 35 same pads, 0 split, 0 joined | 0 | names only (13a) |
| S206_full | 0 / 0 | 13 items, 13 accepted, 0 left | 32 / 32 same pads, 0 split, 0 joined | 0 | names only (13a) |

Crops of the changed places: `work/schematic/ys1/fx_half_r2.png`, `fx_full_r2.png`, `fx_half_notes.png`,
`fx_full_notes.png`. Still seen, not mine: S206_half's H2 has no symbol in the Overview (netlist: 1 pad without a pin).

Fix round 2 (tq, `sc3_tq.md`): in the 206 pair projects "S_R3B" etc. ran over R3's pin numbers. R3A-R3D's Reference
now stands 150 mil above its line (`field_at` [x, y - 150], centred; 60 mil higher than before, 125 mil under the line
above) on both 206 Sensor sheets. Whole boards from the decisions (`--work ys1_<B>_fix2`): S206_half 35 / 35, ERC 14
accepted / 0 left, parity 0 left, lint 0; S206_full 32 / 32, ERC 13 accepted / 0 left, parity 0 left, lint 0. Pairs
(`sch.py --pair S206_full+A` / `S206_half+A --work ys1_pair_<B>`, 0 errors, 23 + 1 mated pairs joined): lint on the
pair roots `work/pairs/ys1_pair_<B>/<B>_A.kicad_sch` 0 problems (`--dir` on the folder alone checks A's own file).
