# Order codes on the schematic, pad maps (agent tx2, 2026-12-04)

The user's review of C (2026-12-04): "I would like to have order codes on the schematic for all parts. also i would
like to have the jtag/usb pads pads drawing schematic ... maybe a correct way is to have a boardview". Done in the
tool: `tools/sch.py` (MPN shown by default, `padmaps:`), `tools/schcheck.py` (the lint sees sheet graphics held in a
KiCad group), `DRAFTING.md` (decision files: Fields, Pad maps, sheet keys, refusals; style 2.7, new 6.11, the
template note). Tested on copies in `work/schematic/tx2/`, put into `tools/` / `DRAFTING.md` in one write each
after checking the originals were unchanged since copied. No board decisions, templates or `out/` written; C's
sheets / templates not re-spaced (the drafters do that).

## 1. The order code under the Value

| What | How |
|---|---|
| Default | every placed part with an `mpn` shows Reference, Value, **MPN** (50 mil, the same layout rules: right of a vertical 2-pin part as three lines centred on the body; horizontal: Reference above, Value + MPN below; IC: above, MPN nearest the body) |
| Equal texts | an `mpn` equal to the `value` is not printed twice (C: U6 `MFI337S3959`, L3 `ECMF02-4CMX8`, J2 `59453-051110ECHLF`); `show: [MPN]` prints it anyway |
| Opt out | `hide: [MPN]`; a field the part does not have (MPN, Manufacturer) is never shown, even with `show:` |
| `field_at` | given for the Value but not the MPN: the MPN goes one line (100 mil) under the Value, same justification (C: R3, X1); `field_at: {MPN: ...}` places it alone |
| Multi-unit (U2, 7 units) | KiCad stores the fields per placed unit, each with its own visibility, and plots them so (tested: `kicad-cli sch export pdf` of C, `LPC4330FET100,551` printed on page 2 only, under U2A; U2B-U2G show Reference / Value only). The tool shows the MPN on ONE unit: the one with `show: [MPN]`, else the lowest placed unit (U2A, Power sheet); a warning when several units ask for it |
| Colour | KiCad draws extra fields in its "Fields" colour (magenta), Reference / Value in teal: KiCad's standard look |

Implementation: `place_fields` runs after every sheet is drawn (`Drawing._fields`, so the unit choice sees all
sheets). `schcheck.py` lint already reads every visible field: it lints the MPN (`field MPN` in its findings). The
review page (`sch_review_html.py`, kicad-cli SVG) and the PDF export show it (checked in the SVG text and
`pdftotext`).

**C, lint before / after** (`tools/schcheck.py --no-erc --no-parity`):

| Build | Lint |
|---|---|
| old tool (`work/C/schematic/tx2_orig`) | 0 problems, 0 style notes |
| new tool, C's parts as they are now (`tx2`; the order codes oc2 / oc3 found are already merged in the working tree, passives included) | **24 problems, 1 style note** (text_overlap 15, text_over_wire 8, text_over_body 1; field_on_own_body 1): Camera 12, Power 8, MCU 3, USB 2 |
| worst case: every R / C given a dummy 18-character mpn (`tx2_worst`, `run_dummy.py`: in memory, the parts files untouched) | **30 problems, 1 style note** (text_overlap 18, text_over_wire 10, text_over_body 2): Camera 13, Power 9, USB 6, MCU 3 |

Where (list `work/schematic/tx2/lint_worst.txt`): the decoupling rows at 500 mil (Power C8-C10, Camera C3 / C15,
C4 / C16, C5 / C17, MCU C20 / C21): neighbours' codes overlap; codes crossed by the next vertical wire (C10, C19,
C15-C17, R2, X1); R22 / R11 codes on U2 / U6 bodies; R5's Reference moved up onto a wire (`fields: above` with
three lines); L2's code on its array body. **The style table 2.4 (500 mil shunt rows) no longer holds a code of 18
characters (880 mil)**: 2.7 now says "leave room for 20 characters (about 1000 mil)" and "`fields: above` when a
wire runs within 250 mil below" (was 150: the MPN is a third line); 2.4 is sg's / the drafters'.

Also seen: parity on C lists 37 "Missing symbol field 'MPN' in footprint": `out/C/C.kicad_pcb` was built before the
codes were merged; a PCB rebuild writes them (draw.py), not a tool matter.

## 2. Pad maps (`padmaps:`)

```yaml
padmaps:
  - {ref: J1, at: [10500, 1000]}     # optional: view: bottom | top, scale, names: {pad: text}, names_rot: 0 | 90,
                                     # title, id (templates' omit)
```

- Drawn from the board's own footprint (`Design.footprints`) with the part's `at` / `rot` / `side` through
  `decisions.Design.place` (the PCB build's geometry, the pad's own `rot` included): pad outlines as KiCad sheet
  graphics (`circle`; `rectangle` for an axis-aligned rect; polylines + arcs for oval stadiums and roundrects;
  closed polylines for chamfrect / custom / turned rects), the pad number inside (centred), the name outside, a
  filled pin-1 dot beside pad 1 away from the field, the title, a solid frame (top-left = `at`, size in 100 mil
  steps, printed as an `info` line). Everything is put into one KiCad **group** "Pad map J1" (KiCad 10 schematics
  support `(group "name" (uuid) (members ...))`: tested, kept by `sch upgrade`, a misspelt token fails to load), so
  the map moves as one item in the editor and the lint knows its members. No symbol: nothing in the BOM, netlist or
  parity (C with the map: ERC 0 left (8 accepted), netlist 68 / 68, the same as without).
- **view**: default the part's side. `bottom` = top view mirrored left <-> right (the board turned over about its
  vertical axis, as kicad-cli `--mirror` shows it). J1 is on the bottom on B / C and on the TOP on A / D (their
  parts files), so A / D get "top view" maps.
- **scale**: default the whole number making the pitch >= 300 mil (J1: x 6, 50 mil -> 300 mil; D's measured 49.9
  mil pitch also x 6).
- **names**: `names:` > the PCB net (`nets.yaml`) without its `/<sheet>/` path > `nc`; a `Net-(...)` /
  `unconnected-(...)` net is an error naming the pad and asking for `names:`. Rows (1-2): top row's names above,
  bottom row's below; columns (1-2, more rows): left / right; a field of more rows AND columns is refused (U2's BGA,
  U4's DRV land). `names_rot` default: horizontal when every name fits between its row neighbours, else 90
  (reading upwards: J1's `USB_DP_CONN` is 540 mil at a 300 mil pitch).
- Template use: `{ref: T_J1, ...}` mapped by `refs:`, dropped with an omitted ref or by `id`; an unmapped `T_` ref
  is refused. Pair projects: the default title and group carry the ref prefix (`A_J1 pads, top view, ...`,
  `pair_test.py`).
- Tool warnings: the part has no unit on the sheet; a symbol, wire, label, power symbol or text lies on the map.

**Orientation check** (C, bottom view; `padmap_vs_pcb.png`): `kicad-cli pcb export pdf --mirror --layers
B.Cu,B.Silkscreen,B.Fab,Edge.Cuts --sp` of the build's PCB copy (`work/C/schematic/tx2_pm/C.kicad_pcb`, a copy of
`out/C`): in both, the top row reads 9 7 5 3 1 left to right and the bottom row 10 8 6 4 2; pad 1 is the pad
nearest U2 (U2's corner up and right of it) with the printed pin-1 dot right of it, where the map has its dot;
pads 9 / 10 face the left mounting hole; the bottom row (2-10) runs along the board's lower edge. The same check on
B (bottom view, `padmap_B.png`) and on A / D (top view, F layers, `padmap_A.png`, `padmap_D.png`: two columns of 5,
pad 1 top-left beside U2's corner, names left / right; A's roundrect pad 1 and D's custom pad 1 drawn as their land).

**Lint** (`schcheck.py`): before, it saw the pad map's TEXTS (free texts are linted against texts, bodies, wires)
but no sheet graphics (rectangles, circles, arcs, polylines were not read: neither block frames nor a map's
pads). Now it reads sheet graphics and groups: each group holding graphics is a **drawing** (box over its graphics
and texts); new problems `text_over_drawing` (a text not of the group), `wire_over_drawing`, `symbol_over_drawing`,
`pin_over_drawing`, `drawing_over_frame` (a dashed block frame's line through it), `drawing_overlap`; the summary
counts "N drawings". Ungrouped graphics (block frames) are not checked otherwise: C's lint is unchanged by it.
Tests: the map in the widened block (`tx2_pm`): 0 drawing findings; the map dropped onto J1's wiring (`tx2_pmbad`):
17 wire, 5 symbol, 8 text findings + the tool's 3 warnings; outside the narrow frame: `drawing_over_frame`; two maps
on one spot: `drawing_overlap`.

**For dm (C's MCU sheet; not written by me)**: in `schematic_common/templates/mcu_system.yaml`, frame "Reset and
debug" `size: [6800, 3000]` -> `size: [9300, 3000]`, and

```yaml
padmaps:
  - {ref: T_J1, at: [9800, 300]}     # J1's pad map right of R3, in the Reset and debug frame (style 6.11)
```

(C: map frame [10500, 1000] - [12200, 3000] mil on the sheet, 1700 x 2000; R3's VDD comb 700 mil to its left, 300
mil to the frame line; A / D's top-view maps are 1900-2000 x 1800, so 9300 keeps 300 mil there too). Tried with
9000 in `work/schematic/tx2/templates/mcu_system_tx2.yaml` (`padmap_block.png`).

## Tests

| Test | Result |
|---|---|
| `tools/sch.py --lib --gallery` | 12 symbols, 0 errors, 0 warnings; gallery sheet byte-identical to the old writer's |
| selftest (`sch.py selftest --work tx2` + schcheck) | ERC 0; parity the 2 known (R3 empty value, J1 `symbol: none`); netlist 2 / 2; lint 0 |
| `tools/sch.py C --work tx2` | 0 errors, 0 warnings; ERC 0 left (8 accepted); netlist 68 / 68 same pads; lint 24 / 1 (section 1) |
| Regression `regress.py` (old vs new writer, 11 decision sets: selftest, tw's A_sch / orient_sch / C_dnp, sg's A sample, C's own, isr_sch, A / B / D / st turn tests) | same exit codes; every item equal except the symbols of parts that now show their MPN (C 53, sg's A 24, tw A 5, orient 15) |
| Pad map on C (`C_pm`, template copy) / A, B, D (`pm_test/<B>`, J1 + map) | 0 errors; ERC / netlist on C unchanged; pictures below |
| Options (`C_pm_opts`): C's J1 `view: top` + `names` override + title, X1 (2 x 2, names given, horizontal), R19 `scale: 12` | written; `padmap_options.png` |
| Refusals (`C_pm_err` + `templates/mcu_system_tx2bad.yaml`) | bad view, scale, names_rot, unknown pad in names, part not on the board, off-grid `at`, unlabelled net (`R19 pad 2 ... Net-(U4-FB)`), 12 x 10 field (U2), unmapped template ref `T_J9`, unknown key |
| Pair (`pair_test.py`: tw's S304_half + A pair with a J1 map on A) | written, kicad-cli loads it; title `A_J1 pads, top view, 1.27 mm pitch`, group `Pad map A_J1` |
| Review page `sch_review_html.py C --work tx2_pm` | written; the sheet SVGs hold the MPN texts and the map's names |

## Pictures (`work/schematic/tx2/`)

- `mpn_passive.png`: C's LDO block: C14 `1uF` / `GRM155R61C105KA12D`, C2, C7, L27, U1 `LP5907SNX-2.8/NOPB`.
- `padmap_vs_pcb.png`: the J1 map (bottom view) next to C seen from the bottom (mirrored B layers).
- `padmap_block.png`: the map beside J1 in the widened "Reset and debug" block (U2B without MPN, R3 with it).
- `padmap_A.png`, `padmap_B.png`, `padmap_D.png`: the maps of A / B / D beside their PCB around J1.
- `padmap_options.png`: top view, names override, a 2 x 2 land, a scaled 0402.

Scripts: `run.py` / `run_check.py` (the copies as tools/), `run_dummy.py` (worst case), `regress.py`,
`picture.py`, `picture_abd.py`, `pair_test.py`. Not tested: KiCad's GUI (not opened); the group is KiCad's file
format, loaded by the same code kicad-cli uses.
