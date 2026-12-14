# Old-name pass, review round 2 — area `misc`

**Verdict: OK after the fixes below** (working tree, not committed). Of the pass's 644 changes in this area, 643 are
right. One was wrong: the `tools/maskcheck.py` docstring, where "(B)" means the bottom face. It is restored.
13 old board names were missed (a tool-command letter, a pair-file name, a "B only", and seven D4 work/ paths:
two `<letter>_sch` folders and five backslash `work\X\views` paths). All 13 now use today's names. The edits
change only YAML comments and one docstring. Every edited YAML file parses to the same data as HEAD, and
maskcheck.py's AST is the same apart from the module docstring. No build input changed, so nothing needs
rebuilding.

**Counts:** changes read **644** (641 board-name tokens, path prefixes included, plus 3 phrase rewrites: the
`output_layout.yaml` header, the `selftest/inputs.yaml` header and the removed-tool comment in `tools/paths.py`)
in 378 changed lines of 84 files, all read in their line or file; **correct 643**; **wrong fixed 1**;
**missed fixed 13** (13 lines, 13 files); **doubtful 0**; **reported-only 2** (section 4).

Area: `schematic_common/`, `tools/` (without tools/oldnames.py and the six migration tools being removed),
`schematic/output_layout.yaml`, `selftest/`, and in the four camera boards `netlist/`, `inputs.yaml`,
`frame_points.yaml`, `registration.yaml`. No camera board has a `registration.yaml` or a `footprints/` folder.

## Plan

1. Parse `git diff --word-diff=porcelain 0a68b21..9aff574` for the area into single substitutions; read each in
   its line (and the file where the line is unclear); classify correct / wrong / doubtful.
2. Independent grep of the area at HEAD for missed board letters and short / sensor old names.
3. Extra item: `tools/maskcheck.py:9` docstring "(Compact_PN_297_REV_2)".
4. Fix wrong / missed in free text only (YAML comments / free-text values, Python comments / docstrings);
   parse edited YAML vs HEAD.
5. Report counts, table, doubtful and reported-only lists.

## Progress

- [x] 1 substitutions read (644 in 378 lines / 84 files)
- [x] 2 independent grep (brief patterns + every standalone A-D token in the YAML files, Python comments and
      string literals via `tokenize`, short names case-insensitive, sensor old names and land abbreviations)
- [x] 3 maskcheck docstring: the bottom face, restored
- [x] 4 fixes (14 lines) + YAML / AST check
- [x] 5 report final

## 1. Fixes made

| file:line | before | after | why |
|---|---|---|---|
| `tools/maskcheck.py:9` | thin / worn mask (Compact_PN_297_REV_2) | thin / worn mask (B) | wrong: B = the bottom face. The line came from ef72766 (2026-11-23, "Step 7a: both side surveys"), when board A was the only board in the project (board B started 2026-11-30). The sample is board A's bottom survey (`pcb/Mosaic_PCB604_REV_B/reviews/step7a_survey_bottom.md`: "Thin / worn mask ... over the right pour"; README text of 7437186: "thin / worn mask (bottom right pour) h 16-19"). BASE wording restored. A blame-date check of every board rewrite in the area found no other rewrite older than its board. |
| `pcb/Compact_PN_297_REV_2/frame_points.yaml:9` | tools/measure.py B fit | tools/measure.py Compact_PN_297_REV_2 fit | missed: the measure.py board argument. Line 2 of the same file and the other boards' "Re-fit" lines were rewritten; the tool's `side noun` keep (B + "fit") kept this one. |
| `schematic_common/pairs/S206_32FPS+Mosaic_PCB604_REV_B.yaml:5` | schematic_common/pairs/S304_9FPS+A.yaml | schematic_common/pairs/S304_9FPS+Mosaic_PCB604_REV_B.yaml | missed: board A in the pair file's name (the file is `S304_9FPS+Mosaic_PCB604_REV_B.yaml`) |
| `schematic_common/pairs/S206_8FPS+Mosaic_PCB604_REV_B.yaml:5` | schematic_common/pairs/S304_9FPS+A.yaml | schematic_common/pairs/S304_9FPS+Mosaic_PCB604_REV_B.yaml | missed: same |
| `schematic_common/pairs/S304_18FPS+Mosaic_PCB604_REV_B.yaml:5` | schematic_common/pairs/S304_9FPS+A.yaml | schematic_common/pairs/S304_9FPS+Mosaic_PCB604_REV_B.yaml | missed: same |
| `schematic_common/pairs/S304_Nano_27FPS+Nano_PCB5070_REV_8.yaml:5` | S304_9FPS+A.yaml | S304_9FPS+Mosaic_PCB604_REV_B.yaml | missed: same |
| `schematic_common/templates/die18.yaml:17` | the bias of land 17 (B only, id `bias` ...) | the bias of land 17 (Compact_PN_297_REV_2 only, id `bias` ...) | missed: board B, the only board with the land-17 bias (Q1 / R28 / C28; "open on the 206 boards", Sensor_Die_18L.yaml). The description line of the same file has "Compact_PN_297_REV_2's land-17 bias". |
| `schematic_common/templates/mcu_system.yaml:28` | (work/schematic/dm2/A_sch/) | (work/schematic/dm2/Mosaic_PCB604_REV_B_sch/) | missed, D4: a git-ignored work/ record written with today's name (as the pass did for `work/schematic/ys1/S304_9FPS_sch` in mclk_osc.yaml; the docs reviewer did the same for DRAFTING.md's `work/schematic/sg/A_sch/`) |
| `schematic_common/templates/spi_flash.yaml:14` | tried in work/schematic/dm2/B_sch/ | tried in work/schematic/dm2/Compact_PN_297_REV_2_sch/ | missed, D4: same |
| `pcb/Compact_PN_297_REV_2/netlist/team2/F.Cu.yaml:1` | (work\B\views\n2_F, | (work\Compact_PN_297_REV_2\views\n2_F, | missed, D4: a backslash work path (the tool's `work path` rule did not catch the backslash form; its forward-slash twin in Compact_Pro spots_I.yaml was rewritten) |
| `pcb/Compact_PN_297_REV_2/netlist/team3/spots_F.yaml:2` | work\B\views\n3_F\ | work\Compact_PN_297_REV_2\views\n3_F\ | missed, D4: same |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/team3/spots_B.yaml:3` | work\C\views\n3_B\ (B<n>*.png) | work\Compact_Pro_PN_714_REV_D\views\n3_B\ (B<n>*.png) | missed, D4: same ("B<n>" = spot names B1..., kept) |
| `pcb/Compact_Pro_PN_714_REV_D/netlist/team3/spots_F.yaml:2` | work\C\views\n3_F\ | work\Compact_Pro_PN_714_REV_D\views\n3_F\ | missed, D4: same |
| `pcb/Mosaic_PCB604_REV_B/netlist/team1/In4.Cu.yaml:3` | (work\A\views\n1_In4\t_*.png) | (work\Mosaic_PCB604_REV_B\views\n1_In4\t_*.png) | missed, D4: same |

Check: the 13 edited YAML files parse to the same data as HEAD (`yaml.safe_load`, all EQUAL). tools/maskcheck.py:
the AST without the module docstring is the same as HEAD. That docstring is maskcheck's argparse description
(CLI help); no test or build reads it. The working copies of several files are CRLF, as before the edits (git
normalises them to LF; this was already so for untouched files in the area).

## 2. What the 643 correct changes are (read, kept)

- Camera netlist / inputs / frame_points comments (58 lines): board letters in headers ("Board X inputs",
  "(board X): read by eye", "board X = pcb1 of the photo pipeline", "as C: ground from BOTH faces", "A's scale"),
  the measure.py / items.py board arguments, and `X/reviews/...`, `X/netlist/...`, `X/frame_points.yaml` paths that
  became `pcb/<board>/...` (each target file exists), plus `work/C/views/n3_I/` (D4). The owner's files are kept:
  `aligned_canon-v3-repaired b`, `A_1Top` / `B_1Top` / `C_1Top` / `D_1Top`, `parts C.txt` / `parts D.txt`.
- Pair maps (5 files, 39 lines): "S2xx / S304 + A vs the complete board B / C", role comments ("as B's", "C7 on B",
  "C's PCLK series") and the ERC notes ("A's MOSI ball on GND"); all are boards. `Mosaic_` / `Nano_` prefixes kept (D1).
- Symbols (12 files): `fits` / `source` board lists, the LPC4330 per-ball board comments (`A-D` -> "the camera
  boards", "(B, C)", "A / D J3.xx"). Unit letters ("unit 1 (A)" ... "unit 4 (D)", "unit B's", "unit D's") and BGA
  rows ("rows A-H", "between the B and C rows") are untouched, as they should be.
- Templates (17 files): "Boards: A (...), B (...), C (identity), D (...)" lists, "C: 1 = VDD (top)" pad notes
  (C = the pilot board, every one checked against its context), "pilot board C", "board C's pads". The rails
  A / B / C (die18 / die23), the gate inputs A / B (sensor_flash) and "Device:C" are untouched. buck_tps62590's
  "Compact_Pro 100k" (BASE) was the short board name: board C's R1 is 100k.
- tools/ (16 .py files, comments / docstrings only): "board X step N" histories. Each matches the board that has
  the feature (relief_spokes_cross only on board B, mask_via_trim first on D, relief_disc_overlap 0 and
  mask_windows_allow_bridges on C), and the blame date of each line is after that board's start. `F / B` and
  `{F: r, B: r}` sides, `<B>` placeholders and the `B` / `D` variable names (paths.py, fab.py, variants.py,
  schcheck.py) are untouched. `tools/paths.py:49`: the removed tool `tools/pcb_move.py` became "the restructure tool,
  removed since: git history" (the rules' text rewrite; fine).
- `schematic/output_layout.yaml` header: "Step 2 of the camera rename (Mosaic -> Mosaic_PCB604_REV_B ...)" became
  "A board rename" (phrase rewrite; same meaning). Keys, folders and pair names are unchanged (model folder names).
- `selftest/`: "Board-level decisions for A" became "the self-test (copied from Mosaic_PCB604_REV_B's ...)". The
  round-1 `inputs.yaml` header is right.
- Round-1 fixes in this area were read again and are right: auth_mfi337:10, cam_mcu:28, mcu_system:4 / 11
  (unit B), usb_fpc:8 (unit D), usb_phy:19, selftest/inputs.yaml:1, Mosaic inputs.yaml:1, Mosaic team1 In4.Cu:19
  (region D), Compact team3 spots_F:1. The round-1 list kept `maskcheck.py:9` as possibly right; it was not (row 1).

## 3. Independent search (missed names)

Brief patterns (`board [A-D]`, possessives, `[A-D] / [A-D]`, ranges, `+ X`, `(X)`, `as / on / from X`, short
names, sensor old names, land abbreviations), every standalone A-D token in the area's YAML files (170 hits,
each read), the Python comments and string literals (tokenize; 99 hits), forms with a slash or backslash
(`X/...`, `work\X\`, `X_sch`) and short names case-insensitive. The only short names left are the D1 prefixes
`Mosaic_` / `Nano_` (pair maps, `tools/schcheck.py:1321`) and model folder names. No sensor old name or land
abbreviation is left in the area. The letters left are named traces / pours / regions / slots / bands
(Compact B.Cu "trace A / B / C", "pour D", "band A"; Compact_Pro In2 "trace A"; Mosaic In4 regions and slots A-D;
Mosaic In3 "pour A"; Nano B.Cu "trace A / B"), the "C clearance" / "dark C" shapes, BGA rows, U2 unit letters,
die-supply rails, gate inputs, `Device:C`, articles, RGB "B", spot names (`B<n>`), and Python variables. No
string literal or code in tools/ carries an old name, so there is nothing reported-only of that kind.

## 4. Reported only (not changed)

1. `schematic_common/templates/cam_mcu.yaml:33` (comment): "pcb/Mosaic_PCB604_REV_B/decisions/schematic/sheets/camera.yaml
   and Nano_PCB5070_REV_8/.../camera.yaml". The second, shortened path did not get the `pcb/` prefix that the
   tool's form-pcb rule gave the first. The name is right, so this is only the path's form; left as it is.
2. Outside this area, same missed class as my backslash fixes (D4): at the time of this check, 22 lines in
   `pcb/Compact_PN_297_REV_2/decisions/` (joins/*, zones/*, tracks/F.Cu/ffa / ffb, tracks/In1.Cu/zp1) still have
   `work\B\views\...`. The Compact_Pro decisions and DRAFTING.md:913 are already being changed in the working tree
   by their reviewers. This is for the reviewer of that area or the orchestrator.

Doubtful: none.
