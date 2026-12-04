# Board C schematic, phase 1 review rv1: sheets Power (page 2) and MCU (page 3) (2026-12-04)

Reviewer rv1 (brief SCH1_review, section rv1). Checked the integrated build `work/C/schematic/int/` (pages
`work/schematic/int/C_int-2.png` / `-3.png`, crops from `C_int.pdf` at 300 dpi), its check report
`work/C/schematic/int/check/schcheck.json`, the decisions `C/decisions/schematic/sheets/power.yaml` / `mcu.yaml`, the
templates `buck_tps62590`, `ldo_main`, `mcu_power`, `mcu_system`, `mcu_gpio`, `spi_flash`, the drafters' reports
`c_dp.md` / `c_dm.md` and the proofs `work/schematic/dp/A_proof-2.png`, `work/schematic/dm/A_dm-2.png`. Nothing else
was changed. Crops: `work/schematic/rv1/` (`crop.sh` = the pdftoppm call, page mil -> 300 dpi px).

Not reported again (decided by the orchestrator): the SPIFI / camera / USB local labels, the five flags of rails made
on other sheets, the 8 `pin_to_pin` warnings, the `turn:` rewrite of the templates' omit + re-place deltas.

## Findings

| id | Sheet, zone, refs | Severity | Rule | What is wrong | What to do |
|---|---|---|---|---|---|
| rv1-1 | Power A2: C1, BUCK_MODE label (template `buck_tps62590`, so A, B, D too) | **major** | 2.4 (text 100 mil clear), 2.7 (room for the value), DRAFTING "Net names" (250 mil free past a global label's end for the intersheet reference) | BUCK_MODE's intersheet reference `[3]` prints on C1's value: it reads "4.7u[3]" (0 mil). Crop `work/schematic/rv1/rv1-1.png` | In `buck_tps62590` give T_C1 `fields: left`: Ref / Value go under the rail left of the body (local x about 1120-1350, y 1060 / 1160), clear of the VIN stub (above the rail) and of L1's value (y 960, ends x 1070); the `[3]` (local x 1770-1870) is then 170 mil from C1's plates. Check on A (C1 turned) that the field side stays left |
| rv1-2 | MCU A5: R3's labels TMS_SWDIO / RESET_N, J1's USB_DP_CONN (template `mcu_system`, so A, B, D too) | **major** | 2.4, DRAFTING "Net names" (intersheet references) | USB_DP_CONN points left, so KiCad puts its `[4]` 30 mil after R3's local label TMS_SWDIO: it reads "TMS_SWDIO [4]", as if TMS_SWDIO went to page 4 (A's own R3 has TCK_SWCLK / TMS_SWDIO in the same column: same clash). Crop `work/schematic/rv1/rv1-2.png` | Move the R3 group 200 mil left: T_R3 [6800, 1000] -> [6600, 1000], T_C19 [7100, 1700] -> [6900, 1700], the VDD comb + VDD symbol, the four R3 wires and labels (everything with id `r3_pullups` or naming T_R3 / T_C19) by -200 in x; A / D's own R3 + C19 (header comment, `work/schematic/dm/A_sch/`) the same. R3's right labels then end at local ~7520 (210 mil before the `[4]` at ~7730), its left labels start ~5650 (200 mil after U2B's label column, which ends ~5450) |
| rv1-3 | MCU A6: J1 pins 6 / 8 GND symbol, USB_DM_CONN (template `mcu_system`) | **major** | 2.4 (text over a symbol) | USB_DM_CONN's `[4]` (local x ~10270-10370) prints over the GND symbol at the end of the J1.6 / J1.8 wire (local [10300, 1200]). Crop `work/schematic/rv1/rv1-3.png` | Run J1.8's wire on to local [10700, 1200] and put the GND symbol there (330 mil past the `[4]`); widen the "Reset and debug" frame from 7800 to 8200 so the symbol (and its text) stays >= 200 mil inside the frame line (1.3). The page is free to the right on all four boards |
| rv1-4 | Power A5: frame "MCU supply pins: U2 unit A, decoupling, VDDA filter" (template `mcu_power`) | minor | 1.3 | The title has no "<function>: <in> -> <out> (<main ref>)" form (dp listed it as a deviation); the block does have a flow, VDD in, U2's supply pins out | e.g. "MCU supply: VDD -> U2 VDDREG / VDDIO, VDDA filter (U2A)" |
| rv1-5 | MCU D1: note "P2_7 (ISP) and P2_8 (BOOT2) tied to VDD: no ISP entry at reset" (template `mcu_gpio`) | minor | 7.2 | Only P2_7 is the ISP pin (datasheet Table 3, P2_7: "If this pin is pulled LOW at reset, the part enters ISP mode"); P2_8 is a boot pin (Table 5), so the note ties P2_8 to ISP | "P2_7 (ISP) tied to VDD: no ISP entry at reset; P2_8 (BOOT2) tied to VDD (boot pin)" |
| rv1-6 | MCU D1: C's two boot notes (C's own `texts` in `mcu.yaml`, page y 7100 / 7300) | minor | 7.2 | (a) P1_1 / P1_2 are not on this sheet (U2 unit E, Camera sheet; open, balls K2 / K1) and "the rest pulled up" means U2's internal pull-ups; (b) "all HIGH is no pin boot mode" reads oddly. Crop `work/schematic/rv1/rv1-6.png` | "As built: boot pins all HIGH: P2_8 on VDD; P2_9 and P1_1 / P1_2 (unit E) open, pulled up inside" and "As built: Table 5 lists no mode for all HIGH: the boot source must come from the OTP BOOT_SRC bits" (both <= 100 characters) |
| rv1-7 | MCU C3: SPI flash block, U5 / U2 unit C (template `spi_flash`) | minor | 7.2 ("As built") | U5 runs on +2V8 while U2's SPIFI pins run on VDDIO = VDD 2.28 V (same on A, B, D: U5.8 on +2V8 on all four); a reader sees two rails on one bus only by comparing sheets. The levels hold (W25Q32JV VIH = 0.7 x VCC = 1.96 V < 2.28 V; U2's digital pads are 5 V tolerant, Table 3 notes [2]-[4]). Crop `work/schematic/rv1/rv1-7.png` | Add a note line in the template: "As built: U5 on +2V8, U2's SPIFI pins on VDD 2.28 V (U5 VIH = 0.7 x 2.8 V = 1.96 V)". Room: make the frame 2900 tall (row 2's Straps frame is 3800, nothing moves) and put the two notes at local y 2500 / 2700; at y 2300 the line would touch U5's "GND" text (y ~2230) |
| rv1-8 | MCU A1: X1 (family `XRCGB24M`) | minor | 6.3 (reads as a crystal) | X1 is an empty box: at 1x only the value "24MHz" says it is a crystal. The family symbol format has no graphics key (sch.py draws a box), so this is a symbol / tool item, not the sheet's. Crop `work/schematic/rv1/rv1-8.png` | If the tool gets symbol graphics: the crystal body (two plates + quartz rectangle) inside XRCGB24M, pins 2 / 4 still `no_connect`. Otherwise leave as is |
| rv1-9 | Power D5 (flags frame): USB0_VSSA power symbol | minor | 4.1 (grounds in the GND style), 2.2 | USB0_VSSA is drawn with the supply arrow turned down, next to VSSA's KiCad symbol and GND's triangle: `sch.py power_symbol_for` picks the ground style only for names with "GND" or starting "VSS", so `USB0_VSSA` gets `power:VCC`. Moves to the USB sheet with the decided flag move, the symbol style goes with it. Crop `work/schematic/rv1/rv1-9.png` | Tool: treat names containing "VSS" as grounds; or `symbol: "power:GND"` on every USB0_VSSA power entry (USB sheet / `usb_phy`) |
| rv1-10 | Templates `buck_tps62590`, `ldo_main` (header deltas) | minor | 8 | D's FB1 (`Device:FerriteBead`, the symbol of T_L1) and B's single output cap C7 (`Device:C`, the symbol of T_C2) are listed as "omit + own part"; they place as plain ref maps: D `refs: {T_L1: FB1}`, B `refs: {T_C2: C7}` + omit T_C7 (+ `turn:` where the pads run the other way), so nothing is re-drawn by hand | Write those two deltas as ref maps when the phase-2 `turn:` lists go in (D's FB3 in `ldo_main` stays omit + own: another symbol than T_L27) |

Counts: **error 0, major 3, minor 7**.

## What is good

The two sheets are correct: the netlist check holds (68 / 68 nets, 0 split / 0 joined) and every pin of U2 units A, B,
C and G, U4, U1, U5, X1, R3, J1 sits on its `nets.yaml` net; the U2 ball names / numbers on these four units match the
datasheet's Table 3 TFBGA100 column (spot-checked XTAL, RTC, RESET / WAKEUP0, debug, VDDREG / VDDIO / VDDA / VBAT,
SPIFI, the GPIO balls); every no-connect is a pad without a PCB net. The notes are right: VDD = 0.6 x (1 + 665k /
237k) = 2.28 V (TPS62590 VREF 0.6 V), MODE low = power save / high = forced PWM, the LP5907's 0.7-10 uF output range
(C2 + C7 = 24 uF), VBAT open (the power switch takes the greater of VBAT / VDDREG; the datasheet itself tests with VBAT
floating), CL = 9 pF + stray vs the crystal's 6 pF, DBGEN high = functional mode, CLK2's output reset state, the
boot-pin facts (Table 5 has no all-HIGH row). The buck and the LDO read like TI's typical applications (input cap
left, EN / MODE left, inductor + divider + feed-forward cap right, formula under the divider), the decoupling row runs
largest -> smallest toward the comb, the VDDA / VSSA filter is easy to follow, the SPI flash is face to face with six
straight wires, the straps / unused balls are grouped in combs with one note per group, frames sit 300 mil apart in
reading order with notes along their bottoms. The templates omit cleanly (every optional part on its own stub or
`id`, no dangling wire; the drafters' A / B / D proofs place them with 0 split / 0 joined).

The drafters' listed deviations are fine as they are: R3 / J1 by local labels (6.4 / 5.1: every wired drawing crosses,
but see the question), R3's two label columns (5.2), J1's long VBUS / GND stubs (3.6), the decoupling order by value
(6.1), 50 mil taps at 2-pin parts (2.3).

## Question for the user

1. **J1 debug pads: 2 x 5 or one column?** (MCU A4-A6, crop `work/schematic/rv1/rv1-q1.png`). J1 is a pad field (no
   part; numbering assumed: pin 2 under pin 1). Drawn as `Conn_02x05_Odd_Even` (the pads' two rows), so U2B, R3 and J1
   are three islands joined by 15 local labels. J1's pins 1-5 (TCK, TMS, TDI, TDO, RESET_N) are in the same order as
   U2B's right side: drawn as a single column `Conn_01x10` (same pad numbers, parity unchanged, `mirror: y`), the five
   debug lines run as straight wires U2B -> J1 and 10 of the 15 labels go (R3 keeps its labels: its line order crosses
   in any drawing). a) keep the 2 x 5 drawing (as now); b) one column, straight wires (on A, B, C, D: the template).
