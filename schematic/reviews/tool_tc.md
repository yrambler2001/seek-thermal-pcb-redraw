# Schematic checks and review page (agent tc, 2026-12-04)

Two new tools: `tools/schcheck.py` (ERC, parity, netlist vs the decisions, drawing lint, pair check) and
`tools/sch_review_html.py` (a review page with comments). Both are report-only: they never write beside the
schematic (KiCad runs on a scratch copy in the report folder) and never write into `out/` except the review page's
default `out/review_sch_<B>/` (the orchestrator's). A first role map: `schematic_common/pairs/S304_half+A.yaml`.
Test files: `work/schematic/tc/` (git-ignored).

## 1. Usage

| Command | What |
|---|---|
| `schcheck.py C` | checks `out/C/C.kicad_sch`; report in `work/C/schematic/check/`, names map `work/C/schematic/names_map.yaml` |
| `schcheck.py C --work NAME` | checks the writer's private build `work/C/schematic/NAME/`; report + names map in that folder |
| `schcheck.py C --dir PATH` | any folder (or a `.kicad_sch`); report + names map in `PATH/check/` (or `--report DIR`) |
| `--no-erc --no-parity --no-net --no-lint`, `--limit N` | skip a section; lines per list on screen (all go to `schcheck.json`) |
| `schcheck.py --pair S304_half+A` | the pair project `work/pairs/<pair>/<pair>.kicad_sch` (or `--work` / `--dir` / `--netlist XML`) vs the complete board, through `schematic_common/pairs/<pair>.yaml` (`--map FILE` for another map) |
| `schcheck.py --pair S304_half+A --from-decisions` | the same with the pair netlist built from the two boards' `nets.yaml` + the map's mating table (a test of the map before the project exists) |
| `sch_review_html.py C [--work NAME / --dir PATH] [--out DIR]` | the review page: default `out/review_sch_C/` (`--work`: `<build>/review/`); `--questions FILE` (default `work/C/schematic/review_questions.json`), `--findings FILE` / `--no-findings`, `--inline` (one self-contained file) |

Output: a summary on screen (exit code 0 even with problems; 2 when a check cannot run) and
`<report>/schcheck.json` with every item (sheet, x / y in mm, what). Time: about 8 s for board A (parity ~4 s).

## 2. What each check catches

| Section | How | Catches |
|---|---|---|
| ERC | `kicad-cli sch erc --severity-all`; minus `<B>/decisions/schematic/erc_accepted.yaml` | everything KiCad's ERC reports. Accepted list: `[{type, where, note}]`, `where` = a text found in the item (sheet, description, item names, e.g. `"Global Label 'J3_10'"`) or `[x, y]` mm (an item within 0.5 mm); `type: "*"` any type. Entries that match nothing are listed as stale, unknown fields as problems. Items KiCad marks excluded count as accepted |
| Parity | `kicad-cli pcb drc --schematic-parity` on the PCB copy beside the schematic | wrong net on a pad, missing / extra part, footprint ID, value, DNP / BOM flags, missing fields. Filtered: only "Pad missing net given by schematic (unconnected-(..))" where the PCB pad shows `[<no net>]` |
| Netlist | `kicad-cli sch export netlist` vs `<B>/decisions/nets.yaml` (read with `tools/decisions.py`) | per PCB net: same pads / **split** over several schematic nets / **joined** with pads of another net or with no-net pads; parts or pads with no pin, pins with no pad. Names separately: `names_map.yaml` (PCB name -> schematic name, kind `path` = local label, `unnamed` = `Net-(..)`, `other`) |
| Lint, grid | the `.kicad_sch` files themselves (every sheet file once) | symbol origins, pin ends, wire ends, junctions, no-connect flags, labels, sheet corners / pins off the 1.27 mm grid |
| Lint, wires | | dangling wire ends; **a wire end or a pin on the middle of a wire without a junction** (KiCad does not connect them: tested, ERC then says "pin not connected"); 4-way joins; overlapping, diagonal, zero-length wires; labels not on a wire (or on a pin with no wire); no-connect flags off a pin or on a wired pin; style: junctions where fewer than 3 things meet |
| Lint, texts and bodies | text boxes from KiCad's font widths and placement rules (below); symbol bodies from the library graphics | overlapping texts (fields, labels, pin names / numbers, notes, sheet names); a text on another symbol's body; a text crossed by a wire; symbol bodies overlapping; a pin running into another body; a wire through a body; a field stored at 180 / 270 ("upside down": KiCad shows it turned back and flips its justification, so it lands on the other side of its anchor); style: a field on its own body, vertical field text |
| Pair | role map, union of nets through the mated connector and series parts | the pair project vs **its own two boards** (same nets, joined only through the connector: catches nets merged by a shared global name); the pair vs the complete board, pad set by pad set; unexplained differences vs `known` ones; parts with no role (extra / absent) |

### The text model (how exact the overlap check is)

KiCad draws text with its stroke font; the tool estimates each text's ink box from per-character advance widths and
the placement rules, all measured from `kicad-cli sch export svg` (calibration sheets in `work/schematic/tc/font*`,
`fcal`, `cal`). Checked against KiCad's own drawing (SVG ink boxes) on the probe's board A, the style b sample and
the calibration sheets:

| Text kind | Largest error |
|---|---|
| symbol fields, all 8 orientations x 9 justifications | 0.13 mm |
| pin names / pin numbers | 0.11 / 0.12 mm |
| local labels (4 angles) | 0.04 mm |
| global label flags (4 shapes x 4 angles) | 0.03 mm |
| free texts (notes) | 0.33 mm (bigger sizes) |

Overlaps under 0.1 mm are not reported. Symbol pin positions use KiCad's own transform, checked against the pin
positions ERC reports for all 12 rotation / mirror cases (36 pins, 0 differences).

## 3. Test results

| Test | Result |
|---|---|
| probe's board A (copy in `work/schematic/tc/A`) | ERC 0; parity 28 = 23 known filtered + 5 `MPN` field items (known: the PCB build lacks the field); netlist 67 / 67 same pads, names 0 differ; **1 joined: X1.2 + X1.4** (the stock `Crystal_GND24` stacks pins 2 / 4, the PCB leaves both pads without a net); lint 25 problems, all real (checked on renders): U2's value over its A-row pin numbers and wires, R3 / U5 / J1 values over pin numbers, VBUS / VDD power symbol texts overlapping, a PWR_FLAG on a power symbol, wires through power-symbol bodies |
| **broken copy** (`work/schematic/tc/make_broken.py`): 1 TDI stub + label moved 0.635 mm off grid; 2 a second TDI label over the first; 3 the label at U2.J5 / K4 renamed J3_10 -> J3_16 | 1: lint `off_grid` (wire end + label) + ERC `endpoint_off_grid`. 2: lint `text_overlap` (TDI over TDI) + `text_over_wire`. 3: parity `net_conflict` on U2.J5 and U2.K4, netlist "J3_10 split" + "J3_16 joins J3_10 + J3_16", ERC `isolated_pin_label` |
| lint cases (`work/schematic/tc/lint_cases.py`, 15 planted faults on one sheet) | all 15 found at their place (dangling end, T without junction, pin on a wire's middle, 4-way, floating label, label on a pin, junction on a straight wire, overlapping wires, diagonal wire, overlapping bodies, wire through a body, note crossed by a wire, no-connect on no pin, symbol off grid, field at 180) |
| style b sample of the probe (wires) | 2 real findings: a 4-way join at R19 / R24 / FB / C23, L1's value over C1's reference |
| tw's test builds (`work/A/schematic/tw_test`, `tw_orient`; report to `work/schematic/tc/runs/`) | run fine (2 sheets, a family symbol with units); real findings, e.g. L8's value over U4's pin 1 and body, a PWR_FLAG on a 3-wire T (4-way) |
| ERC accepted list (a test file) | 2 items accepted by text / by x y; 2 stale entries listed; an unknown field reported |
| pair, test map `S304_half+A` vs C (`--from-decisions`) | 281 C pads with a role; **90 nets match pad for pad; 6 differences, all known** (the sensor's own LDO splits C's +2V8; A joins A10 + J2, A8 + J1, B10 + H1 where C leaves them open; A ties F8 to GND, C ties F9) |
| pair, a wrong map (2 mating pins swapped, one pin order wrong) | 8 unexplained differences, each at the planted fault |
| pair, a fake pair-project netlist (refs `S_` / `A_`, `--netlist`) | 0 differences vs its own boards; vs C as above |
| pair, the same with nets merged by name (as global labels / power symbols would in one project) | **2 shorts found**: +2V8 (the sensor's own LDO output joined with A's +2V8) and VIN (S304_half's P3.22 net VIN = A's VIN_LDO, joined by name with A's own VIN, shorting L27) |
| review page (`work/schematic/tc/review_two`, the probe's 2-sheet version, served locally and clicked through) | tabs, zoom / pan (sharp at 200 %), comment mode click and middle click both pin at the exact mm (a middle click at (100, 200) stored as 100, 200); question pins and answers; findings marks; Copy JSON gives `{build, schematic, comments: [{n, sheet, x, y, units, text, answer_to}]}`; comments survive a reload |

## 4. For the other agents and the orchestrator

1. **The probe's `sp_sch.xform` is wrong for 90 / 270 degrees with a mirror** (all 12 pins of those 4 cases off
   by 10 mm in the calibration): KiCad applies the mirror after the rotation. Anyone reusing the probe code must
   take the transform from `schcheck.sym_transform` (checked against ERC). tw's orientation test places labels
   where KiCad sees the pins, so its writer looks right for the cases it drew.
2. **Pair projects and global names**: with one shared name space, every net name used on both boards joins them.
   On S304_half + A that shorts the sensor's own +2V8 with A's +2V8, and S304_half's VIN (= A's VIN_LDO) with A's
   VIN. The naming conventions (phase 0) must give such nets different names, or the pair project must keep them
   apart (local / hierarchical names). `schcheck --pair` reports it ("pair net X joins nets that the boards keep
   apart").
3. X1 (XRCGB24M): the stock `Crystal_GND24` joins pads 2 and 4 in the schematic; the PCB leaves both without a net
   (A-D). Either a symbol with separate pins 2 / 4 or an accepted difference.
4. KiCad's ERC ignores 4-way junctions by default (`four_way_junction` is in its ignored list); the lint checks them.
5. Parity needs the `MPN` (and any other schematic field) on the footprints: the build's job (agent tp).

## 5. Formats defined here

- `<B>/decisions/schematic/erc_accepted.yaml`: `- {type: pin_not_driven, where: "Symbol U2 Pin E3", note: "..."}`
  (or `where: [x, y]` in mm).
- `work/<B>/schematic/review_questions.json`: `[{id: "Q1", sheet: "/", text: "...", pts: [{x, y, label}]}]`
  (sheet = the sheet path, `/` for the root, `/Power/` for a sub-sheet; x / y in sheet mm).
- `schematic_common/pairs/<pair>.yaml`: `pair`, `complete`, `boards` (ref prefix per board), `mate` (connector pin
  table), `roles` (pair ref -> complete ref, `pins: same | swap | {a: b}`), `through` (series parts' pin groups,
  per pair board and `complete`), `extra`, `absent`, `known` (`{nets, pads, note}`). A `known` entry explains a
  split when it names the net or holds every pad outside the main group, a join when every joined net is named in
  it or holds one of its pads. The header of `S304_half+A.yaml` documents it.

## 6. Limits

- The text model is KiCad 10.0.8's default font; bold / italic / other fonts and multi-line texts are estimates.
- Each sheet file is linted once (a sheet used twice shows the first instance's references).
- Symbol bodies are the bounding boxes of the library graphics (an arc by its 3 points); texts inside a symbol
  body are part of the symbol. Buses and bus entries are not checked.
- The review page opens from disk (`sheet_<n>.js` beside `index.html`); `--inline` makes one file (3 MB for A).
- The pair test map is a test: written from inventory section 6 and the nets; it needs a review when the pair
  project exists (`prefix` must match what `sch.py --pair` uses).
