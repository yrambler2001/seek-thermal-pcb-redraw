# Shared decisions of the five sensor boards

> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards
> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

`footprints/`: the land types (footprints) the five sensor boards share, drafted once in step 3 (G1 wave 2) and
read by every board through its `decisions/board.yaml` `footprint_dirs: [sensors_common/footprints]`. A board's own
`decisions/footprints/<NAME>.yaml` of the same name wins over the shared one (draw.py says so). Same file format as
the boards' own footprints (`docs/METHOD.md`, "Decision file fields"). The method and status: `docs/SENSORS.md`.
