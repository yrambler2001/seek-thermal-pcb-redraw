# X1 data: the half sensor boards' oscillator, frequency and order code (agent x1a, 2026-12-10)

The user (2026-12-10): "206 half sensor has a 16MHz crystal generator clock, 304 sensor has a 24MHz, can you update
etc, i assume generator is similar to one used elsewhere on these pcbs"; added the same day: "also add info/note to
them (on that generator) that 16MHz is 8FPS, 24MHz is 9FPS". Boards S206_half and S304_half (the only boards with
this X1) and their pair projects. Every build private (`--work x1a*`); baseline before the change `x1a_0`. Not
written: out/, the shared builds work/<B> and work/<B>/variants. Nothing committed.

## 1. Decisions

| Board | X1 Value | MPN (manufacturer) | Sensor frame rate (the user) |
|---|---|---|---|
| S206_half | 16MHz | ECS-2520MV-160-BN-TR (ECS Inc.) | 8 FPS |
| S304_half | 24MHz | ECS-2520MV-240-BN-TR (ECS Inc.) | 9 FPS |

- **Family ECS-2520MV**: this is the family the symbol `Oscillator:ECS-2520MV-xxx-xx` already names, and it meets every
  requirement, so the symbol stays (its pins 1 Tri-State, 2 GND, 3 OUT, 4 VDD are the datasheet's pad connections).
  - Quartz HCMOS XO, 2.5 x 2.0 x 0.8 mm ceramic package with 4 pads.
  - Pin 1 tri-state: active at >= 0.7 Vdd or open. Pin 1 is tied to VDD here, so X1 always runs.
  - Supply 1.6-3.6 V, so 2.8 V is inside the range. Max current at 2.5-3.0 V: 4.5-5.5 mA at 16 MHz, 5.5-6.5 mA at
    24 MHz. That drops at most 0.07 V across R2's 10R line, so CAM_VCC2 stays >= 2.73 V from X1 alone; the die draws through the same 10R line, so the real drop is larger, still well inside 1.6-3.6 V (review x1r, finding 3).
  - Output CMOS, 15 pF load, VOH >= 0.9 Vdd. It runs from CAM_VCC2, the rail of the die it clocks.
  - 16.000 (code 160) and 24.000 MHz (code 240) are both "developed frequencies" in the datasheet.
- **Not Murata**: Murata's timing devices are crystal units, ceramic resonators and TCXOs: no general 2520 CMOS XO (review x1r, finding 1). A-D's
  XRCGB24M000F0L00R0 is a passive 2.0 x 1.6 crystal and cannot drive the die's MCLK alone, so ECS is used instead.
- **Grade BN** (+-50 ppm all-inclusive, -40..+85 C): the stability covers initial tolerance, temperature, supply, load,
  reflow and aging, and it is the datasheet's characterised row. A sensor clock that sets the frame rate needs nothing
  tighter, and the industrial range covers the camera. Both codes are in stock.
- **Lifecycle / stock** (DigiKey, 2026-12-10): both codes are **Active**, lead time 19 weeks.
  - ECS-2520MV-160-BN-TR: 1,826 in stock.
  - ECS-2520MV-240-BN-TR: 65,602 in stock. DigiKey gives the height as 0.90 mm max.
  - Mouser could not be checked: the site did not answer from here.
- **Datasheet field**: `https://ecsxtal.com/store/pdf/ECS-2520MV.pdf`, ECS's own PDF (Rev. 2026). Opened directly it
  gives HTTP 200, application/pdf, with no redirect and no Referer needed. The `www.` form works too.
- **FPS fact**: the parts files have no visible-note field that reaches the PCB and the BOM, so the FPS is in the
  `description`. That is the PCB footprint's Description and the BOM's Description column, for example "Oscillator
  16 MHz CMOS, 1.6-3.6 V, 50 ppm, 2.5 x 2.0 mm, 4 pads; the sensor runs at 8 FPS". It is also visible as a note on
  each Sensor sheet and on each root sheet.

## 2. Land check (report only; the lands stay as drawn, no copper change)

Sources: ECS-2520MV datasheet, Figure 1 (bottom view) and Figure 2 (suggested land). Distances in mm from the part's
centre, one quadrant; x is along the 2.5 mm side, which is also our columns' axis.
- Terminals: 0.78 x 0.68 at the corners, measured to the body edge. The inner edges are 0.95 / 0.65 apart, so each
  terminal spans x 0.475-1.255 and y 0.325-1.005, centre (0.865, 0.665).
- The figure draws the flat (hatched) area about 0.1 mm inside the body edges. That is undimensioned and scales to
  about 0.68 x 0.58.
- ECS's suggested land: 0.9 x 0.8, gaps 0.95 / 0.65, so x 0.475-1.375 and y 0.325-1.125, outer span 2.75 x 2.25.

Our land type `XO_4P_2.5x2.0_S`: 21.7 x 28.9 mil (0.551 x 0.734 mm) at +-35.5 / +-23.5 mil (+-0.902 / +-0.597 mm),
so each land spans x 0.626-1.177 and y 0.230-0.964, outer box 2.355 x 1.928 mm.

| Quantity | Drawn | ECS terminal | ECS land | Drawn minus ECS land |
|---|---|---|---|---|
| Size along x (2.5 side) | 0.551 (21.7 mil) | 0.78 | 0.90 | -0.349 (-13.7 mil) |
| Size along y | 0.734 (28.9 mil) | 0.68 | 0.80 | -0.066 (-2.6 mil) |
| Inner gap x / y | 1.252 / 0.460 | 0.95 / 0.65 | 0.95 / 0.65 | +0.302 / -0.190 |
| Outer span x / y | 2.355 / 1.928 | 2.51 / 2.01 (body 2.5 / 2.0) | 2.75 / 2.25 | -0.395 / -0.322 (-15.6 / -12.7 mil) |
| Centre x / y | 0.902 / 0.597 | 0.865 / 0.665 | 0.925 / 0.725 | -0.023 / -0.128 |
| Terminal on land (nominal) | 0.551 x 0.639 = 0.352 mm^2: 66 % of the terminal, 87 % of the land | | | |
| Toe (land end beyond the body edge) x / y | -0.073 / -0.036 (inside the body) | | +0.125 / +0.125 | |

**Verdict: fits as a bottom-terminated joint, with no toe-fillet room.**
- Every terminal sits on its own land. In x the whole land width is under the terminal, in y 0.64 of its 0.68. The
  land centres are 0.037 / 0.068 mm from the terminal centres, well within reflow self-centring.
- Tolerance corners (body +-0.1): the overlap never drops below 0.551 x 0.630. The toe is -0.12..-0.02 in x and
  -0.09..+0.01 in y, so the lands end at or inside the body edge in every case.
- No bridging: the lands of pins 1 and 4 (and of 2 and 3) are 0.46 mm apart. The land runs 0.095 mm inward past the
  terminal's inner edge, under the body.
- The drawn lands are the original board's, measured from the photos and X-ray, and its can sat on them. So the joint
  forms under the part as on a QFN; no visible fillet. Unchanged, as the brief says. ECS's own land would add about
  0.2 mm per side; that is the user's call.

## 3. 3D model

KiCad 10 has a footprint `Oscillator_SMD_ECS_2520MV-xxx-xx-4Pin_2.5x2.0mm` that names a model
`Oscillator_SMD_ECS_2520MV-xxx-xx-4Pin_2.5x2.0mm.step`, but that file is not in
`share/kicad/3dmodels/Oscillator.3dshapes`. The only 2520 oscillator model there is SG210. So the
**SG210 model stays**:
- It is 2.5 x 2.0 x 0.8 mm, against ECS-2520MV's 2.5 +-0.1 x 2.0 +-0.1 x 0.8 +-0.1 mm: the same nominal size.
- It is unchanged, so no new GLB check was needed (m8s's check stands).
- One dated sentence was added to the model note in `sensors_common/footprints/XO_4P_2.5x2.0_S.yaml`. The note is not
  written into the PCB.

## 4. Data changes

| File | Change |
|---|---|
| schematic/rename/S206_half_x1.yaml, S304_half_x1.yaml | new maps (header: the user's word, date, choice): value, mpn, manufacturer, datasheet, description |
| S206_half / S304_half decisions/parts/bottom.yaml | `rename.py <B> --parts <map>`: dry run, then applied (5 values on 1 line each; reload: as planned, 0 problems). X1's `note`: one dated sentence appended (the user's word incl. the FPS, the code, lands / model unchanged) |
| S206_half / S304_half decisions/schematic/sheets/sensor.yaml | "To be supplied: X1 frequency" replaced in place (S206_half [5300, 6250], S304_half [4000, 6000]) by "X1 = 16 MHz (the user's word): the sensor runs at 8 FPS" / "X1 = 24 MHz ...: 9 FPS"; `note_freq` dropped from the mclk_osc `omit` lists |
| S206_half / S304_half decisions/schematic/sheets/root.yaml | "No code: ..." without X1; the line "X1: frequency unknown (Value ?MHz), to be supplied." -> "X1: 16 MHz, the sensor at 8 FPS (the user's word); the order code is the designer's choice of a 2520 XO." (24 MHz / 9 FPS on S304_half); same place, frames unchanged |
| schematic_common/templates/mclk_osc.yaml | `note_freq` text removed; header comments and description: the frequency per board (parts files), each Sensor sheet writes its own frequency / FPS note. No drawn item moved |
| S206_half / S304_half decisions/schematic/symbols.yaml | X1 comment: "frequency unknown" -> the code + frequency (2026-12-10) |
| S206_half / S304_half decisions/fab.yaml | assembly note: X1 "frequency not read: to be supplied ... by package and marking" -> by its order code (frequency, FPS, the designer's choice) |
| sensors_common/footprints/XO_4P_2.5x2.0_S.yaml | model note: one dated sentence (section 3); model file, lands unchanged |
| S206_half/README.md, S304_half/README.md | one dated line "X1 since 2026-12-10" (frequency, FPS, code) |

Left as history: reviews/*.md, the old rename maps, DRAFTING.md's general `?MHz` example, and older notes and
READMEs (step-3 "open points").

Field placement: the MPN now prints one line under X1's Value, right-aligned with it. This is the template's
`field_at` and nothing was moved. On S206_half it sits at y 3600, x about 2000-3000; on S304_half at y 4900. On both
it collides with nothing (lint 0; crops).

## 5. Checks (private builds)

| Check | S206_half | S304_half |
|---|---|---|
| `draw.py <B> --work x1a --drc` | DRC 0 / 0 (1 excluded as decided) | DRC 0 / 0 |
| `--variant jlcpcb --work x1a_jlcpcb`, `--variant pcbway --work x1a_pcbway` (--drc) | 0 / 0 (1 excl.) each | 0 / 0 each |
| samecopper work/<B> vs drafts/x1a; variants/jlcpcb vs x1a_jlcpcb; variants/pcbway vs x1a_pcbway; x1a_0 vs x1a | IDENTICAL x 4. Only change: X1's value and fields. Fills within 0.073 mil | IDENTICAL x 4, same. Fills within 0.073 mil |
| X1 footprint fields (drafts/x1a PCB) | Value 16MHz, MPN ECS-2520MV-160-BN-TR, Manufacturer ECS Inc., Datasheet ECS PDF, Description with "8 FPS"; model SG210 | Value 24MHz, MPN ECS-2520MV-240-BN-TR, ECS Inc., ECS PDF, "9 FPS"; SG210 |
| `sch.py <B> --work x1a --pcb-dir work/<B>/drafts/x1a` | 0 errors, 0 warnings | 0 / 0 |
| `schcheck.py <B> --work x1a` | ERC 14, all accepted, 0 left. Parity 5 known, 0 left. Netlist 35 / 35 same pads. Names 0. Lint 0 problems / 0 style notes (346 texts; x1a_0 345: + the MPN) | ERC 2, all accepted, 0 left. Parity 3 known, 0 left. 42 / 42. Names 0. Lint 0 / 0 (388; x1a_0 387) |
| sheets x1a vs x1a_0; x1a_0 vs out/<B> | root + sensor changed, connector / power / flash byte-identical; x1a_0 = out/<B> byte for byte | same |
| netlist x1a vs x1a_0 (kicadxml) | 40 nets identical; only X1's value / MPN / Manufacturer / Datasheet / Description differ | 45 nets identical; only X1's fields |
| BOM (`fab.write_bom`, work/<B>/x1a/<B>_x1a_BOM.csv) | 11 lines; `11,1,X1,16MHz,ECS-2520MV-160-BN-TR,ECS Inc.,,,"Oscillator 16 MHz CMOS, 1.6-3.6 V, 50 ppm, 2.5 x 2.0 mm, 4 pads; the sensor runs at 8 FPS",XO_4P_2.5x2.0_S,bottom` | 11 lines; `11,1,X1,24MHz,ECS-2520MV-240-BN-TR,ECS Inc.,,,"Oscillator 24 MHz ... 9 FPS",XO_4P_2.5x2.0_S,bottom` |
| JLCPCB BOM (`..._BOM_jlcpcb.csv`) | `16MHz ECS-2520MV-160-BN-TR,X1,XO_4P_2.5x2.0_S,` | `24MHz ECS-2520MV-240-BN-TR,X1,XO_4P_2.5x2.0_S,` |
| pair `sch.py --pair <B>+A --work x1a_s206h / x1a_s304h` | 24 mated pairs: 23 by name, 1 contact on the root, 0 problems | 24 by name, 0 problems |
| `schcheck.py --pair ... --dir work/pairs/<w>/<B>_A.kicad_sch` | vs its boards 0 differences, 0 unexplained. Vs B: 78 nets match, 18 known, 0 unexplained. ERC 11 items, 0 left | vs boards 0 / 0 unexplained. Vs C: 89 match, 7 known, 0 unexplained. ERC 10 items, 0 left |
| pair lint (`schcheck.py A --dir <pair> --no-erc --no-parity --no-net`) | 0 / 0 (1222 texts; published 1221) | 0 / 0 (1256; published 1255) |

The other BOM lines are as published. On S206_half the shared rebuild will also add RP's two "Replacement" columns,
empty, because out/S206_half's fab set dates from 2026-12-04, before the RP tools change.

## 6. Pictures (work/<B>/x1a/)

- S206_half:
  - `S206_half_x1a_sensor_X1_block_300dpi.png`: X1 / C11 / R1 with the MPN under the Value.
  - `S206_half_x1a_sensor_X1_notes_300dpi.png`: the frame's bottom notes with "X1 = 16 MHz ... 8 FPS".
- S304_half: `S304_half_x1a_sensor_X1_block_notes_300dpi.png`, the block and its notes in one crop.
- Both boards:
  - `<B>_x1a_root_X1_lines_300dpi.png`: the root's parts-legend and X1 lines.
  - Whole pages at 150 dpi: `<B>_x1a_root_page_150dpi.png`, `<B>_x1a_sensor_page_150dpi.png`.
  - The same views before the change: `*_before_*`.
  - `<B>_x1a_schematic.pdf` (and `_x1a_0_`), plus the logs.

## 7. For the shared rebuild (orchestrator, KiCad closed)

Rebuild S206_half and S304_half: the PCB and both variants, the schematic, schcheck, fab sets (BOM X1 line), gerbcheck
and review pages + PDFs. Then publish the pairs S206_half+A and S304_half+A. The existing
`work/schematic/orch/x1_shared.sh` does exactly this. Copper is identical, so gerbcheck should only confirm.
SCHEMATIC.md's "After the stage" section and the memory are the orchestrator's to update.

One stale item is left untouched because it is out of this brief: S304_half's fab.yaml note still says "L1-L3 (filter
arrays, no MPN read)", from before RP.

After this report (orchestrator, 2026-12-10): the published sheet notes were reworded without "the user's word" (Sensor: "X1 = 16 MHz: the sensor runs at 8 FPS"; Overview: "X1: 16 MHz oscillator, the sensor runs at 8 FPS; order code chosen for the type (2.5 x 2.0 mm XO)."; S304_half the same with 24 MHz / 9 FPS); the pictures in work/<B>/x1a/ show the first wording. Current crops: out/x1_review/.
