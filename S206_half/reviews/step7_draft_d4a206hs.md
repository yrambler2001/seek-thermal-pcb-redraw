# S206_half step 7 (S4a): silkscreen and Fab marks -- drafter d4a206hs, 2026-12-03

Silk and Fab only (the mask is drafter d4a206hm's, in parallel; its in-progress openings were in my builds). Private
build `--work d4a206hs`. Helper scripts (report-only / file writing from my numbers) in the scratchpad `d4a206hs\`:
`inkprof.py` (printed ink box by row / column profiles), `px.py` (colour samples), `sheet.py` / `flip.py` (crops in
read orientation), `rbtext.py` (drawn ink boxes from the readback), `gen.py` + `write.py` (write the files; `at` / `w`
corrected from the readback), `inkscan.py` (undrawn ink-coloured spots).

## Files and entries
| File | Entries |
|---|---|
| `decisions/labels/bottom.yaml` | 24: **22 printed** (P3, U2, U3, U4, TP1, R1, R2, R3, R5, R6, R7, C1-C10, C13) + **X1, C11 hidden** (under the potting dome) |
| `decisions/labels/top.yaml` | 5, all hidden: U5 (the die), TH1, TH2, H1, H2 |
| `decisions/graphics/silk_bottom.yaml` | 5: GSB01 "PCB1830", GSB02 "REV 2", GSB03 "206", GSB04 U3's pin-1 dot, GSB05 a dot below R7's label |
| `decisions/graphics/fab_bottom.yaml` | 4 on **B.Fab**: GFB01 "94V-0", GFB02 "1220" (date code), GFB03 "JK1", GFB04 the filled triangle |

**The sensor side prints nothing** (F.Mask overview `ov_F.png`: gold windows, the olive die window, mask; `inkscan.py`
on F.Mask finds only the edge band, hole rims and the TH1 ring).

## How it was measured
- Photo B.Mask (on B.Cu within 0.1; fab_shift silk 0 = taken as printed). Ink edge = **blue channel thr 165** (ink b
  ~235, mask over copper ~108, over laminate ~85: the 50 % level); the openings' finish is also bright in b, so every
  box was chosen on a view.py crop to hold one text and no opening.
- `inkprof.py`: every 0.5-1 mil row / column of the box; via discs (r 9-10.5) left out (the gold rings read as light
  as ink); thin glints of trace edges under the mask removed by a 2-mil opening; lines touching the box edge left out;
  each edge = the median of the 3 outermost clean lines. Where an edge still ran into a glint or a via ring I used
  `measure.py edges` cuts or the class height (named per label in its note).
- Reading direction: every text on this face (designators, board texts, fab marks) reads from below along +y with its
  top towards -x: **rot 90, mirrored** (checked with a test build: rot 90 reads upright from below, 270 upside down).

## Designators (22 printed)
**Class**: printed ink height **19.85** (mean of the 18 labels with both x edges clean, range 19.45-20.3; the survey's
19-21) -> drawn h + thick = **19.35** (ink spread 0.25 per side); printed strokes 5.4-5.8 are bolder than KiCad allows:
thick = KiCad's cap 0.25 x min(h, w), at most **3.85 (h 15.5)** = the survey's 15.5 / 3.9. **w per label** so the drawn
string is the printed length - 0.5 (13.6-16.8). `at` from the readback: drawn ink box = printed box - 0.25 per side,
residual < 0.02 after 3 builds; x aligned on the base side (KiCad's "4" rises ~0.7 above the cap line: C4 / U4 drawn
0.72 taller on the cap side).

| Label | Printed ink box x / y (mil) | x edges |
|---|---|---|
| C1 | 163.05-182.90 / 289.30-314.60 | base measured, cap = class (V015's ring) |
| C2 | 163.30-182.90 / 321.30-352.00 | both |
| C5 | 162.60-182.70 / 358.20-387.30 | both |
| C4 | 162.60-182.70 / 395.20-424.80 | both |
| C7 | 162.40-182.50 / 431.00-460.10 | both |
| C6 | 162.75-182.60 / 465.10-494.85 | base measured, cap = class (V040's rim) |
| U3 | 187.80-207.40 / 433.70-461.90 | both |
| C9 | 132.60-152.30 / 588.90-617.90 | both |
| C10 | 166.50-186.60 / 586.40-631.40 | both |
| TP1 | 385.00-404.80 / 355.50-392.40 | both |
| R6 | 384.75-404.30 / 408.10-436.10 | both |
| R7 | 384.60-404.45 / 443.80-473.20 | cap measured, base = class (on a trace edge) |
| U4 | 373.75-393.20 / 520.20-550.30 | both (edges cuts) |
| C13 | 384.10-403.90 / 581.30-624.00 | both |
| R1 | 354.80-374.50 / 259.40-284.70 | both |
| R3 | 494.00-513.50 / 218.60-245.70 | both |
| U2 | 573.00-592.60 / 132.40-161.40 | both |
| R5 | 635.05-655.30 / 136.60-165.10 | both |
| C3 | 671.10-691.20 / 138.70-165.40 | both |
| C8 | 639.75-659.60 / 24.10-52.40 | base measured, cap = class -- **doubtful** (blobby round V001) |
| P3 | 561.70-582.00 / 177.60-206.80 | both |
| R2 | 37.90-57.75 / 464.50-492.70 | cap measured, base = class (trace glint) |

The C1-C6 labels (and P3, C8, R2) are printed over tented vias; the fab clipped the ink ~0-2 round some rings
(not drawn, survey g4m206); the labels lie over those vias as printed. No drawn silk overlaps a B.Mask opening of the build (the mask drafter's
openings at the time, 106 shapes; closest C13 2.6, TP1 3.8, C10 3.05, U2 4.1; shapely on the readback).

## Board texts (B.SilkS) and dots
| Id | Text | Printed ink box x / y | Printed height / stroke | Drawn size [h, w], thick |
|---|---|---|---|---|
| GSB01 | "PCB1830" | 210.3-249.0 / 208.5-426.4 | 38.7 / ~5.9 | [32.80, 33.22], 5.40 |
| GSB02 | "REV 2" | 260.4-299.15 / 258.0-399.6 | 38.75 / ~5.9 | [32.85, 33.53], 5.40 |
| GSB03 | "206" | 519.1-578.3 / 471.35-607.3 | 59.2 / ~10.8 | [48.40, 49.60], 10.30 |

- The survey's sizes (~45 / ~63 tall) were rough: re-measured 38.7 and 59.2.
- **"REV 2" has a gap of ~26 mil (one character) between V and 2** on the photo (R 258.0-287.0, E 290.5-317.5, V
  317.5-346.5, 2 372.2-399.6): drawn as "REV 2" (with a space; KiCad's space then fits the printed gap: w 33.5 vs
  line 1's 33.2). The survey / docs write "REV2".
- "206" is printed in an octagonal (chamfered) stroke font; drawn in KiCad's font at the printed box (as B's logo
  letters); its 6's base-side half lies under H2's scorch.
- **GSB04** U3's pin-1 dot: measure.py circle (b 165) centre (196.42, 469.63), d 12.67 -> drawn d 12.17.
- **GSB05** a small round dot just below R7's label at (388.03, 480.64), d 6.92 -> drawn d 6.42: printed ink, purpose
  unknown (no polarised part beside it).

## Fab marks (B.Fab, not printed)
| Id | Mark | Printed ink box x / y | Drawn |
|---|---|---|---|
| GFB01 | "94V-0" | 219.4-243.9 / 7.4-96.2 (stroke ~7.4) | [19.42, 18.32], 4.58 |
| GFB02 | "1220" (date code; taller than 94V-0, same row) | 213.9-243.8 / 98.5-187.0 | [24.10, 24.12], 5.30 |
| GFB03 | "JK1" (J under H1's scorch, K half scorched) | the 1: 185.1-213.15 / 123.7-136.2; K to y 115.0 | [22.05, 22.29], 5.50; w / at fitted to the 1's end and the K's end |
| GFB04 | filled triangle (points to -x) | sides fitted on 6 cuts each, base x 213.4, ink apex 183.9 | sharp triangle inset 3.5 + 6.5 stroke, filled (outer edge = printed - 0.25, corners r 3.25) |

Not drawn: a UL logo probably sits under H1's scorch before "JK1" (S206_full prints its UL logo there); one ink
remnant at (186, 15) (x 178.5-194.5, y 11.8-18.0) by the top edge, beside the scorch -- probably the logo's edge, its
shape not readable.

## Checks
- `draw.py S206_half --work d4a206hs --drc`: no PROBLEM line, readback 0 differences.
- **DRC 224, unconnected 0** (+ EX01 excluded): the baseline's 1 annular_width (H1) + 2 track_dangling unchanged;
  **22 text_height** = my 22 designators (h 15.5-15.9 under KiCad's default minimum 0.8 mm; as B's 73: step 8's
  `min_text_height`); no text_thickness (3.4-3.85 > 0.08 mm), no silk_overlap / silk_over_copper / silk edge item;
  **199 solder_mask_bridge** all from the mask drafter's in-progress windows (R2's at (16.8, 375.3), R3's at (461.2,
  251.8), ...), none from my files.
- `maskcheck.py S206_half B` (whole side, with d4a206hm's openings of that moment): **SILK+ 31 blobs, 1103 mil^2**, all
  glyph-shape differences between the original fonts and KiCad's, none from a misplacement: "206" 620 (the octagonal
  0 / 6 vs KiCad's round ones; the 6's part under the scorch), the board texts 282 (KiCad's "1" base bar in PCB1830
  where the printed 1 has none: 93; the R's leg 57), designators ~200 (the "1" base bars of TP1 / R1, the C's tops of
  C10, the 3s' ends of C13, each <= 36). WHITE in the text boxes: the printed strokes are ~1.6-2 wider than KiCad's
  cap (mostly under the 1.5 tolerance), counters filled by the blobby ink (TP1's P, C9's 9), trace-edge glints,
  land openings / windows (the mask drafter's), the fab marks (B.Fab is not silk, so they all read WHITE).
- `inkscan.py` (ink-coloured spots no drawn silk / fab covers, >= 6 mil^2): the potting dome's reflections (x 328-389,
  y 109-154), the glyph differences above, JK1's printed 1 stem 2-3 wider than KiCad's (75 mil^2, B.Fab), the remnant
  at (186, 15): nothing else printed on this face.
- Crops (all in `work\S206_half\views\d4a206hs\`): **`ov_B.png`** (B.Mask + B.SilkS / B.Fab drawn), **`ov_F.png`** (F,
  nothing drawn, nothing printed); `chk_lab1.png` / `chk_lab2.png` (every designator and both dots over the photo),
  `chk_text.png` (board texts, "206", the fab marks; read orientation), `chk_one.png` (the labels ending in 1),
  `mc_B.png` / `mc_206.png` / `mc_pcb.png` / `mc_capcol.png` / `mc_mid.png` (maskcheck pictures).

## For the user / the reviewer
1. **"REV 2" with a space** (the printed gap) vs the docs' "REV2".
2. **C8's label is blobby** round V001 (the C barely readable); drawn as step 3 read it. **C9's 9** is printed with
   its loop nearly closed (looks like an 8 / 6): kept C9 (step 3, by elimination).
3. **GSB05**, the small dot below R7's label: printed, purpose unknown -- keep or drop?
4. The fab's **UL logo** (probably under H1's scorch) is not drawn; "JK1"'s J is drawn where the scorch hides it.
5. "1220" read as the fab's date code (week 20 / 2012 style, as S206_full's "0820").
6. Step 8: the 22 text_height items (KiCad's default 0.8 mm minimum; B / C set `min_text_height` / `min_text_thick`).
