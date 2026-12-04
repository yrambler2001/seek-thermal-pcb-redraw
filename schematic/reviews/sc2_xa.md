# Boards A and D, sheet "Camera" (drafter xa, 2026-12-04, phase 2)

Written: `A/decisions/schematic/sheets/camera.yaml`, `D/decisions/schematic/sheets/camera.yaml` (page 5 of each).
Templates I own: `schematic_common/templates/cam_mcu.yaml` and `shutter.yaml`, **header comments only** (the A / D
deltas as they are now drawn); nothing they draw changed, so C, and B's use of `shutter`, are not affected.
`schematic.yaml` / `symbols.yaml` of A and D need no change. Scratch (git-ignored): `work/schematic/xa/`.

## 1. Layout decision (the pilot's open point, style 5.2)

J3's pin order is the DF40C's, pin 1 at the top (6.6): odd row DATA7 ... DATA0, GND, FRAME, RW, PCLK; even row GND,
VIN_A / +2V8, FLAG+, FLAG-, ARESET_N, MISO, FPA_EN, SCT_NSS, MCLK, SCLK, MOSI, GND. U2 unit E gives the same lines
in another order (DATA0 on top, the control lines above the data, the SSP lines below), so a wire from every line
to its J3 pin would cross nearly every other line. A designer joins them by name (5.1: "a fan-out where wires would
cross"):

- Every line of U2 unit E ends in a **global label, all in ONE column** at cam_mcu's far column (x 4700): MCLK,
  ARESET_N, FRAME, RW, PCLK, DATA0-7, SCT_NSS, SCLK, MOSI, MISO, FPA_EN (A). The pilot's second column (the SSP
  labels at x 3400) is gone: the SSP group now steps down together, bottom line first, under L5's three texts
  (MISO at x 3300, MOSI 3400, SCLK 3500, SCT_NSS 3600) to rows 27-30 of the far column; FPA_EN drops under R2's texts
  to row 31.
- **J3 faces the arrays** (its odd row points left at them), in the same frame, right of the label column. Every
  signal pin has a **global label with its family name** on a 200 mil stub, one column per side (x 6400 left,
  x 7300 right). Supply pins take power symbols (4.4): J3.4 VIN_A (A) / +2V8 (D) pointing up; J3.24 GND on its stub;
  J3.2 GND on a short hook up and right (J3.4's supply arrow points up right under pin 2, so a GND symbol there would
  sit on J3.4's wire); J3.17 GND runs left past the left label column (FRAME / RW / PCLK labels lie under it).
  D's J3.14 (no net) has a no-connect flag.
- Shutter frame below the camera bus frame (sources left, J3 right; 2.1); FLAG+ / FLAG- join J3.6 / J3.8 by the
  template's global labels.

## 2. Per board

| Board | Frame (title) | Parts | Template placement | Board-own items |
|---|---|---|---|---|
| A | "Camera bus: U2 unit E -> sensor board connector (J3)", [800, 1000] 7500 x 4400 | U2 unit E, R4, L2, L5, R2, J3 | `cam_mcu` at [1500, 3100], refs U2 / L2 / R4, omit `[T_R5, T_L5, nc_ssp, nc_e8]`, turn `[T_R4]` | L5 rot 270 at [4300, 3500] (texts below); R2 rot 90 at [2900, 4300] (texts below); PCLK wire (no R5); SSP lines + FPA_EN; J3 at [6800, 3200] with 21 global labels + VIN_A, 3 x GND; 18 global labels at the far column; notes "Off board: the sensor board (image sensor, its LDO fed by VIN_A, enabled by FPA_EN) plugs into J3", "As built: MOSI / MISO sit on the boot pins P1_2 / P1_1; the sensor board can set them at reset" |
| A | "Shutter drive: U2 unit F -> FLAG+ / FLAG- (U2)" (template frame), [800, 5700] | U2 unit F, R8, R9, C3 | `shutter` at [1400, 6800], refs U2 / R8 / R9, `T_C11: C3`, omit `[T_TH1, T_TH2, note_coil]`, turn `[T_R9, T_C11]` | note "Off board: shutter coil on the sensor board, via J3.6 (FLAG+) / J3.8 (FLAG-)" |
| D | as A | as A | `cam_mcu` as A but omit `[T_R5, T_L5, nc_ssp]` (E8 keeps its no-connect), no turn (R4 as C) | L5 rot 90 at [4300, 3400]; R2 rot 270 (R2.2 = P1_1); no FPA_EN line; J3.4 = +2V8; J3.14 no-connect; first note "... (image sensor, no LDO: it runs from +2V8 on J3.4) plugs into J3"; the boot-pin note as A |
| D | shutter as A | U2 unit F, R8, R9, C3 | as A | the coil note as A |

KiCad's names (13a): every J3 net keeps its family name (global labels / power symbols); the series-part stubs stay
unnamed as on C (`Net-(U2E-CLK0)`, `Net-(U2E-P0_0)` ... `P2_6`, `Net-(U2E-P1_1/BOOT0)`, `Net-(U2F-P1_17)`,
`Net-(U2F-P2_5)`: 12 per board).

## 3. Template changes and the C re-check

| Template | Change | C re-check (`sch.py C --work xa_C`, `schcheck.py C --work xa_C`) |
|---|---|---|
| `cam_mcu` | header only: A / D deltas rewritten (the SSP step-down, one label column, D's L5 at [2800, 300] (the old header said 400; dc2's proof already used 300)) | tool 0 / 0; ERC 8, all accepted, 0 left; netlist 68 / 68 same pads, 0 split, 0 joined; parity 0 left; names 0 differ; lint 0; `C_camera.kicad_sch` byte-identical to `out/C/` |
| `shutter` | header only: A / D's own coil note | (same run) |

For xb (B's `shutter`): nothing changed in what the template draws; identity placement as on C.

## 4. Checks

| Check | A | D |
|---|---|---|
| `sch.py` private (`--work xa_<B>`, only Camera drawn) | 0 errors; warnings only "not placed" / "empty sheet" | same |
| lint | **0 problems, 0 style notes** | **0, 0** |
| netlist (pad sets) | 34 same pads, **0 split, 0 joined**, 0 pins without a pad | 33 same pads, **0 split, 0 joined** |
| parity on my parts (U2 E / F, R2, R4, R8, R9, C3, L2, L5, J3) | only the 13a name items (12 unnamed stubs); 0 else | same |
| ERC private | GND and VIN_A not driven (made / flagged on Power), U2's other units not placed: expected | GND and +2V8 likewise: expected |
| integrated snapshot (all sheets on disk, `--work xa_<B>all --force`, read only) | tool 0 / 0; netlist **67 / 67 same pads, 0 split, 0 joined**; lint 0; ERC 8 x pin_to_pin (MCU, as built), **none on Camera** | tool 0 / 0; netlist 70 / 70 same pads, 1 joined = P1's shield pads on the USB sheet (xd, not Camera); lint 0; ERC 10 x pin_to_pin (MCU), none on Camera |

ERC accepted list: nothing from the Camera sheet on A or D.

## 5. Rules bent, and why

| Rule | What | Why |
|---|---|---|
| 3.1 (wires inside a block) | U2 unit E and J3 in one frame joined by global label pairs | 5.1: the J3 order reverses the bus; wires would cross every line. The plan puts J3 in the camera bus block (style 9) |
| 4.3 / 3.6 | J3.2's GND on a 2-bend hook above the connector; J3.17's GND on a 1000 mil wire left past the label column | GND symbols point down only (2.2); right under J3.2 J3.4's supply arrow points up, under J3.17 three labelled pins follow. Both read at 1x (crops below) |
| 6.7 (texts near the body) | J3's Reference / Value / code 300-500 mil above its body | the J3.2 hook runs between them and the body (175 mil clear) |

## 6. Questions for the user

None.

## 7. Pictures

`work/schematic/xa/A_xa-5.png`, `work/schematic/xa/D_xa-5.png` (my private builds, page 5, 150 dpi);
`work/schematic/xa/A_all-5.png`, `work/schematic/xa/D_all-5.png` (integrated snapshots: U2E without the code, as it
will be); J3 crops `work/schematic/xa/A_j3.png`, `work/schematic/xa/D_j3.png`. Private decision copies:
`work/schematic/xa/A_sch/`, `work/schematic/xa/D_sch/`.

## Fix round (rv5)

rv5-1 (`schematic/reviews/review_rv5.md`): the camera note said the sensor board "can set" the boot pins, while the
MCU page says the boot source is the OTP. Checked against the datasheet's Table 5 (boot mode when the OTP BOOT_SRC
bits are zero): no row has P2_9 = P2_8 = HIGH, so with A / D's straps (P2_8 on VDD, P2_9 pulled up inside;
`symbols_sy1.md` sections 4-5) P1_2 / P1_1 select no listed mode, which is what the MCU page's straps notes say. New
text on A and D (`camera.yaml`, the camera frame's second note, the reviewer's wording, 99 characters):
"As built: MOSI / MISO on the boot pins P1_2 / P1_1; no boot effect while P2_9 / P2_8 are HIGH (MCU)".

Private copies refreshed from `<B>/decisions/schematic/` (all five sheets + `erc_accepted.yaml`), only `camera.yaml`
edited, whole board built and checked before and after:

| Board | Tool | ERC | Netlist | Lint | Parity |
|---|---|---|---|---|---|
| A (`--work xa_A5`) | 0 / 0 | 8 items, 8 accepted, **0 left** | 67 / 67 same pads, 0 split, 0 joined (unchanged) | **0** | 77 name items only (unchanged; 13a) |
| D (`--work xa_D5`) | 0 / 0 | 10 items, 10 accepted, **0 left** | 70 / 70 same pads, 0 split, 0 joined (unchanged) | **0** | 84 name items only (unchanged) |

Pictures: `work/schematic/xa/A_rv5-5.png`, `work/schematic/xa/D_rv5-5.png` (page 5), crop
`work/schematic/xa/A_rv5_note.png`. Copied back to `A/decisions/schematic/sheets/camera.yaml` and
`D/decisions/schematic/sheets/camera.yaml`.
