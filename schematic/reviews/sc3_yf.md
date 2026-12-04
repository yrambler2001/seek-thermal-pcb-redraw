# sc3_yf: the Flash sheet of S206_half and S304_half, template `sensor_flash` (phase 3, 2026-12-04)

Drafter yf. Sheets: `S206_half/decisions/schematic/sheets/flash.yaml`, `S304_half/decisions/schematic/sheets/flash.yaml`
(copied from the private copies `work/schematic/yf/<B>_sch/`). New template (owned):
`schematic_common/templates/sensor_flash.yaml`. No other template, sheet, `schematic.yaml` or `symbols.yaml` touched.

## The block (both boards, one frame)

Frame "SPI flash: main board's SPI -> 32 Mbit NOR flash (U3), select gate (U4)", A4, frame at [1000, 700], 8800 x 5600
mil (ends at x 9800, y 6300: clear of the title block).

| Part | Drawn as | Why |
|---|---|---|
| U4 74AHC1G32 (`74xGxx:74AHC1G32`) | upper left; input A = the die's reset (pin 1), input B = the SPI select (pin 2), output = FLASH_CS_N (local label) right and down to U3's CS# | CS# = reset OR select: the flash can be selected only while the die is held in reset |
| R7 22k | vertical, hanging from the reset line, GND under | pull-down: die in reset, flash enabled, when P3 is not driven |
| R6 22k | vertical, standing on the select line, FLASH_VCC on top (same column as R7, between the two input lines) | pull-up: flash deselected when P3 is not driven |
| C13 100nF | on U4's FLASH_VCC rail, right of U4's VCC tap | U4's bypass (beside U4 on the PCB) |
| U3 MX25L3233F (`Memory_Flash:MX25L3233FM2`) | right; SCLK / SI / SO straight from the label column under the gate (no crossing on the page) | the stock symbol has every signal pin on the left |
| C9 1nF, C10 2.2uF | on U3's FLASH_VCC rail, smallest nearest the VCC pin (style 6.1) | U3's supply caps (beside U3 / R2 on the PCB) |
| WP# / HOLD# | joined 200 mil left of the pins, a hook down-left to a FLASH_VCC symbol pointing up below the SPI lines | a stub up would cross the SPI lines (style 3.5); supply symbols point up (2.2) |

All inputs in one global-label column (x 1200 local). FLASH_VCC only as power symbols (made and flagged on the Sensor
sheet, R2 pin 8: ys1 / ys2); GND under every part. Notes (6 lines along the bottom, <= 100 characters): the gate
formula, the pull resistors, the SPI sharing (board-own), WP# / HOLD# function ("no quad I/O, no hardware write protect,
no hold": the datasheet's note on WP# tied high), "Inferred: U3 holds the sensor's calibration data, read by the main board while the die is
in reset", "As built: FLASH_VCC = 2.8 V - R2 10R x 15 mA (U3 program / erase max) = 2.65 V = U3's VCC minimum"
(datasheet ICC2 / ICC4 15 mA max, VCC 2.65-3.6 V).

## Template `sensor_flash` and the two placements

Made on S206_half (refs = S206_half's, nets = its names), proved on S304_half.

| Board | refs | nets | omit | turn | own items |
|---|---|---|---|---|---|
| S206_half | identity (U3, U4, R6, R7, C9, C10, C13) | as drawn: ARESET_N, CAM_SCT_NSS, CAM_SCLK, CAM_MOSI, CAM_MISO (the die-side nets the die shares) | - | - | - |
| S304_half | identity (no C9) | ARESET_N -> CAM_ARESET_N, CAM_SCT_NSS -> SCT_NSS, CAM_SCLK -> SCLK, CAM_MOSI -> MOSI, CAM_MISO -> MISO (P3's SPI directly) | T_C9, note_cs, note_pull, note_spi | T_R6 (R6.1 = FLASH_VCC here: "R6's net differs") | its three notes with its net names at the same places ("P3's SPI lines go only to U3 / U4 here: the 23-land die has no SPI lands") |

U3's rail runs through C9's place as two wires end to end, so it stays whole when C9 is omitted (no dangling wire, no
dot). Not used by A-D: no B / C re-check needed (no existing template edited).

## Checks (private builds `work/<B>/schematic/yf_<B>`; also from the real decisions with yp's Power + Overview: `yf_<B>_dec`)

| | S206_half | S304_half |
|---|---|---|
| tool errors / warnings on my parts | 0 / 0 | 0 / 0 |
| lint | 0 problems, 0 style notes | 0 problems, 0 style notes |
| netlist (my parts' nets) | 8 / 8 same pads, 0 split, 0 joined | 8 / 8 same pads, 0 split, 0 joined |
| parity on my parts | only FLASH_CS_N -> `/Flash/FLASH_CS_N` (the local label; 13a sync), no footprint / value / field issue | the same |
| ERC on my sheet (private build) | 6: FLASH_VCC and GND not driven (flags on Sensor / Power), U3 SCLK not driven + 3 isolated SPI labels (the other ends on Connector / Sensor) | the same 6 |
| ERC with Power + Overview (real decisions) | 5: GND gone (yp's flag); FLASH_VCC waits for the Sensor sheet's flag, SCLK / the 3 labels for P3 / R3 | the same 5 |

Expected after integration: none of these stays (P3 / R3 / L1 are passive pins: they count as drivers, as R5 on FPA_EN
shows in the Power build). **Lines for `erc_accepted.yaml`: none** from the Flash sheet.

Names for the PCB sync (13a): FLASH_CS_N -> `/Flash/FLASH_CS_N` on both boards; every other net of the sheet is a
global label or power symbol with its PCB name.

## For the other drafters / the integration

- Global names this sheet expects elsewhere: S206_half ARESET_N (P3.16, die land 7), CAM_SCT_NSS / CAM_SCLK / CAM_MOSI /
  CAM_MISO (die side of R3, Sensor); S304_half CAM_ARESET_N (die land 13 behind L1, Sensor: must be a global label
  there), SCT_NSS / SCLK / MOSI / MISO (P3, Connector). FLASH_VCC flagged where R2 makes it (Sensor).

## Rules I could not follow

None. One judgement: WP# / HOLD# take a down-left hook to their FLASH_VCC symbol (2 bends) because the stock
`MX25L3233FM2` has all six signal pins on the left (CS#, SCLK, SI, SO, WP#, HOLD# from the top): any route up to the
rail would cross three SPI lines.

## Questions for the user

None blocking. For information: the flash's function is inferred (calibration data store, "Inferred:" note); its supply
margin is zero at the datasheet's program / erase maximum (2.65 V, "As built:" note on both boards, Flash C1-C3).

## Pictures

`work/schematic/yf/S206_half_yf-5.png`, `work/schematic/yf/S304_half_yf-5.png` (PDFs beside them); build / check /
render script `work/schematic/yf/run.sh <B>`.

## Fix round (reviews rv8 / rv9, 2026-12-04)

| Row | Change (`schematic_common/templates/sensor_flash.yaml`, local mil) | Boards |
|---|---|---|
| rv8-2 | R7 at [1600, 1750] on a 100 mil stub from the reset line (y 1500); the select line 200 mil lower (y 2800: label, R6's T, U4.2's run at x 2500), R6 at [1600, 2550] on a 100 mil stub; C9 / C10 at y 2700 on 150 mil stubs from U3's rail (y 2400). R7's Reference, R6's code and C9's Reference now sit ~150-190 mil from their lines (were 19-24); R7's GND and R6's FLASH_VCC texts stay 150 mil apart | both |
| rv9-3 | the far rail stretch `[[6300, 2400], [7500, 2400], T_C10.1]` has the id `rail_c10`; S304_half maps `T_C9: C10` and omits `[T_C10, rail_c10]`: its only cap stands 800 mil from U3's VCC tap (C10.1 = FLASH_VCC as T_C9.1: no turn). S206_half unchanged | S304_half |
| rv9-8 | the "Inferred: U3 holds the sensor's calibration data ..." line dropped on both boards (the reading kept in the template's `note:`); the gate note (U3 selectable only while the die is held in reset) stays. Frame 200 mil shorter (5400) | both |

Checks, each board whole from its decisions (`tools/sch.py <B> --work yf_<B>_fix`, `tools/schcheck.py <B> --work
yf_<B>_fix`):

| | S206_half | S304_half |
|---|---|---|
| tool | 0 errors / 0 warnings | 0 / 0 |
| ERC | 14 items, 14 accepted, 0 left | 2 items, 2 accepted, 0 left |
| netlist | 35 / 35 same pads, 0 split, 0 joined | 42 / 42, 0 split, 0 joined |
| lint | 0 problems, 0 style notes | 0 / 0 |
| parity on my parts | only `/Flash/FLASH_CS_N` (13a) | the same |

Correction to "Checks" above: the whole-board ERC does give two Flash items, U3 pins 3 / 7 (WP# / HOLD#, bidirectional,
tied to the flagged FLASH_VCC): pin_to_pin. The orchestrator has already put them in both boards' `erc_accepted.yaml`
("tied to FLASH_VCC as built").

Pictures: `work/schematic/yf/S206_half_yf_fix-5.png`, `work/schematic/yf/S304_half_yf_fix-5.png`.
