# seek-thermal-pcb-redraw

KiCad 10 redraws of nine printed circuit boards from Seek Thermal thermal cameras: four camera (main) boards and
five sensor boards. Each board was redrawn from photographs of the original, layer by layer, so the copper, outline,
holes, solder mask, silkscreen and netlist follow the original as closely as the photos allow.

> **Not affiliated with Seek Thermal.** This project is not affiliated with, endorsed by or sponsored by
> Seek Thermal, Inc. "Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic" and other product names are
> trademarks of their owners and are used here only to say which boards these redraws describe. The original board
> designs are Seek Thermal's; the redraws are published for documentation, repair and interoperability.

## The boards

Camera boards (6 copper layers, NXP LPC4330 in TFBGA-100):

| Board | Silkscreen marking | Notes |
|---|---|---|
| `Mosaic_PCB604_REV_B` | PCB604 Rev B | main board, used with four of the sensor boards below |
| `Compact_PN_297_REV_2` | PN 297, Rev 2 | Seek Compact; the image sensor die sits on the board itself |
| `Compact_Pro_PN_714_REV_D` | PN 714, Rev D | Seek CompactPRO; the image sensor die sits on the board itself |
| `Nano_PCB5070_REV_8` | PCB5070 REV8 | main board, used with `S304_Nano_27FPS` |

Sensor boards (likely 4 copper layers: only the two outer layers could be photographed, the inner ones are inferred
from X-rays; about 17-21 mm a side: the bare sensor die and a coil shutter on one side, the board-to-board connector
and support parts on the other):

| Board | Marking | Used with |
|---|---|---|
| `S206_32FPS` | PCB2433 REV3 | `Mosaic_PCB604_REV_B` |
| `S206_8FPS` | PCB1830 REV2 | `Mosaic_PCB604_REV_B` |
| `S304_18FPS` | PCB2436 REV3 | `Mosaic_PCB604_REV_B` |
| `S304_9FPS` | PCB1887 REV3 | `Mosaic_PCB604_REV_B` |
| `S304_Nano_27FPS` | PCB5103 REV1 | `Nano_PCB5070_REV_8` |

The five sensor + main board combinations also have combined "pair" schematics. Every board carries a small white
silkscreen mark "yrambler2001 2026" (the author's mark; the original boards do not have it).

## What is where

| Folder | What |
|---|---|
| `pcb/<board>/` | each board's source: the design decisions in YAML (`decisions/`), the photo inputs list, the board's README (for `Mosaic_PCB604_REV_B`: `docs/METHOD.md`) and review reports, its 3D models |
| `photo/<board>/` | the photos the redraw was traced from, one file per KiCad layer (`F.Cu.avif`, `In1.Cu.avif`, ..., `B.Mask.avif`; the sensor boards' X-rays as `In1.Cu` / `In2.Cu` and `X-ray 2 global`, `X-ray 3 global + detail`, `X-ray 4 detail`), cropped to the board, with `photos.yaml` giving the crop and scale |
| `schematic/`, `schematic_common/` | schematic decisions, pair maps, templates and the review reports |
| `tools/` | the Python scripts that turn the decisions into KiCad projects and check them |
| `docs/` | the method and working log (`docs/METHOD.md`, also the full record of `Mosaic_PCB604_REV_B`), the rules the drafting agents followed (`docs/DRAFTING.md`), the sensor boards (`docs/SENSORS.md`), the schematic stage (`docs/SCHEMATIC.md`), the firmware cross-check (`docs/FIRMWARE.md`) |
| `datasheets/INDEX.md` | the parts' datasheets: where each one comes from (the PDFs themselves are not included) |

## Getting the KiCad files

The built KiCad projects are not committed; download them from this repository's **Releases**. A release zip holds:

- `camera/<model>/<model REV>/` and `sensor/<board>/`: each board's KiCad project (PCB, schematic, footprints,
  3D models), two fab variants (`jlcpcb/`, `pcbway/`: the same board adjusted to those fabs' minimum widths),
  `fab/<set>/` (fab drawing, BOM and placement; Gerber / drill zips per surface finish), `boardview/` (`.brd` +
  IPC-D-356 + a viewer page) and the schematic as PDF;
- `pairs/<sensor> + <main>/`: the pair schematics;
- `photo/<board>/`: the photos as in this repository, at a smaller size.

Open the `.kicad_pro` files with [KiCad](https://www.kicad.org/) **10.0.x**. Folder names contain spaces: quote them
in command lines. All 3D models are included: the sensor dies, the shutter and the connectors / filters / bead
arrays are the author's own models, drawn from the parts' datasheets.

## Rebuilding from the decisions

Every element of each board is written down in YAML under `pcb/<board>/decisions/`; the scripts in `tools/` turn
those files into the KiCad projects without deciding anything themselves.

Requirements: Windows, KiCad 10.0.x (default folder `C:\Program Files\KiCad\10.0`, or set `KICAD_DIR`), Python 3.11+
with `pip install -r requirements.txt`.

```
python tools/draw.py Mosaic_PCB604_REV_B --drc --no-photos                    # PCB + DRC
python tools/draw.py Mosaic_PCB604_REV_B --variant jlcpcb --drc --no-photos   # a fab variant
python tools/sch.py Mosaic_PCB604_REV_B                                       # schematic
python tools/fab.py Mosaic_PCB604_REV_B --set faithful                        # Gerbers, drill, BOM, placement, drawing, STEP
python tools/boardview.py Mosaic_PCB604_REV_B --check                         # boardview
python tools/sch.py --pair S206_32FPS+Mosaic_PCB604_REV_B --publish           # a pair schematic
```

The results go to `output/` (or `PCB_OUTPUT_ROOT`). Keep the clone's path short (e.g. `C:\src\<repo>`): KiCad fails
without a message when a footprint's file path nears Windows' 260-character limit. Pass `--no-photos`: the tools'
photo layers and the photo-based checks read the original full-resolution photo sets, which are not in the
repository (the `photo/` copies are for viewing).

## How the redraw was made

- The original boards were photographed under a microscope, then ground down layer by layer to expose each inner
  copper layer; the photo sets were stitched and aligned. The sensor boards were also X-rayed.
- AI agents (Claude) read the photos and wrote every design decision into the YAML files: outline, holes, each
  part's place, the netlist, every track and via, the copper pours (by clearance rules, as on the original), the
  solder mask and the silkscreen, each with a note giving its photo evidence. The scripts only draw and measure.
- Independent reviewer agents checked each area against the photos; the netlist was read twice independently;
  KiCad DRC was brought to zero; the author reviewed every board in KiCad with the photos underneath.
- The schematics were drawn from the netlist with the parts' datasheets; the pin use was cross-checked against the
  original firmware (`docs/FIRMWARE.md`).

Details: `docs/METHOD.md` (the method, and the record of `Mosaic_PCB604_REV_B`) and the other boards' `pcb/<board>/README.md`.

## Status and limits

- **Not fabricated or tested.** No board has been made from these files yet; the fab files pass KiCad's DRC and the
  checks against the photos, but they are unproven in manufacturing and in use.
- Redraws from photos can contain reading errors: check a detail before relying on it.

## Licence

Copyright 2026 yrambler2001. The original board designs are Seek Thermal's; the licences cover the author's own work
in this repository:

- hardware (`pcb/`, `schematic/`, `schematic_common/`, `selftest/`, the KiCad projects in the releases):
  **CERN-OHL-S-2.0**
- documentation and photos (`docs/`, `photo/`, the READMEs, the review reports): **CC-BY-SA-4.0**
- tools (`tools/`): **MIT**

See `LICENSE` and the full texts in `LICENSES/`.
