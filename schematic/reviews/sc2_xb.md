# Board B schematic, sheet "Camera" + new template `die18` (drafter xb, 2026-12-04, phase 2)

Written: `B/decisions/schematic/sheets/camera.yaml` (page 5) and the new template
`schematic_common/templates/die18.yaml`. Nothing else in `B/decisions/` changed; `schematic.yaml` / `symbols.yaml`
need no change. `shutter` (xa's) is only placed. Scratch (git-ignored): `work/schematic/xb/` (private decision
copies, proofs, crops, `runB.sh` / `runS.sh`).

Pictures: `work/schematic/xb/B_dec-5.png` (page 5 built from B's decisions, all five sheets), crops
`c_rails.png`, `c_die.png`, `c_all_u2.png`, `c_notes.png`; proofs `work/schematic/xb/S206_half_xb-2.png`.

## 1. What the sheet holds (B, page 5)

| Block (frame title) | Zone | Parts | How it is drawn |
|---|---|---|---|
| Camera bus and sensor supply: U2 unit E (SPI), +2V8 -> die (U3) | A1-D5 | U2 unit E (board-own); U3, R2, C3, C4, C5, C15, C16, C17, TP1-TP4, R28, C28, Q1 (template `die18`, identity) | Top: +2V8 -> comb -> R2 -> three rails CAM_VCC16 / 14 / 2 (power symbol where made, 2.2uF, PWR_FLAG, TP, 1nF), nested drops into the die's VCC lands. Left: U2 unit E with the die beside its middle (die MCLK row = U2's empty row 11): CLK0 (K3) steps down to MCLK; ARESET_N (F5), nSS (J2, A10 joined at the unit), SCLK (A8, J1 joined), MOSI (K1), MISO (K2) climb in a 100 mil staircase to the die; every line ends on a die row that is a no-connect / empty row of U2. Second balls K4 (ARESET_N) and J4 (nSS) take local labels at the unit (fan-out, 5.1); BUCK_MODE (K7) and CP_RST (G1) leave by global labels (6.5; refs [2] / [4] show). Local labels CAM_* in one column 200 mil before the die's pins (as C). 13 no-connects on unit E. Right: land 17 bias (R28 from +2V8, C28, Q1 diode-connected, emitter up), CAM_VBIAS power symbol + PWR_FLAG; TP4 on land 3; no-connects on lands 4 / 5 / 6 / 18; GND comb. Notes: as-built die, the CAM_VBIAS formula, "U2 is the SPI master (SSP0): P3_0 = SCK, P1_2 = MOSI, P1_1 = MISO; nSS from GPIO P2_13" (datasheet Table 3) |
| Shutter drive: U2 unit F -> FLAG+ / FLAG- (U2) | A6-B8 | U2 unit F, R8, R9, C11, TH1, TH2 | template `shutter` at [11500, 2100], identity (B's pads = C's) |

## 2. Template `die18` (new, owned by xb)

Modelled on `die23`: die at the origin, die23's rail geometry (rails A / B / C at y -3600 / -2600 / -1600, R2 at
[-4600, -2500], caps 2.2uF x -2800 / 1nF x -1400, power symbols x -3700), no frame (each board's frame also holds its
own parts: B U2 unit E; 206: R3, X1). Refs = `T_` + B's ref; B is the identity. The die's bus pins (left) are left
open: each board wires and names its bus.

Differences from die23, and why:
- **PWR_FLAGs point up** (x -2300, between the 2.2uF and the TP; TPs at x -1900): nothing hangs under rail C left of
  the 2.2uF cap, so B's CLK0 line passes 300 mil under rail C. With die23's down-pointing flags B would have needed
  the rails 600 mil higher; tried first, but then the die block cannot fit an A4 sensor sheet clear of the title
  block (206 boards). Flag texts keep >= 100 mil from the upper rail's cap texts.
- the bias of land 17 (B only) on its own line with id `bias` (+ refs T_Q1 / T_R28 / T_C28), the notes with ids
  `note_die` / `note_bias` (at B's frame bottom), `nc_4` (land 4 open on B only), `comb` and `fanout` ids.

| Ids for `omit` | What |
|---|---|
| `comb` | the +2V8 comb on R2's supply side + its power symbol |
| `fanout` | R2's top / third output to rails A / C |
| `t_c3`, `t_c15`, `t_c4`, `t_c16`, `t_c5`, `t_c17` | each cap's stub + GND |
| `erc_flag` | the three rail PWR_FLAGs |
| `bias` | the land-17 bias wires, its +2V8 / GND / CAM_VBIAS symbols and its flag |
| `nc_4` | the no-connect on land 4 |
| `note_die`, `note_bias` | the two notes |

R2 is wired by coordinates (outputs at x -4400: y -2700 VCC16, -2600 VCC14, -2500 VCC2, -2400 unused; inputs x -4800).

### What each 206 board omits / adds (checked against each nets.yaml; also in the template header)

| Board | Placement |
|---|---|
| B | identity (refs T_x -> x) |
| S206_half | refs T_U3: U5, T_C3: C1, T_C15: C2, T_C4: C4, T_C16: C5, T_C5: C6, T_C17: C7; nets {"+2V8": "+2V8_CAM"}; turn [T_C3, T_C4, T_C16, T_C5, T_C17]; omit [T_R2, T_TP1, T_TP2, T_TP3, T_TP4, nc_4, T_Q1, T_R28, T_C28, bias, note_bias, note_die]. Own: R2 rot 270 + mirror x at template [-4600, -2600] (100 mil higher, same 8 points; pin 8 = FLASH_VCC on the unused point); FLASH_VCC power symbol (leaves R2.8 downwards, as S304_half) **plus a PWR_FLAG where R2.8 makes it** (ERC: FLASH_VCC has no power output); no-connects U5.3, U5.17; TP1 on land 4 (rot 270 at [800, 100]); notes "As built: ... bare die" + "Inferred: land 15 to GND"; R3 (`R_Pack04_Split`), the CAM_* labels (global: the flash shares them), X1 / C11 / R1 (CAM_VCC2 by its power symbol) |
| S206_full | refs T_C3: C1 ... T_C17: C7 (T_U3: U3); nets {"+2V8": "+2V8_CAM"}; turn as S206_half; omit [T_R2, comb, T_TP1, T_TP2, T_TP3, T_TP4, nc_4, T_Q1, T_R28, T_C28, bias, note_bias, note_die]. Own: R2 rot 270 + mirror x at template [-4600, -2700] (200 mil higher) + its own comb (x -5000, rows -2800 ... -2500, +2V8_CAM on top); no-connects U3.3, U3.17, R2.5; land 4 (U3_4, a probe via) a stub with local label U3_4; R3 + labels; the as-built note |

A4 fit (sensor boards): place die18 at x >= 6400 (the comb's "+2V8_CAM" text then clears a frame at x 1000) and
y <= 4950 (the block's frame bottom stays <= 6450, above the title block, while its right side passes x 6950).

### Proofs (private builds; the template's pins on the board's PCB nets)

| Proof | Build | sch.py | Netlist (pad sets) | Lint |
|---|---|---|---|---|
| **S206_half** (required) | `work/schematic/xb/S206_half_sch`, `--work xb_S206_half` | 0 errors (warnings: not placed only) | 17 nets same pads, **0 split, 0 joined** (U5, R2, R3, C1, C2, C4-C7, TP1, FLASH_VCC) | 0 |
| S206_full (extra) | `work/schematic/xb/S206_full_sch`, `--work xb_S206_full` | 0 errors (not placed only) | 12 same pads, **0 split, 0 joined** | 0 |

S206_half ERC in the proof: only other-sheet items (+2V8_CAM / GND made on Power, MCLK / ARESET_N driven by X1 / P3
not drawn) and FLASH_VCC "not driven" (the PWR_FLAG above, phase 3). Parity: names only.

## 3. Template changes and the C re-check

`die18` is new (C does not use it); `shutter` untouched (git: unchanged). C rebuilt from its decisions
(`--work xb_C`): 0 / 0, ERC 8 accepted / 0 left, netlist 68 / 68 same pads, 0 split / 0 joined, lint 0.

## 4. Checks on B

| Build | Tool | Lint | Netlist | ERC | Parity |
|---|---|---|---|---|---|
| private, Camera only (`--work xb_B`) | 0 errors; warnings only "not placed" / empty sheets | 0 | 19 nets of my parts same pads, 0 split, 0 joined | on my sheet only +2V8 / GND not driven (made / flagged on Power) + U2 units / labels of empty sheets: expected | names only |
| **B from its decisions, all five sheets** (`--work xb_Bdec`, after copying my sheet) | **0 errors, 0 warnings** | **0** | **53 / 53 same pads, 0 split, 0 joined** | 5 items, all accepted, **0 left** | 77 items, all name differences (13a sync) |

ERC accepted list: nothing from this sheet (CAM_VCC16 / 14 / 2 and CAM_VBIAS are flagged where made, in die18;
the Power sheet's frame must not flag them again: xp's B sheet already leaves them out).

KiCad's names for the PCB sync (13a): CAM_MCLK, CAM_ARESET_N, CAM_SCT_NSS, CAM_SCLK, CAM_MOSI, CAM_MISO ->
`/Camera/CAM_*`; P1_17 -> `Net-(U2F-P1_17)`, P2_5 -> `Net-(U2F-P2_5)` (as C); U3_3 -> `Net-(TP4-Pad1)` (as C's
U3_4 -> `Net-(TP5-Pad1)`); CAM_VCC16 / 14 / 2, CAM_VBIAS, +2V8, GND, FLAG+ / FLAG-, BUCK_MODE, CP_RST keep their
names.

## 5. Rules bent, and why

| Rule | What | Why |
|---|---|---|
| 4.5 (die23's flag place) | rail PWR_FLAGs on stubs pointing up, after the 2.2uF cap | keeps the space under rail C free for B's CLK0 line without raising the rails (A4 fit of the 206 boards) |
| 4.2 | the CAM_VCC rails run ~4 inches to the die | as die23 (accepted on C) |
| 5.1 | CAM_ARESET_N and CAM_SCT_NSS each have a second local label at U2 (K4, J4) | the second ball sits 15-17 rows from its line: a wire would cross the unit's other lines |
| 3.9-like | each die line starts 1500+ mil right of a U2 pin with a no-connect on the same row | the die rows were chosen on U2's empty / no-connect rows so no line is collinear with another net |
| 2.5 | Q1 `mirror: x` | style 2.6: emitter up to CAM_VBIAS (KiCad's MMBT3906 has the emitter at the bottom) |

Seen only zoomed in (not changed): the die symbol's pin number "18" touches its no-connect mark (100 mil pin,
two-digit number; the symbol's, as C's die23 "22" / "23").

## 6. Questions for the user

None. (B's extra balls tied to the SPI lines, P1_3 on SCLK, P1_4 / P1_5 on nSS, P1_6 on ARESET_N, are drawn as
built.)

## Fix round (rv7)

rv7-1 (major, 7.2): the note named P2_13 as the nSS driver, but the board ties nSS to three balls and nothing shows
which one firmware drives. Checked against `B/decisions/nets.yaml`: CAM_SCT_NSS = U2.A10 (P2_13) + J2 (P1_4) + J4
(P1_5); CAM_SCLK = A8 (P3_0) + J1 (P1_3); CAM_ARESET_N = F5 (P2_2) + K4 (P1_6); MOSI / MISO / MCLK one ball each.
Changed (only `B/decisions/schematic/sheets/camera.yaml`, from a fresh copy of B's five sheets):

| Where | Was | Now |
|---|---|---|
| note, [1000, 7600] | "U2 is the SPI master (SSP0): P3_0 = SCK, P1_2 = MOSI, P1_1 = MISO; nSS from GPIO P2_13" | "SPI master U2 (SSP0): P3_0 = SCK, P1_2 = MOSI, P1_1 = MISO; nSS by GPIO (P2_13, P1_4 or P1_5)" (93) |
| note, [1000, 7800] (new) | - | "As built: balls in parallel: SCLK = P3_0 + P1_3; nSS = P2_13 + P1_4 + P1_5; ARESET_N = P2_2 + P1_6" (98) |
| Camera frame | size [9800, 6800] | [9800, 7000] (the template notes `note_die` / `note_bias` stay at 7200 / 7400) |

Checks, whole board B from its decisions (`--work xb_Bdec`): tool 0 errors / 0 warnings; ERC 5 accepted, 0 left;
netlist 53 / 53 same pads, 0 split, 0 joined; lint 0; parity only names. Page 5 at 100 %:
`work/schematic/xb/B_rv7-5.png` (crop `c_rv7_notes.png`).
