# docs_fd1 -- firmware findings documentation (2026-12-11)

## Summary

Done. Written / edited (no builds, no commits):
- **`FIRMWARE.md`** (new, root, 489 lines, ASCII, LF): 1 method, statuses, verdicts; 2 the board <-> firmware map,
  **51 rows** (every `s-f/targets/` folder, checked by script); 3 strap rules, ties per board, boot pins, sensor
  detection; 4 findings (a) redraw errors (copper none; die SPI types, `SSP0_SSEL`, Nano's view; commits c22b1a7,
  2fa36bd, b078117), (b) quirks b1-b10, (c) bugs c1-c3, (d) names (pointer to `fw_pins_names.md`), (e) six folder
  renames; 5 decisions; 6 renames (PCB verified 04a03eb; firmware branch `pcb-names`, 4 unverified commits, Mac
  script not run); 7 open items (10); 8 index of the reports with commits and verdict counts.
- **Firmware sections** before "## Status" in `README.md` (Mosaic), `Compact/README.md` (states plainly: do not load
  Compact Pro / Mosaic firmware, H6 into the GND tie), `Compact_Pro/README.md`, `Nano/README.md`.
- **Pointers**: `SCHEMATIC.md` (end of the fx1 / fx2 section), `SENSORS.md` (after the intro).

Note for the orchestrator: the brief said 44 targets; `s-f` has **51** target folders (39 applications + 12
bootloaders), all covered by the reports, so the map has 51 rows.

Line endings kept: README / Compact / SCHEMATIC / SENSORS LF; Compact_Pro CRLF. Nano/README.md was CRLF with 2 LF
lines; the Edit tool made those 2 CRLF too (git with autocrlf shows no change for them: diff is +37 only).

## Where I am

Finished (2026-12-11). fx3's README zone edits are intact beside the Mosaic Firmware section.

## Progress

- [x] read checks A1/A2/A3/B/C/D/1300
- [x] read r2 checks (7)
- [x] read reviews rv1/rv2/rv3
- [x] read fw_pins_names.md
- [x] read fixes fx1/fx2 + rfx review
- [x] read rename_plan 8-9, rename_check_review, rename_docs_rd*
- [x] read SCHEMATIC.md fx1/fx2 entry
- [x] write FIRMWARE.md (51 map rows, every `s-f/targets/` folder checked present; ASCII; no local paths)
- [x] Firmware sections: Compact/README.md, Compact_Pro/README.md, Nano/README.md, root README.md (Mosaic)
- [x] pointer lines: SCHEMATIC.md, SENSORS.md
- [x] self-check (51 rows, no absolute paths, commits cited, ASCII only, line endings)

## Sources noted

- Firmware branch `pcb-names` (read-only look): commits 209f2d4f5 / 590072a29 / d3c45d693 / a63a3486c, all
  "[UNVERIFIED - gates pending on Mac]"; six folder renames (the five of `fw_pins_names.md` 11.4 +
  `mosaic_18hz_10_9_1_31` -> `mosaic_9hz_10_9_1_31`, the owner's choice); record `docs/PCB_NAMES_RENAME.md`.
- PCB check commits: 9c60929, 95c7ada, 692a793, cf5c8eb, 2e0e26d, 467c271, fa0eac3, fbbfa34, dd1be6e, 6801536,
  f1e7510, 3487ea4; fixes c22b1a7, 2fa36bd, b078117; rename c8b7a0b, 14cfc03, ffc4a07, 0d0ea61, 04a03eb.
