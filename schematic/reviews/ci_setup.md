# CI setup: Linux port, build_all.py, ci_checks.py, three GitHub Actions workflows (agent ci1, 2026-12-14)

The owner chose three workflows (1 checks, 2 build, 4 release). Everything was prepared and tested locally (Docker
and Windows); nothing was pushed, no secret / setting / tag / release was made on GitHub. Working notes:
`work/ci/progress.md` (git-ignored).

## What was done

| Commit | What |
|---|---|
| 947ca5b CI 1 | Linux port of the tools; `tools/build_all.py` (the rebuild graph) |
| 81b29fd CI 2 | `tools/ci_checks.py` (the checks without KiCad) |
| 14edbf7 CI 3 | `.github/workflows/checks.yml`, `build.yml`, `release.yml`; `tools/ci_setup.sh`; build_all memory-aware |
| (docs) | README "Rebuilding" + "Continuous integration"; this report |

**Linux port** (`tools/paths.py`, used by draw.py / fa.py / sch.py): `WINDOWS`, `EXE`, `KICAD_DIR` (Windows:
`C:\Program Files\KiCad\10.0` as before; Linux: the prefix of the `kicad-cli` on the PATH, `/usr` in the container),
`KICAD_CLI`, `KICAD_PY` (KiCad's Python with pcbnew: `bin\python.exe` / the system `python3`; `KICAD_PYTHON`
overrides), `KICAD_SHARE` (`share/kicad`: stock symbols, 3D models). draw.py's 260-character footprint-path check
applies on Windows only. On Windows every resolved path is the same as before (checked by printing them).

**tools/build_all.py**: the repository's copy of `work/pcbmove/pm_build.py`'s graph (per board: the three draws
with `--drc`, sch -> schcheck -> review page -> schematic PDF, the fab sets of `decisions/fab.yaml`, boardview
`--check`; the pairs of `schematic_common/pairs/` after both boards' sch; the self-test). `--boards`, `--jobs`,
`--no-photos` (default when `CI` is set), `--pairs-only` (the CI pairs job), `--no-review`, `--gerbcheck` (needs the
photo sets; off), `--summary-json` / `--summary-md`, `--merge-summaries` (the CI summary job). A step whose
dependency failed is skipped and counted. Exit 1 on: a non-zero exit, readback != 0, DRC != 0 / 0 (self-test: its
by-design 50 / 0), any `PROBLEM:` line of draw.py (decision-file problems), sch errors, schcheck ERC / parity items
left, netlist split / joined, drawing-lint problems, pair publish problems / unexplained differences / ERC left /
lint, boardview errors or unmatched pins. The DRC / ERC / check reports are copied to `<logs>/reports/<unit>/`. On
Linux each step's peak memory is printed (os.wait4) and the default `--jobs` is at most one per 2 GB available
(cgroup limit or MemAvailable); Windows keeps the CPU count.

**tools/ci_checks.py** (passes on the current tree): yaml (854 files parse), python (tools/*.py compile), links
(616 backtick paths of the 22 active .md files resolve to tracked files; 17 allowed by `LINK_ALLOW`, each with its
reason: datasheets and manufacturer models not in git, the removed rename maps and rename_check.py, a firmware-repo
path, the files docs/SITE.md plans), photos (77 files: bytes / sha256 / listing), leaks (home-folder paths
`X:\Users\<name>`, `/c/Users/<name>`, `/home/<name>`, `/Users/<name>` with generic names allowed; e-mail addresses
except noreply / git@ / placeholders / file names with '@'; the `LEAK_PATTERNS` strings in every file, also UTF-16LE,
reported by place only, never echoed), names (the earlier sensor names / land suffixes only under reviews/, in
pcb/*/inputs.yaml and inside the owner's photo-set paths; the tool composes them so it does not name them itself).
Tested: a neutral test string in `LEAK_PATTERNS` is found (by place); unit samples of each home-path form and e-mail
case behave.

**Workflows** (validated by a parse + wiring check, `work/ci/validate_workflows.py`: 0 problems; action versions are
the current majors: checkout v7, setup-python v7, upload-artifact v7, download-artifact v8):
- `checks.yml`: push / pull_request / dispatch; ubuntu-24.04, Python 3.13, PyYAML from requirements.txt;
  `LEAK_PATTERNS: ${{ secrets.LEAK_PATTERNS }}`.
- `build.yml`: dispatch, pull_request on `pcb/** tools/** schematic_common/** selftest/** requirements.txt` (+
  `schematic/output_layout.yaml` and the workflow itself), workflow_call (input `ref`); weekly schedule written,
  commented out. Container `kicad/kicad:10.0.8-full` with `--user root`; `sh tools/ci_setup.sh`; matrix of the nine
  boards + selftest (fail-fast off) -> `pairs` (needs board; downloads `board-*` merged into `output/`) -> `summary`
  (always; one table from the jobs' summary JSONs, fails when a job failed or is missing). Artifacts, 14 days:
  `board-<board>` (the board's output folder, paths as under `output/`: `camera/<model>/<model REV>/...`,
  `sensor/<board>/...`; without the fab sets' STEP files), `pairs` (download into `output/pairs/`),
  `reports-<unit>` (logs, `summary.json`, `reports/<unit>/drc_*.json`, `erc.json`, `schcheck.json`, ...).
- `release.yml`: tag `v*` or dispatch with an existing tag; `build` (uses build.yml, `ref` = the tag) -> `export`
  (container; boards + pairs into `output/`; `publish_export.py --dest work/release/<repo>-<tag> --with-zips`
  (photos AVIF q50, its own checks); `zip -r` -> `<repo>-<tag>.zip` with ONE top folder `<repo>-<tag>/` holding the
  output-tree layout + `photo/` + `MANIFEST.sha256`; short notes) -> `release` (ubuntu, `contents: write` in this job
  only; `gh release create <tag> --verify-tag`: never creates a tag).

## Why the -full image

The plain `kicad/kicad:10.0.8` has no `/usr/share/kicad/3dmodels`: a Mosaic build there gave readback 0 and DRC 0 / 0,
but 22 `PROBLEM:` lines (decisions.py: `${KICAD10_3DMODEL_DIR}/... .step not found`, R / C / L 0402, BGA, QFN ...)
and STEP exports without those parts. With `-full` (1.45 GB compressed, 7.5 GB on disk) every model resolves; the
`PROBLEM` gate of build_all.py would otherwise fail every board. A second container finding: root in the container has
no global symbol library table, so the schematic ERC reported 117 `lib_symbol_issues` until `tools/ci_setup.sh`
copied KiCad's default tables (`/usr/share/kicad/template/{sym,fp}-lib-table`) to `~/.config/kicad/10.0/`.

## Test evidence

### Docker (Linux), kicad/kicad:10.0.8-full, a fresh clone, PCB_OUTPUT_ROOT in the container

Full build `tools/build_all.py` (all nine boards, five pairs, self-test; `--memory 13g`, 6 steps at once):
**BUILD OK, 125 steps in 4.3 min** (the local graph's 152 minus the 27 gerbcheck steps, which need the photo sets).

| Unit | Readback (faithful, jlcpcb, pcbway) | DRC | sch / ERC / parity / lint | fab | boardview |
|---|---|---|---|---|---|
| Mosaic_PCB604_REV_B | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 269/269 pins, 0 errors |
| Compact_PN_297_REV_2 | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 307/307, 0 |
| Compact_Pro_PN_714_REV_D | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 317/317, 0 |
| Nano_PCB5070_REV_8 | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 312/312, 0 |
| S206_32FPS | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 104/104, 0 |
| S206_8FPS | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 120/120, 0 |
| S304_18FPS | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 131/131, 0 |
| S304_9FPS | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 135/135, 0 |
| S304_Nano_27FPS | 0, 0, 0 | 0/0 x3 | 0 / 0 / 0 / 0 | 3 ok | 105/105, 0 |
| 5 pairs | - | - | publish problems 0, unexplained 0, ERC left 0, lint 0 | - | - |
| selftest | 0 | 50/0 (by design) | - | - | - |

Memory (camera boards, 3 at once): a draw with DRC peaks at 1.6-1.7 GB, schcheck 1.6-1.7 GB, sch 0.4, fab 0.3, the
rest 0.2 GB. A first full run with 12 steps at once and no memory limit filled the 16 GB Docker VM and swapped it to a
halt (about 40 min); it was recovered with `wsl --terminate docker-desktop`, which also broke Docker Desktop's WSL
integration for the owner's Ubuntu distro until Docker Desktop was restarted. Hence the memory-aware default.

The later CI jobs, each in a FRESH clone (no `work/`) with only what the artifacts restore:
- **pairs job**: the boards' output folders without the pairs and without the fab STEPs (what `board-*` holds) ->
  `build_all.py --pairs-only` (`--memory 8g`): BUILD OK, 25 steps in 0.6 min, five pairs publish / check / lint / PDF
  clean; the pair `.kicad_sch` files byte-identical to the full build's (only the KiCad XML netlists differ: dates;
  publish_export never copies them).
- **summary job**: `--merge-summaries` over the jobs' JSONs prints one table; a missing job JSON fails it.
- **release export**: that tree (boards + pairs) -> `publish_export.py --dest work/release/<name> --with-zips`: export
  OK, its identity / image / model / photo checks passed as root in the container, 1416 files, 418 MB (photos 116 MB,
  AVIF q50; 375 s, mostly the photo encoding); `zip -r` -> 253 MB, one top folder holding `camera/`, `sensor/`,
  `pairs/`, `photo/`, `MANIFEST.sha256`. (The release job's `gh release create` was not run: it needs GitHub.)

### Linux build vs the owner's Windows outputs (output/, work/; read-only)

`work/ci/compare_builds.py` (samecopper per build; per fab set the first finish folder, assembly, zips, STEP; the
project files; boardview; the schematic PDFs; the pair projects and PDFs), the Gerber helpers of the removed
rename_check.py (`gerber_canon`, 5 um raster):

| What | Result |
|---|---|
| copper, drawings, fills, DRC (samecopper) | **IDENTICAL 27 / 27 builds + selftest**: every pad, track, via, zone, graphic, label, footprint; fills within 0.005 mm (largest edge distance ~0.08 mil); DRC markers the same types, counts and places |
| Gerbers (27 sets) | the same drawing objects in another order / aperture numbering (footprint UUID order) 27; copper Gerbers equal as 5 um rasters after one edge pixel (kicad-cli fill noise) 26; header lines only (creation date, project id, KiCad build string) 27 |
| drill, d356, job | line ends (CRLF on Windows) 27; d356 the same records in another order 36 |
| fab drawing PDFs | text equal 27 |
| assembly CSVs | byte-identical |
| fab zips | the same member lists 27 (contents compared as the loose files) |
| STEP (fab sets) | the same size, the same PRODUCT names and entity types; a few numbers formatted differently (Mosaic: 4 of 43 360) |
| schematics, symbol libraries, lib tables (9 boards, 5 pairs) | equal after line ends (the Windows tools write CRLF) |
| schematic PDFs (9 + 5) | rendered at 100 dpi: identical pages (max grey difference 2 / 255); pypdf text identical; pdftotext's layout / word grouping differs (the invisible text layer sits slightly differently), and pdftotext drops one overlapping '-' in Compact_Pro_PN_714_REV_D's |
| .kicad_pro | the photo layer presets + `meta.version` 3 (kicad_photos.py; the owner builds with photos, CI with `--no-photos`); `drc_exclusions` keys (they hold per-build via UUIDs); Compact_PN_297_REV_2's file also has the keys KiCad's GUI saved into it once (draw.py keeps existing top-level keys) |
| boardview | `.brd` byte-identical; `.d356` record order; the viewer HTML lists the same vias in another order |

No unexplained copper difference. Classes: fill noise, footprint / via UUID order, header dates, line ends, PDF text
layer, STEP float formatting, photo presets, GUI-saved project keys.

### Windows: the port changes nothing

A clone at 947ca5b, `PCB_OUTPUT_ROOT` = a scratch folder, KiCad closed, `build_all.py --boards
Mosaic_PCB604_REV_B,S304_Nano_27FPS,selftest --no-photos --jobs 6`: BUILD OK, 23 steps in 1.2 min, readback 0, DRC
0 / 0 (selftest 50), checks clean. Against `output/` + `work/`: **samecopper IDENTICAL 6 / 6 builds + selftest**; fab
only the classes above (no CRLF class: both Windows); schematics byte-identical; schematic PDFs pdftotext-equal;
.kicad_pro only photo presets / via-UUID exclusion keys; boardview vias order.

## Open items

- **Not run on GitHub yet** (nothing pushed): the first real runs will show the hosted runner's time and the image
  pull (1.45 GB per container job; 7.5 GB on disk: fits a standard runner's free space, watch the first run).
- Runner size: on a 2-CPU / 7-8 GB runner build_all runs 2-3 steps at once (memory rule); a board job is a few minutes
  plus setup (image pull, apt, pip ~0.5 min). Estimated full build: about 10 container jobs x 4-8 min.
- Artifacts: ~628 MB raw / ~223 MB zipped per full build (14 days). On a private repository that counts against the
  included storage; lower `retention-days` or drop the duplicate per-finish Gerber folders (the zips hold them) if
  needed. docs/SITE.md says the repository is public since 2026-12-14: then minutes and storage are free, and the
  commented-out weekly schedule can be switched on.
- gerbcheck (fab files vs the photos) is not in CI (needs the full-resolution photo sets): `--gerbcheck` locally.
- The STEP export from Linux differs in a few float digits from Windows' (OpenCascade); not used by the release.
- docs/SITE.md section 20 asks for per-board / per-pair zips in `release.yml` (the owner's answer 9): not done here;
  the snippet there fits this release.yml (`work/release/<repo>-<tag>/` is the export folder).
- `tools/ci_checks.py` LINK_ALLOW has an entry for the site files docs/SITE.md plans; drop it once they are committed.
- The build matrix lists the nine boards by name (as `schematic/output_layout.yaml`): a new board needs a line there.

## What the owner must do

1. Push (master and the CI commits) when ready; the workflows start with the next push / pull request.
2. Set the repository secret **LEAK_PATTERNS** (Settings > Secrets and variables > Actions > New repository secret):
   one string per line, e.g. the real name, private e-mail addresses, the machine name, local folder names; NOT the
   GitHub name used as the attribution (it is in every board's silk mark and the LICENSE).
3. Actions minutes / storage: free if the repository is public; on a private one a full build costs roughly 40-80
   runner-minutes and ~223 MB of artifacts for 14 days.
4. A release: push a tag `v<version>` (or run "release" by hand for an existing tag); the workflow builds, exports
   and creates the GitHub Release with `<repo>-<tag>.zip`.
