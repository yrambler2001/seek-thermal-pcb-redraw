# Board C schematic, phase 1: senior-designer review rv2 (USB p.4, Camera p.5, Overview p.1), 2026-12-04

Checked on the integrated build `work/C/schematic/int/` (pages `work/schematic/int/C_int-1/4/5.png`, crops at 300 dpi
from `C_int.pdf`), decisions `C/decisions/schematic/sheets/{usb,camera,root}.yaml`, templates `usb_fpc`, `usb_phy`,
`auth_mfi337`, `cam_mcu`, `die23`, `shutter`, `C/decisions/nets.yaml` + C's parts / tracks, the datasheets. Crops:
`work/schematic/rv2/rv2-<n>.png` (sources in `work/schematic/rv2/src/`). The orchestrator's decided items (labels,
ERC flags, `turn:`) are not repeated; rv2-3 / rv2-4 / rv2-9 are about how those decided fixes fit.

Verified and right: U2 units D / E / F ball names = datasheet Table 3 and KiCad's LPC433xxET100 (all 40 balls);
ECMF02-4CMX8 (ST DS8677 p.1: 1 VBUS, 2 / 7 D-, 3 / 6 D+, 4 ID, 5 / 8 GND) and MFI337S3959 (Apple Table 2-1) pins and
sides; every no-connect on a no-net pad (U2 A8 A10 E8 E9 E10 J1 J2 K1 K2, U3 3 / 22 / 23, R2.5, U6 3-5, J2.MP);
notes: USB0_VDDA3V3 3.0 V minimum (datasheet Table 10, p.88: 3.0 / 3.3 / 3.6 V), U6 RST (Table 2-1), coil TH1 = FLAG-
/ TH2 = FLAG+, the Overview power tree vs nets.yaml (R25 10R, R26 0R, R2 0R, VDD 0.6 x (1 + 665k / 237k) = 2.28 V);
global-label shapes match the MCU sheet (I2C0_SCL / CP_RST output there, input here); intersheet refs "[3]" right.

## Findings

| id | sheet, zone, refs | severity | rule | what is wrong | what to do | crop |
|---|---|---|---|---|---|---|
| rv2-1 | Overview D1 (power-tree line 9); USB B1 J2.5 / L4 | **error** | 5.1, 7.3 | The note "USB_GND_CONN: cable ground J2.5 -> L4 -> GND" names a net the schematic leaves unnamed on purpose (decided list): KiCad calls it `Net-(J2-Pin_5)`, and after the 13a sync the PCB net has that name too, so the note names a net that exists nowhere | Reword the line to "Cable ground: J2.5 -> L4 -> GND" (net stays unnamed). Only if the name is wanted: a local label USB_GND_CONN on the J2.5-L4 wire (5.1: "a net a note refers to by name") | `work/schematic/rv2/rv2-1.png` |
| rv2-2 | USB C2 U6 (auth block); Power A5 C18 | **major** | 6.1 | C18 is U6's VCC bypass cap, not U2's: on C (and B) it sits 74 mil below U6, ~130 mil outside U2's body, and track TBE015 runs "U6.8 - VE007 - C18.2" (`C/decisions/tracks/B.Cu/mid_east.yaml`). C18 exists exactly on the boards with the MFI337 (B fitted 100nF, C DNP; A / D have neither). The schematic draws it in U2's VDD decoupling row on Power, and U6 shows no cap at all | Move T_C18 from `mcu_power` into `auth_mfi337`: T_C18 rot 180 (pin 2 = VDD up, as now) at local [3500, 1050]; wire [2800, 900] -> [3500, 900] = a T on U6's VCC stub (the VDD symbol stays at [2800, 800]), GND at T_C18.1; f_auth 3700 -> 4200 wide so the cap and its value clear U6's NC flags (x ~3200) and the frame. `mcu_power` drops T_C18 and its VDD rail extension, `power.yaml` loses `T_C18: C18` (Power sheet: rv1's fixer) | `work/schematic/rv2/rv2-2.png` |
| rv2-3 | Camera B3-C3, U3.5-U3.17, the board-own wires in camera.yaml | **major** | 5.2, 3.6 | The decided local labels CAM_DATA0-7 / CAM_MCLK / CAM_PCLK / CAM_FRAME / CAM_RW / CAM_ARESET_N "at the die side" do not fit there: the data bus steps up at x 4800-5500 just before the die's pin ends (x 5700), so the die-side runs of DATA4-7 are 500 / 400 / 300 / 200 mil. A "CAM_DATA7" label needs ~450 mil, plus 100 mil from the pin end (3.6), and the 13 labels should end in one column | Move the die23 placement 600 mil right ([6100, 5100] -> [6700, 5100]; R2, rails and caps move with it, the board wires end on U3.x by REF.PIN and stretch). Then put the 13 labels in one column with their points at x 6100 (200 mil before the pin ends at 6300), `dir: left`: every label then clears the step of its line (DATA7's step at 5500). Widen the frame to 7300 (x 800-8100, TP5's text keeps ~270 mil) and move the shutter placement to [9000, 1800] (300 mil gap). (USB0_DM / DP / ID labels fit inside the PHY frame between its left line and U2D's pins: 600 mil) | `work/schematic/rv2/rv2-3.png` |
| rv2-4 | Camera A6, shutter template (`lbl`), TH1 / TH2 | **major** | 5.2, 3.5, 8 | FLAG+ / FLAG- become GLOBAL labels on every board (decided), but the template places them mid-wire (x 2800 of the line running on to TH2 / TH1 at 3200). A global label's body lies along the wire beyond its point, so it would sit on the wire to TH2 / TH1 (text over wire). A / D already put them at the line ends [3200, -400] / [3200, 200], where B / C have TH2 / TH1 | Make the label place the same on all four boards: global labels FLAG+ / FLAG- at the line ends [3200, -400] / [3200, 200] (`dir: right`, shape output) in the template, and hang TH2 / TH1 (B, C) on 200 mil stubs: TH2 up from FLAG+ at x 2900 (pin pointing down), TH1 down from FLAG- at x 2900 (pin pointing up), fields right. Frame 200 mil taller (top at local -1000) so TH2 clears the title. A / D then omit only T_TH1, T_TH2, their stubs, note_coil, T_R9, T_C11 | `work/schematic/rv2/rv2-4.png` |
| rv2-5 | USB B2 L3 (symbol `ECMF02-4CMX8`) | minor | 2.4 | The body (10.16 mm) is too narrow: D- / D+ names on both sides touch the vertical VBUS / GND names ("D-VBUSD-"); the stacked "[5,8]" renders as a turned "(5 8" across the body's bottom-left corner (style_sg open point 2, the same as U4's) | Symbol: `width: 15.24` (pins stay on the grid at +-400 mil; usb_fpc's L3.4 wire [T_L3.4, [2900, 1600]] stays valid at 100 mil, other wires are REF.PIN). The stacked number: the tool / symbol fix of open point 2 | `work/schematic/rv2/rv2-5.png` |
| rv2-6 | USB B5 (usb_phy), Power D4 (flags frame) | minor | 4.1 | USB0_VSSA is drawn with the generic supply arrow (open, pointing down), while VSSA uses KiCad's filled VSSA symbol: two analog grounds, two symbols. `sch.py power_symbol_for` picks the ground style only for names starting with VSS or containing GND | `symbol: "power:VSSA"` on both USB0_VSSA power entries (usb_phy, power.yaml flags), or in the tool `"VSS" in net.upper()` | `work/schematic/rv2/rv2-6.png` |
| rv2-7 | USB A3 (f_phy title); Camera A1 (bus frame) | minor | 1.3 | "USB PHY: U2 unit D, USB0 analog supply, RREF" is not "<function>: <in> -> <out> (<main ref>)". The Camera bus frame holds two functions (die supply R2 / CAM_VCC rails / caps / TPs, and the bus), its title names only the bus | f_phy: "USB PHY: USB0 D- / D+ -> U2 unit D (U2)". Camera: either split (frame "Sensor supply: +2V8 -> CAM_VCC21 / 19 / 2 (R2)" above, the three VCC drops crossing the 300 mil gap straight, 1.4 allows it) or retitle "Camera bus and sensor supply: U2 unit E -> die U3 (U3)" | - |
| rv2-8 | Overview B1, B1, D1 (lines 1, 2, last) | minor | 7.2 | Three notes are longer than 100 characters (117, 133, 115) | e.g. "Camera main board, complete: LPC4330 (U2), sensor die U3 on board, USB (J2), MFi chip (U6)." (91); "Split variant: board A + S304_full or S304_half, or D + S304_full_27 (die on the sensor board)." (95); "U2 units: A Power; B System, C SPIFI, G GPIO (MCU); D USB (USB); E Sensor, F Shutter (Camera)." (94) | - |
| rv2-9 | Overview D1 (net legend) | minor | 7.3 | After the decided labels (camera bus, SPIFI, USB0 as local labels; FLAG+ / FLAG- global) the legend "inside a sheet by wires" is incomplete | "Nets: supplies by power symbols; between sheets by global labels; inside a sheet wires + local labels." (<= 100) | - |
| rv2-10 | Overview B6-B8, FID1-FID6 | minor | 1.3 | FID4-FID6's value texts end 117 mil above the Mechanical frame's bottom line (rule: 200); the FID rows are 300 mil apart, the H rows 500 | FID rows from y 2800 / 3100 to 2700 / 3000 (still ~240 mil below H4 / H5's texts) | `work/schematic/rv2/rv2-10.png` |
| rv2-11 | template die23, delta S304_full (U3.4) | minor | 6.7, 8 | The header says S304_full's U3.4 "stays an open pin", but its pad has a net (U3_4, a probe via): the tool warns, KiCad names it `unconnected-(U3-UNK-Pad4)`, and the 13a sync would rename the PCB net to that | In the delta: a 200 mil stub from U3.4 with a local label U3_4 (or a note "Probe via only"), so the net keeps a designer's name | - |
| rv2-12 | Camera D1 note; template die23 | minor | 7.2, 8 | "UNK = function unknown" (the meaning of the die's UNK pins) is a board-own note on C only; the three 304 boards that place die23 need it too and nothing in the template reminds them | Add to die23's header the note text every board puts in its frame ("U3 (U5) is a bare sensor die ..., UNK = function unknown"), or carry it as an id'd text in the template | - |

## What is good

The three sheets read like application circuits: USB flows cable -> ESD filter -> PHY with D- / D+ / ID straight
across the frame gap, the USB0 analog supply filter sits above the PHY with the name stub after L6 and C13 at the pins,
RREF and VBUS sense on short stubs; the MFi block has its pull-ups vertical over the I2C lines and the labels in one
column; the camera bus is a clean parallel bus, the ball groups (ARESET_N, FRAME, RW) joined at the unit as 6.5 asks,
the series parts and bead arrays in line, no crossings anywhere. The die supply (+2V8 comb -> R2 -> three nested rails
named where made -> TPs -> 2.2uF + 1nF beside the die) is easy to follow. Notes are correct and to the point; lint 0,
netlist 68 / 68. Accepted (drafters' documented bends, no change asked): the ID net's 4 bends round L3; the long
CAM_VCC rails (4.2: one block, no crossing, they show the R2 -> die topology); L2 / L5 bodies 50 mil from the other
array's lines; die-side rows that are collinear with U2-side stubs ending at dots (P6_2 / PCLK) read as separate.

## Templates

Deltas checked against A / B / D (and the 304 boards' nets.yaml): every note is true on each board that keeps it
(n_mp A / C, n_vdda A / B / D, n_rst B / C, note_coil B / C); omits drop their wires (REF.PIN) or leave coordinate wires
that the board's own part ends on (R4, R9, C3, R2, caps); net names on the 304 boards match die23's power symbols. To
change: rv2-2 (C18 into auth_mfi337, out of mcu_power), rv2-4 (shutter labels the same on all boards), rv2-5
(symbol), rv2-11 / rv2-12 (die23 deltas). The "omit + own part" idioms become `turn:` lists in phase 2 (decided).

## Questions for the user

None: every finding has a designer's answer from the PCB or the rules.
