# seek-thermal-pcb-redraw

KiCad 10 redraws of nine printed circuit boards from Seek Thermal thermal cameras: four camera (main) boards and
five sensor boards. Each board was redrawn from photographs of the original, layer by layer, so the copper, outline,
holes, solder mask, silkscreen and netlist follow the original as closely as the photos allow.

**Browse them online: https://yrambler2001.github.io/seek-thermal-pcb-redraw/** - every board in 3D, each copper
layer beside the aligned photos and X-rays, the boardview, the schematics and the downloads, in the browser (no
KiCad needed). The site is built from the latest release (`site/`, docs/SITE.md).

The site is in English, Čeština, Deutsch, Eesti, Español, Français, Italiano, Latviešu, Lietuvių, Magyar, Polski,
Português (European), Română, Slovenčina, Slovenščina, Srpski, Български, Русский, Українська and 简体中文. It opens in
your browser's language, or in English when the site does not have it; the language switch next to the theme switch
picks another one, and this browser remembers it. To link to one language, put `?lang=` and its code (`en`, `cs`,
`de`, `et`, `es`, `fr`, `it`, `lv`, `lt`, `hu`, `pl`, `pt`, `ro`, `sk`, `sl`, `sr`, `bg`, `ru`, `uk` or `zh-Hans`)
before the `#`: https://yrambler2001.github.io/seek-thermal-pcb-redraw/?lang=de#/ opens the boards in German. Names
from the boards themselves (references, nets, pins, layers such as F.Cu, part values, file names) and the schematic
drawings stay as they are in every language.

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
silkscreen mark "yrambler2001 2026" (the author's mark; the original boards do not have it); the same name is the
company in the schematics' and boards' title blocks and the Author of the PDFs.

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

The built KiCad projects are not committed; download them from this repository's **Releases**, or one board or
pair at a time from its page on the [site](https://yrambler2001.github.io/seek-thermal-pcb-redraw/) (Downloads tab).
A release zip holds:

- `camera/<model>/<model REV>/` and `sensor/<board>/`: each board's KiCad project (PCB, schematic, footprints,
  3D models), two fab variants (`jlcpcb/`, `pcbway/`: the same board adjusted to those fabs' minimum widths),
  `fab/<set>/` (fab drawing, BOM and placement; Gerber / drill zips per surface finish), `boardview/` (`.brd` +
  IPC-D-356: the `.brd` opens in [OpenBoardView](https://github.com/OpenBoardView/OpenBoardView), FlexBV and other
  boardview viewers; the site's Boardview tab views it online) and the schematic as PDF;
- `pairs/<sensor> + <main>/`: the pair schematics;
- `photo/<board>/`: the photos as in this repository, at a smaller size.

Open the `.kicad_pro` files with [KiCad](https://www.kicad.org/) **10.0.x**. Folder names contain spaces: quote them
in command lines. All 3D models are included: the sensor dies, the shutter and the connectors / filters / bead
arrays are the author's own models, drawn from the parts' datasheets.

## Rebuilding from the decisions

Every element of each board is written down in YAML under `pcb/<board>/decisions/`; the scripts in `tools/` turn
those files into the KiCad projects without deciding anything themselves.

Requirements: KiCad 10.0.x and Python 3.11+ with `pip install -r requirements.txt`, on Windows (KiCad in
`C:\Program Files\KiCad\10.0`, or set `KICAD_DIR`) or Linux (the `kicad-cli` on the `PATH` and the system `python3`
that has KiCad's `pcbnew` module; `KICAD_DIR` / `KICAD_PYTHON` to point elsewhere). On Linux the official KiCad
image needs nothing installed besides: `kicad/kicad:10.0.8-full` (the `-full` image has KiCad's 3D model library,
which the footprints reference), with `tools/ci_setup.sh` (Python venv, KiCad's default library tables):

```
docker run --rm --user root -v "$PWD:/src" -w /src kicad/kicad:10.0.8-full \
  sh -c 'sh tools/ci_setup.sh && /opt/venv/bin/python tools/build_all.py --no-photos'
```

```
python tools/build_all.py --no-photos                                         # everything, in parallel, checked
python tools/draw.py Mosaic_PCB604_REV_B --drc --no-photos                    # PCB + DRC
python tools/draw.py Mosaic_PCB604_REV_B --variant jlcpcb --drc --no-photos   # a fab variant
python tools/sch.py Mosaic_PCB604_REV_B                                       # schematic
python tools/fab.py Mosaic_PCB604_REV_B --set faithful                        # Gerbers, drill, BOM, placement, drawing, STEP
python tools/boardview.py Mosaic_PCB604_REV_B --check                         # boardview
python tools/sch.py --pair S206_32FPS+Mosaic_PCB604_REV_B --publish           # a pair schematic
```

The results go to `output/` (or `PCB_OUTPUT_ROOT`); `tools/build_all.py` runs every board's chain (the three draws
with DRC, schematic and its checks, fab sets, boardview), the pair schematics and the tools' self-test in parallel and
ends with a table: it exits non-zero on a readback difference, a DRC violation or unconnected item, a schematic check
finding, or a failed fab / boardview step (`--boards` for some boards, `--jobs` for the parallel steps). On Windows
keep the clone's path short (e.g. `C:\src\<repo>`): KiCad fails without a message when a footprint's file path nears
Windows' 260-character limit. Pass `--no-photos`: the tools' photo layers and the photo-based checks read the
original full-resolution photo sets, which are not in the repository (the `photo/` copies are for viewing).

### Continuous integration (GitHub Actions)

- **checks** (every push and pull request, no KiCad, about a minute): `tools/ci_checks.py`, which runs locally the
  same way: every YAML file parses, the tools compile, the paths named in the docs exist, `photo/*/photos.yaml`
  matches the photo files, nothing personal is committed (home-folder paths, e-mail addresses, and the strings of the
  repository secret `LEAK_PATTERNS`), no earlier board names.
- **build** (by hand, and on pull requests that change `pcb/`, `tools/`, `schematic_common/`, `selftest/` or
  `requirements.txt`): the full rebuild in `kicad/kicad:10.0.8-full`, one job per board, then the pairs and one
  summary table; the boards' output folders, the pairs and the logs / DRC / ERC reports are kept as artifacts for 14
  days. A weekly run is written in the workflow, commented out (a private repository pays it in Actions
  minutes).
- **release** (on pushing a tag `v*`, or by hand for an existing tag): the full build, then
  `tools/publish_export.py`, and a GitHub Release with the zip (plus one zip per board and per pair).
- **pages** (after every successful release, or by hand for an existing tag): builds the
  [site](https://yrambler2001.github.io/seek-thermal-pcb-redraw/) from that release in the KiCad container, runs its
  browser tests and publishes it on GitHub Pages; the site's data is attached to the release as `site-data-<tag>.zip`.

The secret `LEAK_PATTERNS` (repository Settings, Secrets and variables, Actions): one string per line that must never
appear in a committed file, e.g. a real name, a private e-mail address, a machine name, a local folder name; not the
GitHub name used as the published attribution. Without it the check uses the generic patterns only and says so.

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
