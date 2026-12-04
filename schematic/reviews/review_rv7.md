# Board B schematic, phase 2: senior-designer review rv7 (all five pages), 2026-12-04

Reviewer rv7 (brief SCH2_review, section rv7). Checked the integrated build `work/B/schematic/int/` (pages
`work/schematic/sc2int/B_int-1..5.png` looked at at 100 %, crops from `B_int.pdf` at 150-600 dpi), its check log
`work/schematic/orch/sc2_check_B.log` + `check/schcheck.json`, the decisions `B/decisions/schematic/` (all five sheet
files, `symbols.yaml`, `erc_accepted.yaml`), the templates placed on B (`die18` new, `shutter`, `buck_tps62590`,
`ldo_main`, `mcu_power`, `mcu_system`, `mcu_gpio`, `usb_fpc`, `usb_phy`, `auth_mfi337`), the symbols
`Sensor_Die_18L` / `S25FL032P`, `B/decisions/nets.yaml` + parts files, C's finished pages
(`out/review_sch_C/C_schematic.pdf`, rendered as `work/schematic/rv7/C-1..5.png`), the drafters' reports and rv1-rv4.
Datasheets read: LPC4330 (Table 3 TFBGA100 column, Table 5 boot modes, Table 10 supply range), S25FL032P (p.5 pinout,
Table 23 DC characteristics), MMBT3906T (Diodes DS30271, SOT-523 pin-out). PCB: `kicad-cli pcb export pdf --mirror`
of `out/B/B.kicad_pcb` (B.Cu, B.Silkscreen, B.Fab, Edge.Cuts) into `work/schematic/rv7/pcb/`. Nothing in the decisions,
templates or tools was changed. Helpers (`work/schematic/rv7/`): `crop.sh` (page mil -> pdftoppm crop), `parts.py`,
`fields.py` (rv4's, every placed unit's shown fields -> `fields_B.txt`), `cmp_mpn.py`, `texts.py` (note lengths).

Not reported again (decided): ERC 5 accepted (U2 balls tied to rails), the 13a names (`/Camera/CAM_*`,
`Net-(TP4-Pad1)` ...), FLAG+ / FLAG- global labels, U2's code once under U2A, U4's stacked "(6 7", the die's "18"
touching its no-connect (zoom only), the boot interpretation (OTP BOOT_SRC), S25FL032P "not recommended for new design"
(known since `naming_parts.md`).

## Verified correct

- **Connections**: netlist 53 / 53 PCB nets same pads, 0 split, 0 joined; 45 no-net pads all with a no-connect, 19
  pin-less parts (H1-H13, FID1-6) as on C; every no-connect is a pad without a net (`nets.yaml` header list).
- **Die block** (`die18` + U2 unit E) against `nets.yaml` and `Sensor_Die_18L`: R2 lines 1-8 CAM_VCC16, 2-7 CAM_VCC14,
  3-6 CAM_VCC2, 4-5 open (R2.4 no-connect), 5-8 on +2V8; each rail 2.2 uF (C3 / C4 / C5) + 1 nF (C15 / C16 / C17, the
  1 nF nearest the die) + TP1 / TP2 / TP3, power symbol where R2 makes it, PWR_FLAG; lands 2 / 14 / 16 VCC, 1 / 13 / 15
  GND, 3 -> TP4, 4 / 5 / 6 / 18 open, 7 ARESET_N, 8 nSS, 9 MISO, 10 MOSI, 11 SCLK, 12 MCLK, 17 VBIAS. U2E balls vs
  datasheet Table 3: K3 CLK0, K4 P1_6, J4 P1_5, K7 P1_12 (BUCK_MODE), G1 P0_1 (CP_RST), F5 P2_2, A10 P2_13, J2 P1_4, A8
  P3_0 (SSP0_SCK), J1 P1_3, K1 P1_2 (SSP0_MOSI, BOOT1), K2 P1_1 (SSP0_MISO, BOOT0): all right.
- **Bias**: Q1 MMBT3906T, SOT-523 1 = B, 2 = E, 3 = C (DS30271; KiCad's MMBT3906 the same): emitter (pin 2) on
  CAM_VBIAS, base + collector on GND, drawn emitter up (2.6); R28 22k from +2V8, C28 1 uF; the note's
  (2.8 - 0.6) / 22k = 0.1 mA and "about 0.6 V" hold; CAM_VBIAS flagged where made (4.5).
- **Shutter**: identical to C; FLAG+ = D8 + R8 (H10) + C11.2 + TH2, FLAG- = D9 + R9 (D10) + C11.1 + TH1; the coil note.
- **S25FL032P (U5)**: pins = datasheet p.5 (1 CS#, 2 SO/IO1, 3 W#/ACC/IO2, 4 GND, 5 SI/IO0, 6 SCK, 7 HOLD#/IO3, 8 VCC);
  six SPIFI wires face to face as on C; the note "U5 VIH = 0.7 x 2.8 V = 1.96 V" is right for this part too (Table
  23: VIH min 0.7 x VCC); VCC 2.7-3.6 V holds for +2V8.
- **USB**: J6 (5 lands) joins J2's nets pin for pin (VBUS, D-, D+, ID, cable ground) with no crossing; C18 100 nF fitted
  on U6's VCC with its code; R10 / R11 / CP_RST as C.
- **J1 pad map** vs the mirrored PCB export (`work/schematic/rv7/pcb/j1_zoom.png`): seen from the bottom the inner row
  reads 9 7 5 3 1, the edge row 10 8 6 4 2, the silk dot right of pad 1, U2 to the right, H3 to the left: exactly the
  map; names = the PCB nets; caption "Bottom side, lower edge, between U2 and H3" and "Oval lands 0.63 x 0.45 mm"
  (24.8 x 17.75 mil) right.
- **Overview**: every power-tree line agrees with `nets.yaml` (VBUS J2.1 / J6.1 / J1.7, VIN, VDD, VIN_A, +2V8 incl.
  R28 / R2 / TP9, VDDA / VSSA, USB0 rails, CAM_VCC2 / 14 / 16 with TP3 / TP2 / TP1, CAM_VBIAS, cable ground J2.5 /
  J6.5 -> L4); Mechanical: H1-H5 plated (no net), H6-H13 NPTH, FID1-3 top / FID4-6 bottom, J3-J5 / J7-J9 bottom GND
  lands (J8 the tinned one): all as the parts files.
- **Values and codes**: all 92 parts placed; every shown Value / MPN equals its parts file (`cmp_mpn.py`: 92 ok).
- **Notes**: all <= 100 characters; boot note vs Table 5 (no row with P2_9 and P2_8 HIGH) right; VDD 2.28 V is inside
  the LPC4330's 2.2-3.6 V VDD(IO) / VDD(REG) range (Table 10).

## Findings

| id | Sheet, zone, refs | Severity | Rule | What is wrong | What to do |
|---|---|---|---|---|---|
| rv7-1 | Camera D1-D2 (note at [1000, 7600]); U2E A10 / J2 / J4, A8 / J1, F5 / K4 | **major** | 7.2 | The note "U2 is the SPI master (SSP0): P3_0 = SCK, P1_2 = MOSI, P1_1 = MISO; nSS from GPIO P2_13" states as fact which ball drives nSS, but the board puts nSS on THREE balls (A10 P2_13 = GPIO1[13], J2 P1_4 = GPIO0[11] / SSP1_MOSI, J4 P1_5 = GPIO1[8] / SSP1_SSEL; datasheet Table 3), and SSP0's own SSEL (P1_0, H1) goes only to P2_9. Which one firmware drives is in neither the datasheet nor the copper (the "A10" came from A's study, `Sensor_Die_18L` source). A firmware reader would take P2_13 as known. The parallel balls on SCLK (P1_3 = SSP1_MISO) and ARESET_N (P2_2 + P1_6) have no note either. Crop `work/schematic/rv7/rv7-1.png` | xb (`B/decisions/schematic/sheets/camera.yaml` texts): reword to the datasheet facts, e.g. "SPI master U2 (SSP0): P3_0 = SCK, P1_2 = MOSI, P1_1 = MISO; nSS by GPIO (P2_13, P1_4 or P1_5)" (93). Optional second line "As built: balls in parallel: SCLK = P3_0 + P1_3; nSS = P2_13 + P1_4 + P1_5; ARESET_N = P2_2 + P1_6" (98): then frame 200 mil taller (size [9800, 7000]) and the notes at y 7200 / 7400 / 7600 / 7800 (the template ids `note_die` / `note_bias` stay where they are, the two board lines go under them) |
| rv7-2 | Power A7-A8, TP9 (`ldo_main`, B's placement) | minor | 6.9, 2.4 | TP9 hangs at the end of a 1300 mil +2V8 extension past the +2V8 name that carries nothing else (C's C7 22 uF sits on it on C; B has no C7 there, A / D omit TP9). At 1x it reads as an unfinished rail. Crop `work/schematic/rv7/rv7-2.png` | xp (`B/.../power.yaml`): `omit: [T_C7, T_TP9]` (omitting T_TP9 drops the extension, template header) and draw TP9 board-own on a 200 mil stub near the source: wire [[13700, 1500], [14000, 1500], [14000, 1300]], TP9 at [14000, 1300] `hide: [Value]` (300 mil right of the +2V8 symbol). Or leave it, as xp argued (low value) |

Counts: **error 0, major 1, minor 1.**

## Seen and accepted (not counted)

- USB A1-B2: J6 turned 180 (pins 5 .. 1 top to bottom, against 6.6's "1 at the top") and its 1700 mil wire to VBUS
  (4.2): xu's documented trade-off; the nesting has no crossing and the numbers are printed. Fine at 1x.
- Camera A2-B3: die18's rail PWR_FLAGs point up between the 2.2 uF cap and the TP (C's die23 hangs them down): xb's
  documented reason (CLK0 passes under rail C); reads cleanly.
- Camera C1: second local labels CAM_ARESET_N / CAM_SCT_NSS at K4 / J4 instead of a join at the unit (6.5): the second
  ball sits 11 rows away, a wire would cross the unit's lines (5.1).
- Camera B2: CLK0 runs at C5's plate height and turns down 300 mil left of C5's body: clear at 1x.
- MCU C4: the S25FL032P's overbars (W#, HOLD#) render between rows, so "SO" / "W/ACC" look underlined: KiCad's overbar
  at 100 mil pitch (C's W25Q32JV symbol does the same); readable.

## What is good

B reads as C's sister throughout: the same five pages, the same block frames in the same places, buck and LDO as TI
draws them, the crystal with its load caps, debug lines straight from U2B to J1 with R3 beside it and the board's own
pad map next to it, the flash face to face with U2C, cable -> ESD -> PHY with MFi below. The new die block is the best
page of the board: the SPI group and ARESET_N climb in a clean staircase with no crossing onto die rows chosen on U2's
empty / no-connect rows, the three rails fan out of R2 and nest into the die without a crossing, decoupling small cap
nearest the die, and the land-17 bias reads like a textbook diode-connected reference (R28 from the rail, C28 to
ground, Q1 emitter up). J6 joins J2's nets without a crossing, C18 now sits where the PCB has it. Lint 0, ERC 5 all
accepted, every code shown is the part's own, every note checked against its datasheet.

## Questions for the user

None new. xu's question stays open (Overview B8-C8, crop `work/schematic/rv7/z_ov_mech.png`): what do the six bare GND
contact lands J3-J5, J7-J9 on the bottom touch (housing, shield springs)? If known, one Mechanical note can say so.
