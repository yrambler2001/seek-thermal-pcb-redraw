# sc3_ys2: the Sensor sheet of S304_full, S304_full_27 and S304_half; templates `die23` (owned) and new `filt304` (phase 3, 2026-12-04)

Drafter ys2. Sheets written: `S304_full/decisions/schematic/sheets/sensor.yaml`,
`S304_full_27/decisions/schematic/sheets/sensor.yaml`, `S304_half/decisions/schematic/sheets/sensor.yaml`.
Templates: new `schematic_common/templates/filt304.yaml`; `schematic_common/templates/die23.yaml` got two ids and a
rewritten header (board C's build is byte-identical). `mclk_osc` (ys1's) placed on S304_half, not edited. Scratch
(git-ignored): `work/schematic/ys2/` (private sch-dirs `<B>_sch`, integrated snapshots `int_<B>_sch`, crops).

## 1. The layout on A4, and why there are two blocks

C draws the camera bus as wires into the die, in one block. That does not fit on A4:

- The die block from `die23` (R2 comb at the left, the die's Value text at the right) is 6.7 inch wide. That is wider
  than the page left of the title block (x 700-6950), so the block must end above the title block (y <= 6450).
- Its height (CAM_VCC21's name to the die's GND) leaves no room below the die. But the three filter arrays, each
  with its order code, need about 3 inches of height.

So each board's Sensor page has two blocks side by side, joined by **local-label pairs CAM_*** (style 1.4 / 5.1). C
uses the same names at its die.

| Block (frame) | Place | Contents |
|---|---|---|
| "Camera bus filters: P3 -> CAM_* (...)" | [700, 700] 2800 x 3800 | Template `filt304`. P3's signals come in as global labels in one column (MCLK, ARESET_N, FRAME, RW, PCLK, DATA0-7; nets.yaml names). The series parts stand in one column: R1 on MCLK (texts above), L1 on the control lines, L2 on DATA0-3, L3 on DATA4-7 (Reference / Value / order code centred under each array). The die side of each line ends in a local label CAM_* |
| "Image sensor die and supply: ..." | [3800, 700] 6750 x 5700 (bottom 133 mil above the title block) | Template `die23` at [9200, 4800] (`filt304` at the same point). Each die left pin takes a 200 mil stub with its CAM_* local label (as C's labels before the die). R2 with its +2V8(_CAM) comb and fan-out, three rails with their caps, PWR_FLAGs and names, the GND comb, notes along the bottom |

A4 deltas of `die23` (all three boards): omit `vcc_sym` and `gnd`. The rail names then go on 100 mil stubs and the
GND comb sits 100 mil under the die's pins. This saves 200 mil of height and keeps the same look. Every R2 is the
board's own part (its line order differs from C's), with its texts above it.

## 2. Per board

| Board | Template placements (refs / turn / omit) | Own items |
|---|---|---|
| S304_full | die23: U3, C1, C2, C4-C7; turn [T_C4, T_C16, T_C5, T_C17]; omit [T_R2, r2, T_TP1-5, note_die, vcc_sym, gnd]. filt304: identity (R1, L1, L2, L3) | R2 rot 270 + mirror x at [4600, 2100]. Lines 3-6 / 2-7 / 1-8 go to rails A / B / C on the template's fan-out points (R2.7 = rail B's start). Pin 5 is a no-connect. Own comb at x 4200 with the +2V8_CAM symbol. U3_4 (land 4, one pad, a via): 200 mil stub with a local label. Notes: the as-built die note; "As built: land 4 (U3_4) goes only to a via, no part on it" |
| S304_full_27 | die23: U3, C1, C2, C4-C7 (no turn); omit [T_R2, T_TP1-5, note_die, vcc_sym, gnd]; the template's comb / fan-out stay. filt304: R1, L3; omit [T_L1, T_L2, frame_a] | U1 (control lines) and U2 (DATA0-3), printed so, run the other way: rot 270 (+ mirror x for U1), on the template's pin points. Own filters frame titled "(U1, U2, L3, R1)". R2 rot 270 + mirror x at [4600, 2200]; no-connects R2.8 and U3.4. +2V8 from P3.22 (D's J3.4). Notes: the die note; "Inferred: lands 18 / 20 to GND under the die (not visible)" |
| S304_half | die23: U5, C1, C4, C5, TP1 (= T_TP5, land 4); turn [T_C4, T_C5]; omit [T_R2, T_C15-17 + stubs, T_TP1-4, note_die, vcc_sym, gnd]. filt304: L1, L2, L3; omit [T_R1, mclk, lbl_areset, frame_a]. mclk_osc: X1, C11, R1 at [6200, 4400]; omit [note_freq, note_r1, out_end] (the notes' texts go along the frame's bottom) | R2 as on S304_full_27. R2.8 drops to FLASH_VCC: power symbol pointing down, and its PWR_FLAG on a stub to the left (made and flagged here). C2 1nF on +2V8_CAM at the foot of R2's input comb (fix round: [4200, 3150]). CAM_ARESET_N reaches R7 / U4 on the Flash sheet, so it has a global label at both ends: at L1's output, up into the free R1 row of the filters' frame; at the die, on a stub out to x 8000, left of the local-label column (at 100 mil pitch a global flag touches the local text below it). X1's OUT is wired from its corner up to the die's MCLK stub (CAM_MCLK there; fix round rv9-1). Own filters frame titled "(L1-L3)". Notes: the die note; "Inferred: lands 1 / 18 / 20 to GND (die pad) and X1.4 / C11 to CAM_VCC2 (unit: a hand-made wire)"; "To be supplied: X1 frequency"; "As built: R1 not fitted: X1 clocks the die; the main board's MCLK is not used" |

## 3. Templates

| Template | Change | Board C re-check |
|---|---|---|
| `die23` (owned) | New ids `vcc_sym` (the three rail names and their stubs) and `gnd` (the GND comb and its symbol), so the A4 boards can omit them. The header now describes the A4 deltas and each board's final placement, which replaces dc2's proof notes | `sch.py C --work ys2_C` gives all 5 sheet files byte-identical to the build before the edit. schcheck: ERC 8 / 8 accepted, 0 left; parity 0 left; netlist 68 / 68 same pads, 0 split, 0 joined; names 0 differ; lint 0 |
| `filt304` (new) | The filters block, frame included (`frame_a`), and the die-side stubs and labels. Its origin is the die's origin, so it is placed at the same `at` as die23. Array lines are wired by coordinates, so a board with arrays turned the other way places its own on the same points (S304_full_27's U1 / U2). Ids: `mclk`, `lbl_areset`, `frame_a`. Its header lists each board's placement | Not used on A-D |
| `mclk_osc` (ys1's, placed only) | Placed with identity refs on S304_half. Not edited | - |

## 4. Check results

"Private" means my sheet alone (`--work ys2_<B>`). "Integrated" means the official connector / power / flash / root
sheets plus mine (`--work ys2_int_<B>`; a read-only snapshot).

| Board | Tool (my sheet) | Lint | Netlist on my parts | Integrated netlist | ERC, integrated |
|---|---|---|---|---|---|
| S304_full | 0 errors; warnings only "not placed" (other sheets) | 0 | 32 nets same pads, 0 split, 0 joined | 36 / 36 same, 0 split, 0 joined, lint 0 | 1: isolated_pin_label U3_4 (accepted line below) |
| S304_full_27 | 0 errors | 0 | 31 same, 0 / 0 | 38 / 38, 0 / 0, lint 0 | 5, all on the Connector sheet (ya's one-pad nets MOSI / SCLK / SCT_NSS / FPA_EN / MISO); none from Sensor |
| S304_half | 0 errors | 0 | 33 same, 0 / 0 (X1, C11, R1, C2 included) | 42 / 42, 0 / 0, lint 0 | 2: pin_to_pin U3 pins 3 / 7 with my FLASH_VCC PWR_FLAG (accepted lines below) |

- **Parity** on my parts: only the 13a name differences, no wrong footprint, value or field.
- **ERC in the private builds**: the P3 global labels are isolated, and +2V8(_CAM) / GND are not driven. All of
  these disappear in the integrated snapshots.
- **Names for the PCB sync (13a)**:
  - S304_full: CAM_MCLK, CAM_ARESET_N, CAM_FRAME, CAM_RW, CAM_PCLK, CAM_DATA0-7 and U3_4 become `/Sensor/<name>`.
  - S304_full_27: the 13 CAM_* nets become `/Sensor/<name>`.
  - S304_half: 12 CAM_* nets become `/Sensor/<name>` (CAM_ARESET_N is global and keeps its name), and U5_4 becomes
    `Net-(TP1-Pad1)` (as C's land-4 TP5).

Lines for `erc_accepted.yaml`:

```yaml
# S304_full
- {type: isolated_pin_label, where: "Label 'U3_4'", note: "die land 4 goes only to a via (one-pad net U3_4), as built"}
# S304_half
- {type: pin_to_pin, where: "Symbol U3 Pin 3 [", note: "flash WP#/SIO2 tied to FLASH_VCC as built; the rail carries the PWR_FLAG where R2 makes it"}
- {type: pin_to_pin, where: "Symbol U3 Pin 7 [", note: "flash HOLD#/SIO3 tied to FLASH_VCC as built; the rail carries the PWR_FLAG where R2 makes it"}
```

## 5. Rules bent, and why

| Rule | What | Why |
|---|---|---|
| 3.1 (wires inside a block) | The camera bus reaches the die by CAM_* local-label pairs between two blocks | On A4 the die block cannot also hold the filter arrays (section 1). Label pairs between blocks follow 1.4 / 5.1 |
| 4.2 / die23 (200 mil name stubs), 3.8 (comb 200-500 mil) | Rail names on 100 mil stubs; the die's GND comb 100 mil under its pins | 200 mil of height, so the die block ends 133 mil above the title block |
| 2.2 (supply symbols up) | S304_half's FLASH_VCC symbol points down at the end of R2.8's drop | There is no room for a stub up between R2, rail C's fan-out and C2. ys1 drew it the same way on S206_half |

## 6. Questions for the user

| # | Where | Question |
|---|---|---|
| 1 | S304_half, Sensor C3 (X1) | X1's frequency: the part is unmarked. It is drawn `?MHz` with "To be supplied: X1 frequency" (the same question as S206_half's X1, ys1) |

Pictures (150 dpi, `work/schematic/ys2/`):

- Integrated snapshots: `S304_full_ys2_int-4.png`, `S304_full_27_ys2_int-3.png`, `S304_half_ys2_int-4.png`.
- My sheet alone: `S304_full_ys2-4.png`, `S304_full_27_ys2-3.png`, `S304_half_ys2-4.png`.
- The PDFs are beside them.

## Fix round (reviews rv9 / rv10, 2026-12-04)

| Item | What was done |
|---|---|
| rv9-1 (major) | S304_half: X1's clock now reaches the die by a wire. `mclk_osc` is placed with `omit: [..., out_end]` (ys1's new id); the wire `[[6900, 4400], [6900, 4100], [8600, 4100]]` runs from X1's OUT corner up and right to the die's CAM_MCLK stub and label, 200 mil above CAM_ARESET_N's flag and its `[5]`. The local label at [7200, 5400] is gone and R1's line now ends on X1's OUT drop. Section 5's "3.1 inside the die block" row is dropped |
| rv9-2 (major) | S304_half: the note at [4000, 5800] now reads "Inferred: lands 1 / 18 / 20 to GND (die pad) and X1.4 / C11 to CAM_VCC2 (unit: a hand-made wire)" (96 characters, rv9's text) |
| rv9-6 | S304_half: C2 is at [4200, 3150] and the comb runs down to [4200, 3000], so C2's GND name sits 300 mil above X1's CAM_VCC2 name. At this place C2's default texts put its order code 25 mil from rail C's fan-out corner [5200, 3200], so the texts sit one line lower (`field_at` Reference [4350, 3150], Value [4350, 3250], code [4350, 3350]): 125 mil clear of the corner, 100 mil from the GND symbol |
| rv9-7 | S304_half die frame: "Image sensor die, supply and clock: +2V8_CAM -> R2 / X1 -> die (U5)" |
| rv10-5 | S304_full: "As built: land 4 (U3_4) goes only to a via, no part on it" (one form with S206_full) |
| Templates | Header comments only: `die23` (S304_half's comb end, `out_end`, the wired clock) and `filt304` (S304_half line). C rebuilt from its real decisions (`--work ys2_C_fix`): all 5 sheet files byte-identical, ERC 8 / 8 accepted (0 left), parity 0 left, netlist 68 / 68 (0 split, 0 joined), lint 0 |

Whole-board checks from the real decisions (`tools/sch.py <B> --work ys2_<B>_fix`, no `--sch-dir`), after copying the
three sheets:

| Board | sch.py | Netlist | Lint | ERC |
|---|---|---|---|---|
| S304_full | 0 errors, 0 warnings | 36 / 36 same pads, 0 split, 0 joined (unchanged) | 0 | 1 item, accepted; 0 left |
| S304_full_27 | 0 / 0 (sheet unchanged in this round) | 38 / 38, 0 / 0 | 0 | 5 accepted; 0 left |
| S304_half | 0 / 0 | 42 / 42, 0 / 0 (unchanged; CAM_MCLK stays `/Sensor/CAM_MCLK`) | 0 | 2 accepted; 0 left |

Pictures: `work/schematic/ys2/S304_half_ys2_fix-4.png`, `S304_full_ys2_fix-4.png` (crops `half_fix_crop.png`,
`half_fix_c2.png`).
