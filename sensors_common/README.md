# Shared decisions of the five sensor boards

> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards
> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names.

`footprints/`: the land types (footprints) the five sensor boards share, drafted once in step 3 (G1 wave 2) and
read by every board through its `decisions/board.yaml` `footprint_dirs: [sensors_common/footprints]`. A board's own
`decisions/footprints/<NAME>.yaml` of the same name wins over the shared one (draw.py says so). Same file format as
the boards' own footprints (top-level `README.md`, "Decision file fields"). The method and status: `SENSORS.md`.
