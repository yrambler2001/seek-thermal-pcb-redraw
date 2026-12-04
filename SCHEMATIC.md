# The schematic for all nine boards (started 2026-12-04)

Boards A, B, C, D and the five sensor boards (S206_full, S206_half, S304_full, S304_half, S304_full_27) are drawn
(steps 1-9 done; `README.md`, `<board>/README.md`, `SENSORS.md`). This stage draws their schematics from the PCBs
(PCB -> schematic), with the same principle: agents decide every element in YAML decision files, scripts draw,
checks and independent reviewers verify.

The user's order (2026-12-01, SENSORS.md 1a): the sensor boards first, then the schematic for all nine boards with
one method. The split relation (SENSORS.md): a sensor board + A (or + D) is a split variant of the complete board
B or C (206 = split of B, 304 = split of C; S304_full_27 pairs with D, the other four with A).

## Method research (2026-12-04)

Two agents ran before the method page:
- `si`: inventory of the nine boards (parts, symbols needed, pin-name sources, blocks, split relation) ->
  `schematic/reviews/inventory.md`;
- `sp`: probe: can scripts write KiCad 10 schematics that KiCad's own check (schematic parity in DRC) finds equal
  to our PCBs; style samples -> `schematic/reviews/probe.md`, sample pictures in `work/schematic_probe/samples/`.

### What the research found

- **The check works.** `kicad-cli pcb drc --schematic-parity` (headless, with `<B>.kicad_sch` beside
  `<B>.kicad_pro` / `<B>.kicad_pcb`) matches parts **by reference** (footprint paths are not used) and compares
  the footprint ID, value, DNP / BOM / position flags, every symbol field and every pad's net. The probe planted 8
  kinds of fault (wrong net, missing / extra part, wrong footprint ID, wrong value, renamed ref, a pin without a
  pad, DNP mismatch): all caught. A second check, the exported netlist vs `nets.yaml`, found 0 differences on the
  good schematic and every net fault.
- **Board A complete** (probe, labels style, one A3 sheet, 49 parts): ERC 0; parity left only two known kinds:
  23 pads without a net (KiCad names the schematic pin `unconnected-(...)`: filter) and 5 MPN fields missing on
  the PCB footprints (the build must write the schematic's fields onto the footprints).
- **KiCad 10 format quirks** (probe.md section 1): nets must be named by GLOBAL labels or power symbols (local
  labels name nets `/NAME`: 167 parity conflicts); a wire end on the middle of another wire needs a junction;
  derived stock symbols must be flattened; unit sub-symbols are named `<name>_<unit>_<style>` (a wrong name =
  "Failed to load schematic" with no detail); fields turn with the symbol; `#PWR` refs unique across sheets;
  `sch erc` exits 0 even with violations (read the JSON).
- **Symbols** (inventory.md section 2): all but 11 parts have a KiCad symbol with our pin numbers;
  `MCU_NXP_LPC:LPC433xxET100` carries the LPC4330FET100's names on all 100 balls. New / renumbered: TPS62590,
  LP5907 X2SON, MFI337, MFI343, FSUSB42 UMLP, ECMF02-4CMX8, the 4-line arrays, the 18- and 23-land dies, CX60,
  the 14-pad FPC. Stock symbols need a pin-number check against our lands (W25Q32JVZP has a 9th EP pin, LP5907MFX
  is SOT-23 numbering).
- **Repeated circuits**: processor + supply + flash + debug on A-D; the 18-land die block on B + 206; the 23-land
  die block on C + 304; the sensor LDO on four sensor boards. Composites clash on 10-16 refs per pair.
- **Cost** (probe's estimate): labels style ~1.5-3 h agent time per main board, ~1 h per sensor board; wires
  everywhere ~35-50 h for all nine; mixed about half of that.

## Status

| Stop | What | State |
|---|---|---|
| M | Method page answered | page written 2026-12-04, waiting for the user |

**Resume here (2026-12-04)**: method research done (si, sp; reports in `schematic/reviews/`); the method page
`out/review_schematic/method_choices.html` (8 questions, generator in the session scratchpad `sch/choices_m.py`)
waits for the user's answers. Sample pictures: `work/schematic/method/` (copies of the probe's
`work/schematic_probe/samples/`).
