# Board A schematic, phase 2: senior-designer review rv5 (all five pages), 2026-12-04

Reviewer rv5 (brief SCH2_review, section rv5). Checked the integrated build `work/A/schematic/int/` (`A.kicad_sch` + 4
sub-sheets), the check log `work/schematic/orch/sc2_check_A.log`, the pages `work/schematic/sc2int/A_int-1..5.png`
at 100 % and 300 / 600 dpi crops of `A_int.pdf`, against `A/decisions/nets.yaml`, `A/decisions/parts.yaml`, A's
footprint `J1_USER_2x5_P50`, the PCB `out/A/A.kicad_pcb` (copied, top layers exported to
`work/schematic/rv5/pcb/A_top.pdf`), the datasheets (LPC4350/30/20/10 Rev 4.6 Table 3 / 4 / 5, W25Q32JV, TDK MLF1005),
the connector table in `SENSORS.md`, board C's finished pages (`out/review_sch_C/C_schematic.pdf`, rendered to
`work/schematic/rv5/C-1..5.png`) and D's page 5. Nothing in the decisions, templates or tools was changed. Helpers
(`work/schematic/rv5/`): `crop.sh` (page mil -> pdftoppm crop), `cmp_parts.py` (shown Value / MPN vs the parts file;
it reads `fields_A.txt`, made with rv4's `fields.py`); rv4's `near.py` / `frames.py` run on A.

Not reported again (decided): the label pairs U2E -> J3 (all global, 5.1 fan-out), net names `/<sheet>/NAME` and
`Net-(...)` (13a), ERC 8 accepted (`erc_accepted.yaml`), U4's stacked "(6 7" (style_sg open point 2), the boot-source
reading of Table 5 accepted on C (rv1-6), the as-built facts kept from C (VBAT open, USB0_VDDA3V3 from +2V8, X1 6 pF,
C1 6.3 V).

## Checked and right

- **Connections**: netlist 67 / 67 PCB nets same pads, 0 split, 0 joined (check log); by eye, every J3 pin against
  `nets.yaml` and the connector table's J1 (sensor) column: odd row 1-15 DATA7 ... DATA0, 17 GND, 19 FRAME, 21 RW,
  23 PCLK; even row 2 GND, **4 VIN_A** (power symbol), **6 FLAG+**, **8 FLAG-**, 10 ARESET_N, 12 MISO, **14 FPA_EN**,
  16 SCT_NSS, 18 MCLK, 20 SCLK, 22 MOSI, 24 GND. U2E side: CLK0 -> R4 -> MCLK, J5 / K4 ARESET_N, J4 / J7 / K7 FRAME,
  H8 / J9 / K10 RW, J8 PCLK, G2 / G1 / K8 / H9 -> L2 8-5 -> 1-4 DATA0-3, G10 / G7 / F5 / G9 -> L5 1-4 -> 8-5 DATA4-7,
  A10 + J2 SCT_NSS, A8 + J1 SCLK, K1 MOSI, K2 -> R2 -> MISO, E8 FPA_EN. Shutter: D8 + R8 (H10) on FLAG+, D9 + R9
  (D10) on FLAG-, C3 across, both global labels shape output at the shutter and at J3.6 / J3.8. Label shapes agree
  pair by pair, and with U2 as the SSP0 master (P3_0 SSP0_SCK, P1_2 SSP0_MOSI, P1_1 SSP0_MISO, datasheet Table 3).
- **Pin names**: the balls used on A but open on C (A10 P2_13, J2 P1_4, A8 P3_0, J1 P1_3, K1 P1_2/BOOT1, K2
  P1_1/BOOT0, E8 P2_10) match Table 3's TFBGA100 column; every no-connect is one of the 22 no-net pads in the
  `nets.yaml` header (U2 A9 B4 B5 B9 C3 C5 D6 E6 E9 E10 F7 F9 G4 G6 H4 H5 H7 J10 K9, X1.2 / X1.4, J2.MP).
- **Values and codes**: all 49 parts placed; every shown Value and MPN equals the parts file (0 differences); U2's code
  once (U2A), J2 / L3 Value = code, no code on H1 / TP7 / J1 as the legend says.
- **Notes**: all <= 100 characters; VDD = 0.6 x (1 + 665k / 237k) = 2.28 V; LP5907 DQN pins (1 OUT, 2 GND, 3 EN,
  4 IN, PAD); A's port-6 ties and open balls; Table 5 (no row with P2_9 and P2_8 HIGH); W25Q32JV VIH; the Overview's
  power tree line by line vs `nets.yaml`; "Pairs with S206_full / S206_half ... S304_full / S304_half" (SENSORS.md:
  "the other four with A"); the LDO's "Off board: VIN_A also feeds the sensor board's own LDO through J3.4".
- **J1 pad map** (MCU A6-B7): matches the PCB. J1 on F.Cu, rot 0, at the right edge beside U2's lower-right corner;
  top view: pad 1 top-left with the silk dot above it, odd pads in the left column, 6 / 8 (GND, thermal spokes on the
  PCB) in the right column; names = the PCB nets; land size 18.5 x 26 mil = 0.47 x 0.66 mm (crop
  `work/schematic/rv5/pcb/A_top_J1-1.png` vs `rv5-3.png`).
- **Style at 1x**: frames 300 mil apart, contents >= 200 mil inside (`frames.py`: only C's known items, J2 / L3 / U1
  texts 155-229 mil); text near-misses only C's accepted four (U4 / U1 codes by their pin numbers, R24 / R26 codes
  59 mil from their own GND); lint 0.

## Findings

| id | Sheet, zone, refs | Severity | Rule | What is wrong | What to do (who / file) | Crop |
|---|---|---|---|---|---|---|
| rv5-1 | Camera C1-C3, note under the camera bus (also D's page 5); MCU D1-D2 (Straps notes) | minor | 7.2 | "As built: MOSI / MISO sit on the boot pins P1_2 / P1_1; the sensor board can set them at reset" tells the reader the sensor board can steer the boot. The MCU page says the opposite: P2_9 and P2_8 are both HIGH, a combination Table 5 does not list, so the boot source is the OTP and P1_2 / P1_1 select nothing. Read side by side, the two notes contradict each other | xa (A and D `camera.yaml` texts): "As built: MOSI / MISO on the boot pins P1_2 / P1_1; no boot effect while P2_9 / P2_8 are HIGH (MCU)" (99 characters) | `work/schematic/rv5/rv5-1.png` |
| rv5-2 | MCU D1-D2, Straps notes 3 and 5 (U2 unit G) | minor | 7.2 | Two notes both say that P2_9 is pulled up inside. Note 3 comes from the template (`mcu_gpio` id `boot3_p1_0`): "As built: P2_9 (BOOT3) joined only to P1_0, both pulled up inside". Note 5 is A's own line: "As built: boot pins P2_8 on VDD, P2_9 pulled up inside: both HIGH; ...". Six lines where five would say it. B and D have the same pair of lines | xm (A `mcu.yaml`; B / D the same): note 5 becomes "As built: boot pins P2_9 (above) and P2_8 (on VDD) both HIGH; P1_2, P1_1 (unit E) to J3" (87 characters) | `work/schematic/rv5/rv5-2.png` |
| rv5-3 | MCU B6-B7, J1 pad map caption | minor | 6.11 | The caption reads "Oval lands 0.47 x 0.66 mm, silk dot at pad 1", but pad 1 is a rounded rectangle (`J1_USER_2x5_P50`: roundrect, r 6 mil; the user's own pin-1 mark). The map draws pad 1 that way, and D's caption names its pad 1 shape ("pad 1 octagonal"). A fixture person reading only the text misses this second pin-1 mark | xm (A `mcu.yaml` caption line 2): "Oval lands 0.47 x 0.66 mm, pad 1 a rounded rectangle; silk dot above pad 1" (74 characters) | `work/schematic/rv5/rv5-3.png` |

Counts: **error 0, major 0, minor 3.**

## Accepted at 1x (not counted)

- Camera: J3.2's GND on a hook up and right, over the VIN_A arrow; J3.17's GND on a 1000 mil wire left past the label
  column; J3's texts centred 300-500 mil above the body. A GND symbol below J3.2 or J3.17 would land on the J3.4 /
  J3.19 wires, and all three read clearly (`work/schematic/rv5/p5_j3.png`). The two facing label columns (U2E's DATA0-7
  against J3's DATA7-0) are about 1000 mil apart with no wire between them, so no row reads as joined
  (`p5_mid.png`).
- The shutter block sits below the camera bus on A and D (on C it is beside it), so J3 stays the rightmost item of the
  flow (2.1). The block itself matches C's, without TH1 / TH2; the empty band left where TH2 was is template space.
- Overview: the Mechanical frame keeps C's size for one hole (H1 on GND, 6.10). Free space, not a fault.
- Power and USB: the same as C's pages, item for item, apart from A's deltas (no TP8 / TP9 / C7, no MFi block, and the
  parts turned where A's pads run the other way). MCU: A's own R3, with VDD on pads 1-4 and the labels in pad order.

## What is good

A reads as one of the family. Pages 2-4 are C's pages with A's deltas cut cleanly: no dangling stub where TP8, TP9,
C7 or the MFi block were, and the turned parts keep C's field places. Every connection is on its PCB net. Every code is
the part's own. The notes are true for A in particular: R1 237k, the port-6 ties, VIN_A also leaving through J3.4. The
camera page solves the one real layout problem well. J3 reverses the data bus, so it gets a label pair per line with
the family names, one label column per side. U2E's lines stay a straight parallel bus through R4, L2 and L5, and the
SSP lines step down together with no crossing. Every J3 pin is named with the name the pair projects need, and supply
pins take power symbols. The J1 pad map is the board's own top view, numbered, named and dotted correctly.

## Questions for the user

1. **L27 is rated 30 mA** (Power A5, crop `work/schematic/rv5/rv5-q1.png`). Your parts list has "L27 IND 2.2UH 30mA
   5% SMD 0402 MLF1005G2R2JT000", and TDK's MLF1005 table gives 2.2 uH, 1.3 ohm max, 30 mA rated. On A, L27 carries
   all of VIN_A: U1's load (flash U5 up to 20 mA in quad read by its datasheet, plus the USB0 analog supply), and also
   the sensor board's own LDO through J3.4. That load can reach or pass 30 mA. a) Keep it as built and print a note
   on Power, e.g. "As built: L27 (TDK MLF1005, 30 mA rated) feeds U1 and, through J3.4, the sensor board's LDO" (91
   characters). b) You know the original part has more current rating (a different marking), so the code changes.
   c) Leave it as it is.
