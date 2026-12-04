# Boards S206_half and S206_full, phase 3: senior-designer review rv8 (all pages), 2026-12-04

Reviewer rv8 (brief SCH3_review, section rv8). What I checked:
- The integrated builds `work/S206_half/schematic/int/` (5 sheets) and `work/S206_full/schematic/int/` (4 sheets), with
  their check logs `work/schematic/orch/sc3_check_S206_half|S206_full.log`.
- The pages `work/schematic/sc3int/S206_half_int-1..5.png` and `S206_full_int-1..4.png`, looked at at 100 %, plus
  200 / 300 dpi crops of the PDFs.
- The sheet decisions (`<B>/decisions/schematic/`) and the templates placed on these boards (`die18`, `mclk_osc`,
  `p3_plug`, `sensor_ldo`, `sensor_flash`), against both `nets.yaml` files and both parts files.
- A's J3 under the mating rule (`A/decisions/nets.yaml`, A's page 5).
- B's finished pages (`out/review_sch_B/B_schematic.pdf`, rendered as `work/schematic/rv8/B-1..5.png`) and S304_half's
  Sensor page (the sister half board).
- The datasheets: LP5907 Fig 4-2 / Table 4-2 (DQN X2SON), MX25L3233F section 3 (8-USON pinout) and the DC table (VCC
  2.65-3.6 V, ICC2-5 15 mA max). Two parts had no saved datasheet: 74AHC1G32 (checked against its stock KiCad pins)
  and the XO (checked against the stock `ECS-2520MV` pins).

Nothing in the decisions, templates or tools was changed. My helpers are in `work/schematic/rv8/`:
- `crop.sh`: page mil -> pdftoppm crop.
- `stack.py`: puts crops side by side.
- rv7's `fields.py` / `cmp_mpn.py` / `texts.py`, run per board (`fields_<B>.txt`, `cmp_<B>.py`, `texts_<B>.py`).
- rv4's `near.py` / `frames.py`.

Not reported again (decided): X1 `?MHz` and its "To be supplied" note; the 13a names (`/Sensor/CAM_*`,
`/Flash/FLASH_CS_N`, `Net-(TP1-Pad1)`); the ERC accepted items (P3 odd-row labels, U3_4, WP# / HOLD#); P3_7 vs A's
J3.17 GND (SC0a 5a); the documented bends (R3 staggered, the 100 mil rail stubs, the two-column notes, the long P3
supply stubs, FLAG+ / FLAG- labels twice on the Connector sheet).

## Checked and right

- **Connections**: the netlist matches the PCB pad for pad, 0 split, 0 joined, on both boards: S206_half 35 / 35 nets,
  S206_full 32 / 32. I also checked every pin by eye against `nets.yaml`:
  - **R2**: on S206_half, lines 4-5 CAM_VCC16, 3-6 CAM_VCC14, 2-7 CAM_VCC2, 1-8 FLASH_VCC; on S206_full, lines 3-6
    CAM_VCC16, 2-7 CAM_VCC14, 1-8 CAM_VCC2, R2.5 no-connect. Each rail has 2.2uF + 1nF, the 1nF nearest the die.
  - **R3**: line 2-7 SCT_NSS, 3-6 SCLK, 4-5 MOSI, 1-8 MISO, with the P3 side (pins 5-8) on the left.
  - **Die**: lands 12 MCLK, 7 ARESET_N, 8 / 11 / 10 / 9 nSS / SCLK / MOSI / MISO; 1 / 13 / 15 GND; 2 / 14 / 16 VCC;
    land 4 to TP1 (S206_half) or to U3_4 (S206_full); lands 3 / 5 / 6 / 17 / 18 no-connect (no PCB net).
  - **MCLK**: on S206_full, straight from P3.8 to land 12. On S206_half, P3.8 -> R1 (DNP) -> CAM_MCLK. X1 OUT (pad
    3) drives CAM_MCLK; X1 pads 1 and 4 and C11 are on CAM_VCC2.
  - **Flash** (S206_half): U4 pin 1 ARESET_N, pin 2 CAM_SCT_NSS, pin 4 FLASH_CS_N -> U3 CS#. R7 pulls ARESET_N down,
    R6 pulls CAM_SCT_NSS up to FLASH_VCC. U3 SCLK / SI / SO are on CAM_SCLK / MOSI / MISO, WP# / HOLD# / VCC on
    FLASH_VCC, C9 / C10 / C13 on FLASH_VCC.
  - **LDO**: U2 pin 4 IN = VIN_A, 3 EN = FPA_EN with R5 to GND, 1 OUT = +2V8_CAM, 2 GND + PAD 5.
  - **J1** (S206_full, 1-12): GND, VIN_A, FLAG+, FLAG-, ARESET_N, MISO, FPA_EN, SCT_NSS, MCLK, SCLK, MOSI, GND; MP has
    no net and carries a no-connect.
- **Pin names vs datasheets**:
  - LP5907 X2SON: 1 OUT, 2 GND, 3 EN, 4 IN, 5 thermal pad (Table 4-2).
  - MX25L3233F 8-USON: 1 CS#, 2 SO/SIO1, 3 WP#/SIO2, 4 GND, 5 SI/SIO0, 6 SCLK, 7 HOLD#/SIO3, 8 VCC, the same as
    `Memory_Flash:MX25L3233FM2`.
  - 74AHC1G32 (stock): 1 / 2 inputs, 3 GND, 4 output, 5 VCC.
  - XO (stock `ECS-2520MV`): 1 tri-state (OE), 2 GND, 3 OUT, 4 VDD. This is the standard 2520 XO pad-out and agrees
    with the PCB: pads 1 / 4 on CAM_VCC2, 2 on GND, 3 on the clock.
- **Pair join**: every P3 pin is a global label or power symbol with its `nets.yaml` name. Under the mating rule (P3
  even n <-> J3 26 - n, odd n <-> J3 24 - n), all 24 pins equal A's J3 net names except P3.7 = `P3_7` <-> J3.17 GND,
  which is decided and carries its "Not used on this board" note. The mating note and A's J3 code are right; the label
  shapes are consistent with A's J3.
- **Values and codes**: all 29 / 20 parts are placed, and every shown Value / MPN equals the parts file
  (`cmp_<B>.py`: all ok). R3's code is shown once, under R3A. TP / H / TH / die / X1 / R1 carry no code, as the
  legend says.
- **Notes**: every note is true for its board. All are <= 100 characters except the Overview's first line (rv8-3).
  Checked in detail:
  - LDO: "R5 holds EN low", A's J3.14 = P2_10.
  - Flash logic: CS# = ARESET_N OR CAM_SCT_NSS, so U3 is selected only with the die in reset and nSS low, and the
    pull resistors deselect it when P3 floats.
  - FLASH_VCC: 2.8 V - 10R x 15 mA = 2.65 V = the MX25L3233F VCC minimum.
  - The inferred land 15 / X1-C11 joins (`nets.yaml` S2 3a / 4b). Land 15 is seen on S206_full, so it carries no
    "Inferred:" note there.
  - The power-tree lines (R2 line 1-8 -> FLASH_VCC; J1.2 on VIN_A).
  - The Mechanical lines: S206_half H1 plated on GND, H2 NPTH; S206_full H1-H3 on GND; outlines 18.55 x 16.41 and
    18.50 x 16.43 mm; 4 layers, 1.0 mm.
- **Blocks vs B / C**:
  - `die18` reads like B's Camera page: the same rails, cap rows, flags up between the caps, GND comb and die note,
    without B's TPs and bias (board reasons).
  - `sensor_ldo` has the look of B / C's `ldo_main`: the same rail height, input cap left, output cap right, the
    rail named on a stub up where U2 makes it, GND / PAD joined, and the same "fixed 2.8 V; PAD tied to GND" wording.
  - The two sister Sensor pages share columns and line levels. The differences have board reasons: the oscillator,
    the global CAM_* labels for the flash, R2's line order, and land 4's probe.

## Findings

| id | Board, sheet, zone, refs | Severity | Rule | What is wrong | What to do (who / file) | Crop |
|---|---|---|---|---|---|---|
| rv8-1 | S206_half Sensor C5 (U5.17); S206_full Sensor C4 (U3.17) | **major** | 7.2 | **Land 17 is left open without a word.** The die's land 17 is named **VBIAS** in the symbol and drawn with a no-connect on both 206 boards. B, the board these "split", feeds the same land from Q1 + R28 + C28 (CAM_VBIAS, about 0.6 V). The fact itself is right: S206_full's README says land 17 "has no trace here", and S206_half has no net on U5.17 either. But a reader who compares the page with B, or simply sees a bias input left open, will stop and ask whether the redraw dropped something. That is exactly what an "As built:" note is for: a fact of the original that looks odd and is kept. The UNK lands need nothing; this one has a function name. | ys1 (`S206_half/.../sensor.yaml`, `S206_full/.../sensor.yaml` texts): add "As built: land 17 (VBIAS; biased by Q1 on board B) has no trace on this board: open" (83 characters). Place it at [5300, 5850] on S206_half, above the right note column: the CAM_MISO drop ends near x 5450 at y 5600 and the die's GND sits at x 9400+, so the spot is clear. On S206_full, place it at [1200, 5850]: R3A's code sits at y ~5700, 150 mil above. | `work/schematic/rv8/rv8-1.png` (S206_half, S206_full, B side by side) |
| rv8-2 | S206_half Flash A2-B2 (R7, R6) and B4 (C9); template `sensor_flash`, so S304_half gets the same | minor | 2.4, 3.7 | **Three texts almost sit on wires** (the lint only finds overlaps): R7's Reference is 19 mil under the ARESET_N line, R6's code is 24 mil over the CAM_SCT_NSS line, and C9's Reference is 19 mil under U3's FLASH_VCC rail. The cause is the same each time: these parts' pins sit directly on the line, so their centred texts touch it. The die18 / sensor_ldo caps and R5 hang on 150 mil stubs instead (3.7). At 1x the three texts read as underlined or struck. | yf (`sensor_flash.yaml`, local mil): (1) R7 at [1600, 1750], on a 100 mil stub [1600, 1500] -> [1600, 1600] from the reset line. (2) Move the select line down to y 2800: the CAM_SCT_NSS label, the T at R6, and U4.2's run at x 2500 ending there. SCLK stays at 3000, 200 mil below. (3) R6 at [1600, 2550], on a 100 mil stub [1600, 2700] -> [1600, 2800]. R7's GND and R6's FLASH_VCC texts stay about 160 mil apart, as now. (4) C9 / C10 at y 2700 (C9 [6300, 2700], C10 [7500, 2700]) on 150 mil stubs from the rail at 2400; the rail becomes [5100, 2400] -> [7500, 2400] and keeps C9's T. Re-check S304_half (turned R6, no C9). | `work/schematic/rv8/rv8-2.png` |
| rv8-3 | S206_half Overview B1-B3, S206_full Overview B1-B3, Board frame, line 1 | minor | 7.2 | **The first line breaks the length rule.** "Sensor board: bare 18-land image-sensor die ... shutter TH1 / TH2" is 102 characters, over the 100-character limit. On S206_half it also ends in ";" and the sentence carries on into a second line ("the die's own clock oscillator X1; ..."), although each note should be one line. Small related point: the Sheets contents lines name R2 differently on the sisters ("Die U5, R2, series array R3, clock X1" vs "Die U3, rail array R2, series array R3"). | yp (`root.yaml` of both boards): line 1 becomes "Sensor board: bare 18-land sensor die U5 (wire-bonded, part unknown), LDO U2, shutter TH1 / TH2." (96; U3 on S206_full). On S206_half, line 2 becomes "Also on board: the die's own clock oscillator X1; SPI flash U3 with OR gate U4." (79). Optionally use "rail array R2" on both contents lines. | `work/schematic/rv8/rv8-3.png` |
| rv8-4 | S206_half Overview C1-C3 (Parts line) + Sensor C1-C2 (R3A-R3D); S206_full the same | minor | 2.7, 7.3 | **R3's single order code is not explained.** R3's code prints once, under R3A; R3B / R3C / R3D show only "100R". The parts legend reads "Parts: Reference, Value and order code (MPN). No code: ...", and R3 is not in that list, so a reader at R3B looks for a code that is not there. B's Overview says the same kind of thing for U2: "Order code printed once: U2's under U2A (Power); ...". | yp (`root.yaml`): add "Order code printed once: R3's under R3A (Sensor)." (49) after the Parts line. On S206_half that is y 6400, with the X1 line moving to 6600 and the Board frame to size [5950, 3400] (bottom 6800, left of the title block). On S206_full it is y 6200, with the Board frame [5950, 3000]. | `work/schematic/rv8/rv8-4.png` |
| rv8-5 | S206_half / S206_full, every page's title block | minor | 1.2 | **The title has no "Board" prefix.** The title reads "S206_half: sensor board, oscillator and flash" / "S206_full: sensor board, 18-land die". Rule 1.2 and A-D use "Board <B>: <what it is>" ("Board B: camera main board with on-board sensor"). The sub-sheet titles inherit the form. | orchestrator (`<B>/decisions/schematic/schematic.yaml` `title`): "Board S206_half: sensor board, oscillator and flash" / "Board S206_full: sensor board, 18-land die". This is family-wide: rv10 compares the five title blocks. | - |

Counts: **error 0, major 1, minor 4.**

## Seen and accepted (not counted)

- **FLASH_VCC points down** (S206_half Sensor B3; S304_half the same). The symbol at R2.8 points down, against rule
  2.2's "supply symbols point up". R2's line 1-8 is the bottom output once the rails keep B's order (VCC16 on top), so
  an upward symbol would sit on R2's body or on line 2-7's wire. The die18 header documents it, and the sister half
  board draws it the same way. Reads clearly at 1x.
- **X1's pin names overlap** (Sensor B2). The stock `ECS-2520MV` body has "Tri-State" crossed by the vertical "VDD" /
  "GND" pin names (ys1 noted it). It is the stock symbol's look and stays legible.
- **R2's code is close to the frame line** (S206_full Sensor A1). The code "EXB-28V100JX" is 133 mil from the left
  frame line, and TP1's Reference is 171 mil from the right line on S206_half (rule 1.3 asks for 200). At 1x they do
  not touch. If a fix round touches S206_full's R2 anyway, put its texts under R2 as B's template does: Reference /
  Value at [1800, 2650] / [1800, 2750], the area below the comb is free.
- **Accepted near-misses**, the same as C's accepted ones: U2's code beside pin numbers 1 / 4 (39-54 mil) and R5's code
  59 mil from its own GND. R3's unit references sit 38 mil from their own pin numbers; that is the split symbol's own
  geometry.
- **Flash note** (Flash C1): "Inferred: U3 holds the sensor's calibration data ..." is a guess at the purpose, not a
  join (rule 7.2 lists "Inferred:" for joins). It is clearly marked and tells the reader why a flash sits on a
  sensor board. Kept.
- **WP# overbar**: on U3 it renders between rows, so "SO" looks overlined. This is KiCad's stock overbar, as B's
  S25FL032P.

## What is good

Both boards read as the A-side half of B, and the split is easy to follow:
- **Connector page**: P3 is A's J3 turned over, with the same label names in the same groups. The mating note is
  right, and the unused odd row keeps its table names with one clear note. On S206_full, J1's twelve pins repeat P3's
  names, so the cable option is obvious at a glance.
- **Power page**: the LDO is the datasheet's application circuit, drawn the way B / C draw `ldo_main`.
- **Sensor page**: B's die block arrives intact. The three rails fan out of R2 with their caps (1nF nearest the die)
  and flags, and the GND comb and die note are the same.
  - The SPI lines come from P3's label column through R3, one unit per line, and funnel into the die with no
    crossing.
  - On S206_half the oscillator drops cleanly onto the clock line beside the unfitted R1. Its note says exactly what
    the board does.
- **Flash page** (S206_half): reads left to right like a datasheet figure. The OR gate's inputs come with their pull
  resistors, CS# runs to the flash, the SPI runs straight across, and the decoupling sits on each rail. The notes give
  the gate's logic and the 2.65 V margin with real datasheet numbers.

Every connection matches the PCB, every code is the part's own, and lint and ERC are at 0. The one real gap is the
unexplained open VBIAS land (rv8-1).

## Questions for the user

None new. rv8-1 needs no answer from you: the PCB shows land 17 has no trace, and the fix is only a note.
