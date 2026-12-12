# S206_half step 5: review of the outer-layer tracks (F.Cu, B.Cu), reviewer r3a206h, 2026-12-02

Build `--work s3a` (frozen copy). Seen: the photos (F.Cu through the mask, B.Cu sanded, the X-ray, the user's screenshot
comparison crop of step 3), `items.py`, `view.py`, `measure.py`, the ws2 surveyor's profile script `pw.py` (copper core,
r - b, `bg=4.5 core=2`) and the S206_half numbers of the width survey ws2. Not seen: the track files' notes, other
reviews, the netlist readings.

Reading rules used (DRAFTING "Width classes, sensor boards"): B.Cu design = raw (gray, local Otsu, `measure.py cut
--len 10..12`) + 0.25; F.Cu under the mask design = core (r - b) + 0.5; bare gold + 0.5. Classes thin 3 / mid 7 / wide 9,
own 3.94 for the F supply traces. "off" below = the photo centreline minus the drawn one, across the run.

Batch cuts: a helper script that runs `measure.py cut`'s method (B.Cu) or `pw.py`'s core method (F.Cu) across every
drawn segment every 1.5-6 mil, skipping points inside lands / rings and within 3 mil of a corner (it decides nothing,
only measures at those points). Crops in `work/S206_half/views/r3a206h/`.

## Summary

| Layer | Tracks | Cuts | Wrong | Doubtful | OK |
|---|---|---|---|---|---|
| F.Cu | 15 (45 segments) | ~130 (93 batch + 38 single) | 1 (W1) | 0 | 14 |
| B.Cu | 55 (139 segments; 8 of them supposed copper under the potting) | ~330 (255 batch + ~75 single) | 0 | 0 | 55 |

`trackcheck.py` F.Cu: 12 groups joined, F1 (13 members, the pour) not drawn yet, no EXTRA JOIN, no loose. B.Cu: 32
groups joined, B1 (GND pour, 39 pieces) open, no EXTRA JOIN, no loose: as expected before step 6. The brief lists no DRC
clearance item involving a track, so there was no gap to check on the photo; the closest drawn gaps I looked at (the
fan's diagonals, 4.93) match the photo (below).

## Wrong

### W1 -- F.Cu V031 -> U5.2 (CAM_VCC2, "F12") is thin, not the 3.94 supply width

- **Drawing:** track (242.19, 406.19) -> (275.88, 372.499) -> U5.2 (287.29, 372.499), `w 3.94`.
- **Photo, across the run** (`pw.py`, r - b core, profile at 45 deg, i.e. perpendicular to the diagonal):
  (255.97, 392.41) **2.49**, (262.10, 386.28) **2.59**, (271.29, 377.09) **2.48** raw; the batch along the diagonal: 7
  cuts 2.44-2.59 (plus 5.28 in V031's flare). Mean 2.50 raw = **3.0 design: thin**. Its neighbours read the same: U5_4's
  diagonal (V028 -> U5.4) 2.41-2.70, ARESET_N's 2.41-2.60. The real supply traces read clearly wider on the same photo,
  same method: F2 V011 -> U5.16 vertical run 3.32-3.80, F3 V012 -> U5.14 3.14-3.42 (their 3.94 stays right). At 1x
  (crop `F_supply_vs_F12.png`) F12 looks exactly like the signal beside it.
- **Why the survey read 3.44:** its F12 spot was (272, 374) with a **vertical** profile, which crosses this 45-degree run
  obliquely and reads its width x 1.41 (2.45 x 1.41 = 3.46; my rerun of that exact profile gives 3.84). The F2 spot
  (268, 244, vertical) lies on F2's diagonal too, but F2's other spots and my perpendicular cuts confirm F2.
- **Gap check:** F12's diagonal and V032 -> U5.1's diagonal (x + y 648.38 vs 660.52) are 8.58 apart centre to centre;
  photo gap 8.58 - 2.49 = 6.09 raw = 5.59 design. Drawn: 5.11 with 3.94, **5.58 with 3**.
- **Change:** both segments of that track `w: 3.94` -> `w: 3`. Path unchanged (centreline within 0.1 of the photo).
  Note for the orchestrator: the user's widths answer listed F12 with the 0.1-mm supplies on the strength of that
  oblique reading; F2 and F3 keep 3.94.

## Doubtful

None.

## Checked and found right (the brief's points first)

### Points the brief asked about

1. **B.Cu P3.12 -> V018 (FPA_EN), mid: ok.** The free link is only ~7 mil long (land end x 611.4 to the ring ~618.4).
   `measure.py cut B.Cu X 311.36 --angle 90 --len 10` at x 612-617: 5.93 / 6.26 / 6.70 / 5.08 / 5.52 / 6.81 raw ->
   narrowest 5.33, mean 6.15 design. The photo shows a bar of nearly constant height (no taper from land to ring),
   nearest class mid (0.85 below it, 2.3 above thin). If the orchestrator applied boards B / C's "whole-length flare
   link -> thin" precedent literally it would be thin; I recommend keeping mid (it matches the 1x look; a thin track plus
   teardrops would show a waist the photo does not have). Centre y 311.2-311.8 vs drawn 311.36: ok.
2. **B.Cu P3.22 -> V029 (VIN), wide: ok.** Same cuts at y 390.1: 9.46 / 9.33 / 8.71 / 7.73 / 8.32 / 8.92 raw ->
   narrowest 7.98, mean 9.0 design. Centre 389.5-389.9 vs drawn 390.10: ok.
3. **B.Cu V014 -> R2.5 (CAM_VCC16), wide: ok.** 29 cuts: vertical 8.58-9.02, diagonal 7.95-8.66 (mean 8.32), vertical
   x 55.2 7.53-8.71, last diagonal 8.12 / 8.52 raw -> 8.2-9.3 design; off <= 0.35.
4. **B8 strip (+2V8, x 28.225, R2.4 -> R2.1), wide: ok.** Between the lands 7.28-8.76 raw (11 cuts; 6.25 once at R2.4's
   corner notch) = 7.5-9.0 design, mean 8.1; its continuations V019 -> R2.4 (8.0-8.8 raw, 16 cuts) and R2.1 -> V041
   (8.31-8.63, 7 cuts) are plainly wide; the user's widths answer names the strip wide. Strip centre on the photo
   ~28.25 (edges ~24 / ~32.5, crop `B_B8_bare.png`) vs drawn 28.225. The land notches are land shape (step 6).
5. **B.Cu U3.2 -> V044 (CAM_DATA0), thin: ok.** The neck between the land's bottom (485.6) and the ring (492.4):
   `cut B.Cu 270.7 Y --angle 0` y 486-492: 8.21 / 7.28 / 6.68 / **4.61** / 5.15 / 6.26 / 7.57 raw -> narrowest 4.86
   design, the whole neck is flare -> thin. Centre 270.67-270.80 vs drawn 270.822.
6. **B.Cu V023 -> C5.1 (CAM_VCC14), 45 + straight link w 9: ok.** Between the ring (x ~92) and the land (x ~97) the
   copper reads 11.2-13.8 raw across (cuts at x 93-96, centre y 370.5-372.0); the drawn diagonal's lower edge follows the
   photo's lower edge (~375 at x 90). Wide by its narrowest reading; the extra copper above the track (y ~364-367, x
   92-97) is the land's flare (step 6).
7. **F.Cu F6 / F7 / F9 shifted <= 0.2:** on their diagonals the drawn centrelines sit on the photo's within 0.05
   (CAM_PCLK 3 cuts +0.01..+0.03, CAM_DATA1 5 cuts -0.04..+0.06, CAM_FRAME 6 cuts -0.05..+0.06). Diagonal spacing
   x + y 551.33 / 562.55 / 573.80: 7.93 / 7.96 apart, photo gaps 5.46 raw = 4.96 design vs drawn 4.93: the shift is
   within the noise. The horizontal stubs into the bond lands (F2-F9 alike) read 0.2-0.36 above the drawn lines (the
   land rows): below the noise, not a finding.
8. **Supposed copper (B.Cu, under the potting): plausible, all joins as the brief says.** C11.1 -> X1.1 (vertical,
   45, vertical), C11.2 -> X1.2 (mirror), C11.2 -> V002 (horizontal), X1.1 -> X1.4 (x 327.53), V006 -> X1.4 (down,
   45, then along y 146.6 ending inside X1.4 at its centre column), X1.3 -> V008 (y 145.46, ends inside X1.3) and V008
   -> R1.1 (down, 45 down-left, down into R1.1). All agree with the screenshot comparison crop (the two diagonals from
   C11, the X1.1 - X1.4 vertical, V006's L into X1.4 at y ~147, V008's run down-left toward R1.1) and the X-ray's faint
   lines. The R1.2 trace (R1.2 -> (412, 201) -> 45 -> (442.49, 170.51) -> (474, 170.51), joining the visible MCLK run at
   x 474): the X-ray shows the 45-degree line at x + y ~611.5 (crop `X_R12.png`), the drawing 613.0; R1.2's own X-ray
   blob sits ~(-1.6, -0.5) from the drawn land, so they agree within ~1 mil (the X-ray's B-face parallax). On B.Cu the
   MCLK trace leaves the potting edge at x ~470, y ~170.5, where the drawn run continues. Nets right (CAM_VCC2, GND,
   CAM_MCLK, MCLK).
9. **F.Cu lands 13 / 15 stubs, U5.15, V036's trace: ok.** The stubs end in the die region as settled; no copper at
   U5.15 beyond; no trace at U5.3 / U5.5 / U5.6 / U5.17 / U5.18 on the photo either (none drawn). V036 -> die-attach
   (GND, mid): bare-gold core 6.16-6.36 raw (y 424-430) = 6.7-6.9 design: mid; centre x 382.0-382.15 vs drawn 382.28.
   Above y ~422.5 the copper steps out to a 10.2-raw (10.7 design) tongue that runs up to the die at y ~396 (part of
   the step-6 die-attach zone); the track ends at y 415, 7.5 inside that step (not ~3), harmless since the tongue is
   wider than the track's round end. Not a finding.

### F.Cu (15 tracks)

- Completeness: the fan (x 200-293, y 140-410), the top MCLK run and V036's trace are the only plain F traces; the rest
  of the face is pour, laminate windows round the signal vias (V018 / V029, V024 / V027, V009 ..., the teal areas) and
  bare-gold bands. Nothing missing, nothing extra.
- Path: CAM_MCLK V008 -> U5.12: top run (y 145.46) 16 cuts off -0.32..-0.46 (the photo axis ~145.85; the run passes
  V008's centre, a 0.4 shift is inside the 0.5 rule), the long diagonal 26 cuts off <= 0.18, the vertical x 208.64 9
  cuts off <= 0.07, the stub to U5.12 14 cuts off -0.05..-0.26. CAM_VCC16 (F2) vertical x 261.74 off <= 0.02 (3.32-3.80
  raw: 3.94 right), diagonal 3.47; CAM_VCC14 (F3) 3.14-3.42 (3.94 right). GND V013 -> U5.13 run y 272.0 9 cuts off <=
  0.14. ARESET_N diagonal 11 cuts off -0.18..+0.28 (a 0.4 step half-way: noise). U5_4 diagonal 9 cuts off <= 0.08; its
  run from V028 (y 386.36) off -0.32..-0.39 (through V028's centre: within the rule). CAM_DATA0, CAM_DATA1, CAM_PCLK,
  CAM_FRAME (incl. CAM_FRAME's vertical jog x 247.4, 2.62 raw, off 0.16) and GND V032 -> U5.1 (2.48 raw on its
  diagonal) all on the photo within 0.36. Corners at the photo's bends, all segments 0 / 45 / 90.
- Width: all signals 2.12-2.94 raw (thin 3); F2 / F3 3.94; F12 see W1; V036's trace mid.

### B.Cu (55 tracks)

- Completeness (tiles 150 x 150 at zoom 5 over every area with traces, zoom 9-12 at the links): every plain trace on
  the photo is drawn, and every drawn track outside the potting has copper under it, e.g. the faint R7.1 -> U4.1
  diagonal (crop `B_R7U4_bare.png`: copper under the drawn 45, 2.43-2.46 raw, off <= 0.13).
- Path: long runs on the photo axis within 0.2-0.4 (R3 bus CAM_DATA1 / CAM_PCLK / CAM_FRAME / CAM_DATA0 ~31-32 cuts each,
  off means -0.03..+0.11; ARESET_N y 342.22 49 + 70 cuts off -0.46..+0.19 (one -0.46), U5_4 to TP1 off +0.18, CAM_FRAME
  y 421.03 off +0.19, U3_CS_N 0.0-0.23, MCLK P3.8 -> x 474 24 + 12 cuts off <= 0.24, MOSI / SCLK / nSS / MISO / FLAG+ /
  FLAG- off <= 0.4); U3_VCC R6.2 -> V046 off +0.35 on both horizontals (y 421.03 and 536.64: inside the noise); V045 ->
  U3.8 vertical off -0.33. No run off by ~1 mil. Corners at the photo's bends; all segments 0 / 45 / 90.
- Width: thin traces 2.1-3.3 raw (thin 3). Mid: U3_VCC R2.8 -> C9.1 chain 6.19-7.12 raw (R2.8's run 6.2-6.7 = mid by the
  user's answer), C9.1 -> C10.1 -> V045 6.7, V045 -> U3.8 6.6-7.1, U3.8 -> U3.7 bar 6.64-7.18 (8.1 / 8.7 at the lands),
  R6.2 -> V046 loop 6.42-6.99, V046 -> U4.5 narrowest 7.28 (7.5 design), U4.5 -> C13.1 6.64 / 7.23. Wide: VIN U2.4 ->
  V007 loop 8.18-9.21, C3.2 -> V007 12.4-13.1 (all flare), U2.3 -> V005 8.56-9.21, CAM_VCC14 / CAM_VCC2 / CAM_VCC16 rails
  at R2 and the caps 8.2-9.1, V039 -> C6.1 11.3-13.6 (flare), V034 -> U3.3 8.7-9.8, V042 -> U4.1 8.44-10.1.
- Ends: every track ends in the land / ring the photo shows it entering; the land-to-ring links (U2.1 - V003, C3.2 -
  V007, V039 - C6.1, V034 - U3.3, V042 - U4.1, V023 - C5.1, U3.2 - V044, V046 - U4.5) are drawn by their narrowest
  reading as the rules say.

## Undrawn pours / areas / strips seen (for step 6)

F.Cu:
- The big GND pour round the die (x ~240-700, y ~60-640, with laminate windows round V006 / V008 and the MCLK run, the
  fan, V018 + V029, V024 + V027 (an L-shaped window), V009, V037, V005, V003 and the bottom field of vias) and the bare-gold
  top / right bands with V001, V002, V004, V010, V038 (4 spokes each).
- The left pour (x ~20-180, y ~190-625) with the x 165 via column V015 / V020 / V025 / V030 / V033 / V040 / V048 (E / W
  spokes in a vertical slot) and the cleared rings of V014, V019, V023, V039, V041, TH1, TH2.
- V036's tongue x ~377-387, y ~396-422.5 (10.2 raw core) into the die-attach area; the die-attach area itself.

B.Cu:
- The GND pour B1: GND lands C1.2 - C10.2, C13.2, R5.1, R7.2 (with its bar to U4.3), U2.2 / U2.5, U3.4 (pour fingers
  round it), U4.2 / U4.3, P3.2 / P3.24 / P3.MP (T-bars to V009 and the bottom GND via), C3.1; the GND vias with spokes
  (V001, V009, V010, V015, V020, V025, V030, V033, V035, V036, V037, V038, V040, V043, V048, V049); C8.2 overlapping V004;
  the strip between the R3 bus and the U5_4 / TP1 run (y ~350-365); the bottom band.
- The FPA_EN bar U2.3 - V005 - R5.2 (one broad ~20-tall bar on the photo; the drawn wide track joins U2.3 - V005 and the
  ring overlaps R5.2).
- +2V8: C8.1 overlapping V003 and U2.1's land merging into V003 (no track needed beyond the drawn link).
- Land flares / teardrops at every land-to-ring link above (V023 - C5.1's upper corner, the B8 strip's notches).

## Crops

| File | Shows |
|---|---|
| `F_supply_vs_F12.png` | F.Cu bare, x 234-290, y 228-408: F2 / F3 wider than the signals, F12 (bottom diagonal) like its neighbour |
| `F_t_245_185.png`, `F_t_245_280.png`, `F_t_245_370.png`, `F_t_330_150.png` | F.Cu fan and MCLK run with the drawing |
| `F_V036.png`, `F_V036b.png` | V036's trace and the tongue into the die-attach area |
| `F_bottom.png`, `F_right.png`, `F_overview.png` | F.Cu areas without plain traces |
| `B_t_*.png`, `B_overview.png` | B.Cu tiles with the drawing |
| `B_P3L.png`, `B_P3L_bare.png` | P3.12 -> V018 (mid) and P3.22 -> V029 (wide) |
| `B_B8.png`, `B_B8_bare.png` | the B8 strip |
| `B_R2.png`, `B_R2_bare.png`, `B_V023.png`, `B_V023_bare.png` | R2 / cap column, V023 -> C5.1 |
| `B_U3top.png`, `B_U3top_bare.png` | V034 -> U3.3, U3.2 -> V044 neck |
| `B_R7U4.png`, `B_R7U4_bare.png` | R7.1 -> U4.1 diagonal |
| `B_U2_bare.png` | U2 cluster (U2.3 - V005 - R5.2 bar) |
| `X_pot.png`, `B_pot.png`, `X_R12.png` | supposed copper over the X-ray and B.Cu; the R1.2 diagonal in the X-ray |
