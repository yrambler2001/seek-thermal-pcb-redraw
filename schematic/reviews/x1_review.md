# X1 review (reviewer x1r, 2026-12-10)

Scope: the user's two requests of 2026-12-10 (S206_half X1 16 MHz, S304_half X1 24 MHz, "similar to one used
elsewhere"; the note "16MHz is 8FPS, 24MHz is 9FPS"), agent x1a's work (`schematic/reviews/x1_data.md`), the
orchestrator's shared rebuild (`work/schematic/orch/x1_shared.sh` / `.out`, then `x1_text.sh`) and the uncommitted
diff. I checked only: nothing changed except `out/x1_review/` (crops) and this file.

**Verdict: PASS.** There are no errors and no majors. Every published output carries the right part, and 16 MHz /
8 FPS and 24 MHz / 9 FPS are never swapped. No "?MHz" or "to be supplied" is left in any published X1 text. The four
minor findings are all in records that are not published.

## 1. Published outputs match the user's words: OK

| Where | S206_half | S304_half |
|---|---|---|
| Sensor sheet symbol X1 (`out/<B>/<B>_sensor.kicad_sch`) | Value 16MHz, MPN ECS-2520MV-160-BN-TR, Manufacturer ECS Inc., Datasheet ECS PDF, Description "... 16 MHz ...; the sensor runs at 8 FPS" | 24MHz, ECS-2520MV-240-BN-TR, ECS Inc., ECS PDF, "... 24 MHz ...; 9 FPS" |
| PCB footprint X1 (faithful, -jlcpcb, -pcbway) | Same 5 fields; model SG210 (unchanged) | Same 5 fields; SG210 |
| BOM faithful / pcbway | `11,1,X1,16MHz,ECS-2520MV-160-BN-TR,ECS Inc.,,,"...8 FPS",...` | `11,1,X1,24MHz,ECS-2520MV-240-BN-TR,ECS Inc.,,,"...9 FPS",...` |
| JLCPCB BOM | `16MHz ECS-2520MV-160-BN-TR,X1,...` | `24MHz ECS-2520MV-240-BN-TR,X1,...` |
| pos / CPL | X1 16MHz, placed, bottom | X1 24MHz, placed, bottom |
| Pair projects (S_X1 in sheets and `<pair>.xml`) | All 5 fields as the board | All 5 fields as the board |
| Sensor note | "X1 = 16 MHz: the sensor runs at 8 FPS" | "X1 = 24 MHz: the sensor runs at 9 FPS" |
| Overview line | "X1: 16 MHz oscillator, the sensor runs at 8 FPS; order code chosen for the type (2.5 x 2.0 mm XO)." | Same with 24 MHz / 9 FPS |
| "No code" list | X1 removed | X1 removed |

- **Placeholders gone.** I searched for "?MHz", "to be supplied", "frequency unknown" and "frequency not read" in all
  of these (pdftotext for the PDFs): `out/S206_half`, `out/S304_half`, their `-jlcpcb` / `-pcbway` boards, the fab
  sets (BOM, pos, fab_notes, drawing PDFs), both pairs, the review pages (sheet SVG texts) and the four schematic PDFs.
  None found. The pair PDFs and pages carry the same new texts. A's own "24MHz" in the pairs is A's crystal A_X1,
  which is correct.
- **History, not published design:** `out/review_sensors/g5_choices.html` still shows "to be supplied" in the G5
  question the user answered on 2026-12-03.

## 2. The part: OK

I read the ECS-2520MV datasheet, Rev. 2026, 2 pages, from the URL in the Datasheet field. It returns an
application/pdf.
- **Code form:** frequency code 160 = 16.000 MHz and 240 = 24.000 MHz; both are in the "Developed frequencies" table
  on page 2. B = +-50 ppm, the "BN Opt" row in the electrical table; stability includes tolerance, temperature,
  supply, load, reflow and aging. N = -40..+85 C. -TR = tape and reel, 3K.
- **Package:** 2.5 +-0.1 x 2.0 +-0.1 x 0.8 +-0.1 mm, 4 pads.
- **Pad connections:** 1 Tri-state, 2 Gnd, 3 Output, 4 Vdd. Pin 1 at >= 0.7 Vdd or NC is active; at <= 0.3 Vdd it is
  high impedance.
- **Supply and output:** 1.6-3.6 V, so 2.8 V is inside. HCMOS / CMOS output, 15 pF load, VOL <= 10 % / VOH >= 90 % Vdd.
- **Current:** the max current table matches x1a. In the "~19 MHz" column it is 4.5 / 5.5 mA at 2.5 / 3.0 V; in the
  "~39.9 MHz" column 5.5 / 6.5 mA.
- **Codes exist and are active (DigiKey):** ECS-2520MV-160-BN-TR is Active, 16 MHz, 1.6-3.6 V, +-50 ppm,
  -40..85 C, 1,826 in stock, 19 weeks. ECS-2520MV-240-BN-TR is Active, 24 MHz, same ratings, 0.90 mm max height,
  65,102 in stock, 19 weeks.
- **Pin mapping is unique:** the wiring needs pins 1 and 4 tied together, and the board has pads 1-4 joined. In
  the bottom view the ECS pins run #1 TL, #2 TR, #3 BR, #4 BL. That is counter-clockwise from the top, as our type is
  (1 BL, 2 BR, 3 TR, 4 TL). Pins 1-2 lie along the 2.5 mm side in both. A part cannot be mirrored and a 2.5 x 2.0 body
  cannot turn 90 degrees, so pin k on pad k is the only fit. The published OE / GND / OUT / VDD nets are consistent:
  S_X1.1 and .4 on CAM_VCC2, .2 on GND, .3 on CAM_MCLK with the die's MCLK land (pair netlists).
- **Land check:**
  - Datasheet: terminals 0.78 x 0.68, inner gaps 0.95 / 0.65, suggested land 0.9 x 0.8 with the same gaps.
  - Our type `XO_4P_2.5x2.0_S`: 21.7 x 28.9 mil (0.551 x 0.734 mm) at +-35.5 / +-23.5 mil (+-0.902 / +-0.597 mm).
  - I recomputed x1a's table and it matches: inner gaps 1.253 / 0.460; outer box 2.355 x 1.928; overlap 0.551 x 0.639
    = 0.352 mm^2 (66 % of the terminal, 87 % of the land); toe -0.073 / -0.036; centre offsets +0.037 / -0.068 from
    the terminal and -0.023 / -0.128 from ECS's land.
  - One detail: the tolerance-corner minimum of 0.630 depends on the model. If a terminal keeps its 0.68 mm size and
    moves out with a +0.1 mm body, the y overlap drops to about 0.59. The verdict "fits, bottom-terminated, no toe
    fillet" stands.
- **"Similar to one used elsewhere":** A-D's X1 is the Murata XRCGB24M000F0L00R0, a passive 2.0 x 1.6 crystal. It
  cannot drive the die's MCLK alone (no OUT pin). So the user's assumption could not be taken literally, and choosing
  a CMOS XO is right. SCHEMATIC.md says so; the message to the user should too.

## 3. Nothing else changed: OK

- **Diff:**
  - S206_half / S304_half: parts X1 (value, mpn, manufacturer, datasheet, description, plus a dated note sentence);
    sensor.yaml note text and `omit` lists; root.yaml "No code" and X1 lines; symbols.yaml comments; fab.yaml
    assembly note (on S304_half also the L1-L3 code fix); README lines.
  - `mclk_osc.yaml`: `note_freq` removed, comments updated; `note_r1` stays at [-2000, 1600].
  - Footprint YAML: model-note sentence only; lands and model file are unchanged.
  - SCHEMATIC.md: the "After the stage" section.
- **Published sheets vs the pre-change baseline** (`work/<B>/schematic/x1a_0`, which equalled out/<B>):
  - Connector, power and flash sheets, `family.kicad_sym` and `sym-lib-table` are byte-identical.
  - Root: only the two text lines differ.
  - Sensor: only X1's Value / Datasheet / Description plus the new MPN / Manufacturer fields, and the one note.
  - No UUID or position changed elsewhere.
- **Pairs:** the A sheets are byte-identical to x1a's private pair builds. The board sheets differ from those builds
  only by the orchestrator's reworded notes.
- **Copper:** `x1_shared.out` gives samecopper "RESULT: IDENTICAL (largest number difference 0 board units)" six
  times: S206_half faithful / jlcpcb / pcbway and S304_half faithful / jlcpcb / pcbway. DRC is 0 / 0 everywhere
  (S206_half: 1 excluded as decided). The only non-geometry difference is X1's fields.
  - S304_half faithful's samecopper prints a read-back note: In1.Cu flashing differs on 19 GND vias. I checked the
    published `out/S304_half/S304_half.kicad_pcb`. All 19 vias (V001 ... V068) still carry
    `(zone_layer_connections "In1.Cu")`, the "before" state, so the board file did not change. The difference is
    only in the read-back.
- **Checks:** sch 0 / 0, ERC all accepted (14 / 2), parity 0 left, netlist 35 / 35 and 42 / 42 same pads, names 0,
  lint 0 / 0. Pairs: 0 unexplained, ERC 0 left, lint 0 (x1t logs after the rewording).

## 4. Drawing: OK

I rendered the published PDFs, `out/review_sch_<B>/<B>_schematic.pdf` (page 1 Overview, page 4 Sensor), and looked at
them at 1x.
- **X1 block:** X1 / 16MHz / ECS-2520MV-160-BN-TR, or 24MHz / ECS-2520MV-240-BN-TR, sit right-aligned under the
  symbol. They are legible and touch nothing.
- **Notes:** each note is legible, inside the frame and clear of everything.
  - S304_half: the note sits directly under the block, between the "Inferred" and "R1 not fitted" lines.
  - S206_half: the note sits in the frame's bottom-right notes column, under the "R1 not fitted" line. That is about
    95 mm from X1, as the template's comment intends, because the bus runs under the clock line. It names X1, so it
    reads sensibly.
- **Overview line:** last line of the Board frame, well inside it. It reads sensibly.
- **Pre-existing, outside this change:** the KiCad library symbol `Oscillator:ECS-2520MV-xxx-xx` draws its pin name
  "Tri-State" against the vertical "VDD" / "GND". That is the stock symbol's own graphics, unchanged here.

Crops at 250 dpi:
- `out/x1_review/S206_half_X1.png`: the X1 block through to the bottom notes, including "X1 = 16 MHz: ... 8 FPS".
- `out/x1_review/S304_half_X1.png`: the block and the notes.
- `out/x1_review/S206_half_overview.png`, `out/x1_review/S304_half_overview.png`: the Board frame with the "Parts" and
  "X1" lines.

## 5. Records free of usernames / local paths: OK

None of these contains a username, a drive path or a user-profile path:
- `x1_data.md`, both new rename maps, both README lines, SCHEMATIC.md's new section and every added diff line;
- the published sheets, review page data, BOMs.

The only paths are project-relative.

## Findings

1. **minor:** the records overstate the Murata point.
   - Where: `SCHEMATIC.md` ("After the stage", first bullet: "Murata makes no oscillators"); `x1_data.md` section 1
     ("Not Murata: Murata's timing devices are crystal units and ceramic resonators only, with no oscillator (XO)");
     the header comments of `schematic/rename/S206_half_x1.yaml` and `S304_half_x1.yaml` ("Murata ... makes no XO").
   - What: Murata's own timing-device pages list TCXO / VC-TCXO families. Those are clipped-sine RF references, not
     general CMOS XOs at 16 / 24 MHz in 2.5 x 2.0, so the conclusion (no suitable Murata part) stands.
   - Suggested wording: "Murata (A-D's crystal maker) offers no CMOS XO of this size (only crystals and TCXOs)".
2. **minor:** `x1_data.md` section 4 (sensor.yaml and root.yaml rows) quotes the first wording, which was not
   published.
   - x1_data.md quotes: "X1 = 16 MHz (the user's word): the sensor runs at 8 FPS" and "X1: 16 MHz, the sensor at
     8 FPS (the user's word); the order code is the designer's choice of a 2520 XO."
   - What was published after `x1_text.sh`: "X1 = 16 MHz: the sensor runs at 8 FPS" and "X1: 16 MHz oscillator, the
     sensor runs at 8 FPS; order code chosen for the type (2.5 x 2.0 mm XO)." The same holds for 24 MHz / 9 FPS.
   - x1a's pictures in `work/<B>/x1a/` also show the old wording.
   - SCHEMATIC.md has the published text. A one-line note in x1_data.md would keep the record true.
3. **minor:** the supply-drop arithmetic in `x1_data.md` section 1 counts only X1.
   - Statement: "That drops at most 0.07 V across R2's 10R line, so CAM_VCC2 stays >= 2.73 V".
   - CAM_VCC2 also feeds die U5 land 2 (VCC_2) and its decoupling through the same R2 element (pair netlist), so the
     real drop is larger by the die's current x 10 R, which is unknown.
   - Conclusion unaffected: 2.8 V nominal sits well inside 1.6-3.6 V even at tens of mA, and the original ran this
     way.
4. **minor:** the rewritten assembly notes keep a stale clause about U4.
   - Where: `S206_half/decisions/fab.yaml` and `S304_half/decisions/fab.yaml`, `assembly.note`.
   - What: the sentence rewritten in this round still says "U4 = 74AHC1G32GW (...) goes in the BOM by package and
     marking". U4 has had its order code since G5 answer 6a (BOM: `74AHC1G32GW,125`, Nexperia). This is the same kind
     of stale item as the L1-L3 clause the orchestrator fixed.
   - Not published: fab.py uses only `not_placed`, and fab_notes.txt does not carry this note.

Observations, no action:
- `out/review_sch_<B>/<B>_X1_parts.png` (2026-12-04, from SC3's question) are still in the two review folders. They
  are no longer referenced by index.html and are photos only, with no frequency text.
- Wording on the Overview, "order code chosen for the type (2.5 x 2.0 mm XO)", is acceptable. A reader learns that
  the code is a choice, not read from the unmarked can.
