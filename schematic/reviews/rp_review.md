# RP review: bead-array order codes and replacement parts (independent reviewer, 2026-12-07)

Checked against SCHEMATIC.md "After the stage: bead-array order codes and replacement parts (RP, 2026-12-07)" (the
user's table), by reading the published files (out/<B>/, out/<B>-jlcpcb, out/<B>-pcbway, out/<B>/fab/*/assembly,
out/pairs/<stem>/, out/review_sch_<B>/<B>_schematic.pdf). Nothing was rebuilt; my scripts read the files with
tools/sexpr.py (my scripts were in the scratchpad, not in the project).

## Findings

| # | Board | File | What is wrong | How I saw it |
|---|---|---|---|---|
| F1 (low, PCB fill) | S304_full_27 (faithful) | out/S304_full_27/S304_full_27.kicad_pcb and the B.Cu gerbers made from it | The B.Cu fills of two via pad zones, PZB_V009 (/Sensor/CAM_DATA2) and PZB_V005 (/Sensor/CAM_DATA3), are not the same as on the board before RP: the edge between them moved by up to 0.025 mm (1 mil; area +-0.004 mm2) near x 109.3-110.0, y 107.1-107.4 mm. The gap between the two fills is still 0.132 mm (before: 0.132), and DRC is 0/0. Every other item matches: pads, tracks, vias, zone outlines and copper graphics. | My own check compared the board with the pre-RP copy work/S304_full_27/schematic/rp3_0/S304_full_27.kicad_pcb, fill against fill (shapely). The build's own log shows the same: work/schematic/orch/rp_same_S304_full_27.log ("fills ... 2 DIFFERENCES", PZB_V005 / PZB_V009 "edges up to 1.00 apart"), and rp_shared.out line 97 has samecopper S304_full_27 exit 1, "4 differences": 2 are the intended L1/L2 silk glyphs, 2 are these fills. Cause: the two zones have the same priority (3) and their outlines are 0.064 mm apart, which is less than the clearance, so the zone that fills second is pulled back. Every build writes the zones in a new order with new uuids (A: 1 of 793 zone uuids kept; S304_full_27: 1 of 182), so this is fill noise from one build to the next, not a result of the RP data. A shows the same noise at 0.003 mm and C at 0.002 mm. The variants could not be checked for this: no filled pre-RP variant board was kept. **Decision for the user:** accept it as fill noise, or (later, with the user's word) raise the priority of one of the two pad zones so the fill comes out the same on every build. |
| F2 (minor, readability) | S304_full, S304_half, S304_full_27 (and the pair sheets S304_full_A / S304_half_A / S304_full_27_D) | sensor sheet: S304_full p.4, S304_half p.4, S304_full_27 p.3 of out/review_sch_<B>/<B>_schematic.pdf | Each array's 4-line field block now sits halfway between its own array and the array below it: about 3.2 mm from its own body and about 3.2 mm from the next body. Before RP the block had 3 lines, so it was about 5.7 mm from the next body. R1 on the same sheet has its fields *above* the symbol, so a reader can take the L1 block as the label of the DATA0-3 array below it. What saves it: the block starts with "L1" / "L2", and L3's block hangs below the last array. There are no overlaps and every line is readable. | Rendered at 150 dpi (crops out/rp_review/S304_*_arrays.png). I measured on the renders (0.169 mm/px at 150 dpi): about 19 px from the body to the "L1" line and about 18 px from the "Replacement MPN" line to the next body. The .kicad_sch agrees: S304_full L1 at y 45.72 (body to 49.53), ref at 53.34, Replacement MPN at 60.96, L2's body starts at 64.77. Possible fix: move the arrays one more grid step (2.54 mm) apart, or put the block beside each symbol. The user decides; it is visible at 1x. |

## Per check

1. **Schematic symbols: no findings.** On all six boards every array has Value, MPN, Manufacturer, Replacement MPN and
   Replacement Manufacturer exactly as in the user's table: A L2/L5 BK20104M121-T + BLA2ABD121SN4D; C L2/L5 BK20104W121-T + BLA2AAG121SN4D;
   D L2/L5 BK20104M241-T + BLA2ABD221SN4D, 240R@100MHz; S304_full_27 L1/L2/L3 MZA2010Y241C TDK + BLA2ABD221SN4D,
   240R@100MHz; S304_half / S304_full L1/L2/L3 BK20104S121-T + BLA2AAG121SN4D, 120R@100MHz. The Datasheet belongs to the main part
   (Taiyo Yuden detail?pn=<main MPN>; TDK: mm.digikey.com/.../MZA2010.pdf, a Digi-Key copy rather than TDK's
   own page). The Description says 4 x 120R or 4 x 240R to match. Replacement MPN is shown with its field name ("Replacement MPN: ..."), at
   1.27 mm like the other fields, one line under the MPN. Replacement Manufacturer is hidden. On S304_full_27 no symbol or text
   names U1/U2 for an array. The only U1 left is "D's U1 LDO" in a root text, which is D's own part. The connector and root sheets say "filter arrays
   L1-L3".
2. **PCB footprints: no findings** on the 18 boards (6 boards x faithful / jlcpcb / pcbway). The footprint properties
   carry the same 7 fields, including Replacement MPN / Replacement Manufacturer (hidden; only the reference is printed).
   Every array's model is ${KIPRJMOD}/3dmodels/TaiyoYuden_BK20104M121-T.step, and all 24 copies of that file are byte-identical
   (md5) to A/models and sensors_common/models. On the S304_full_27 silk, B.SilkS reads L1 / L2 (render:
   out/rp_review/S304_full_27_silk.png), in the same place, size and stroke as the old U1 / U2 (rp3_0 copy compared). There is no U1/U2
   footprint and no gr_text naming one. Copper: tracks, vias, pads, zone outlines and Cu graphics are the same on all 18 boards
   as in the pre-RP builds (rp0 / rp3_0 copies, sc2/sc3/sync drafts; net names compared by pad, U1->L1 / U2->L2
   mapped). For fills see F1.
3. **BOMs: no findings.** In the standard BOMs (faithful, pcbway) the array rows carry the right Replacement MPN /
   Manufacturer, and every other row has those two columns empty. The JLCPCB BOMs show only the main part
   ("<value> <main MPN>"); "BLA2" appears in no JLCPCB BOM. Every BOM row matches the board's footprint fields.
   No non-array row differs from the pre-RP data: compared against the pre-RP boards' fields, and for C against the pre-RP schematic
   work/C/schematic/tq_C. Row counts are the same as in the last pre-RP fab logs: A 28, C 40 (sc1b), D 33, S304_full 8,
   S304_half 11, S304_full_27 7. fab.write_bom only gained the two columns; its grouping is unchanged for parts with no
   replacement. The S304_full_27 CPL and pos files list L1/L2/L3 in the old places.
4. **Pair projects: no findings.** A_L2/A_L5 (all four A pairs), S_L1-S_L3 (S304_full_A, S304_half_A,
   S304_full_27_D) and D_L2/D_L5 carry the board's fields, Replacement MPN shown. S304_full_27_D has no S_U1/S_U2. Its
   netlist XML has the Replacement fields.
5. **PDFs:** A, C and D (camera sheet p.5) read cleanly: the block sits above or below its array and is clearly its own. On C,
   the L2 block's last line ends about 2 mm short of the CAM_DATA0 riser: tight, but nothing overlaps. Sensor sheets: F2.
6. **Old names: no findings.** In the published files for C, D, S304_* the name BK20104M121-T appears only in the 3D
   model file name, its path and the STEP exports (as the user decided). It also appears on A and in the pairs' A sheets,
   because A keeps that part. There are no specSheet?pn= links anywhere in out/<B>, the variants, out/pairs or the review pages. The fab notes say "L1 stroke",
   not U1.

Crops for the user: out/rp_review/A_arrays.png, C_arrays.png, D_arrays.png, S304_full_arrays.png,
S304_half_arrays.png, S304_full_27_arrays.png, S304_full_27_silk.png (B.Cu + B.Silkscreen, mirrored = seen from the
component side).

## F2 re-check (2026-12-07)

**F2 is resolved.** I checked the published PDFs (built 03:21-03:22, after the fix): the sensor sheets S304_full p.4,
S304_half p.4, S304_full_27 p.3, and the pairs S304_full_A p.5, S304_half_A p.5, S304_full_27_D p.4. I rendered them at
150 dpi and judged them at 1x.

- **Each block now plainly belongs to its own array.** Ink rows in the filter column, in px at 150 dpi (the same on all
  six sheets, +-1 px): from the body/pins to the Reference line is **10-11 px** (about 1.8 mm). From the "Replacement
  MPN" line to the next array is **37-38 px** (about 6.4 mm); before the fix these were 19 / 18 px. L3's block is
  33 px clear of the frame line. Each array with its four lines now reads as one group, with a clear gap before the
  next one. The blocks stay centred under their bodies, in line with R1's block.
- **No new findings.** I see no overlaps and no crowding. The [n] page references and the DATA / CAM_* labels stay
  where they were relative to their arrays. The "Camera bus filters" frame now ends at page y 720 px. It stays well
  inside the border and far from the title block, and every text is inside it. The die block and its frame are
  unchanged. On S304_half the [5] CAM_ARESET_N label above L1 is unchanged and clear. The pair sheets match their
  boards, apart from the S_ prefixes and the [3,10] / [3,11] / [3,9] page references, which fit with room to spare.

New crops (same framing as before, x 102-527 at 150 dpi; 45 px taller because the frame grew by 300 mil):
out/rp_review/S304_full_arrays.png, S304_half_arrays.png, S304_full_27_arrays.png (from the published PDFs).
