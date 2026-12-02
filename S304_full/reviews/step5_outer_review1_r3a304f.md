# S304_full step 5 (S3a) outer-track review 1 -- reviewer r3a304f, 2026-12-02

Independent review of the F.Cu and B.Cu tracks of the frozen build `--work s3a` against the photos (F.Cu = the sensor
side through the blue mask, B.Cu = the sanded component side). Tools: `view.py` / `items.py` / `trackcheck.py` with
`--work s3a`, `measure.py`; crops in `work/S304_full/views/r3a304f/`; helper scripts only batch `measure.py cut` at points
on the drawn centrelines. Reading rules as DRAFTING.md "Width classes, sensor boards": masked F traces at `--thr 95`,
design = raw - 2.33; bare F (the bond window, the die strip, the cream band) and B.Cu at Otsu, offset 0. All values mil.
"off" = the photo centre minus the drawn centreline, across the track.

## Summary

| Layer | Tracks (segments) | Cuts | wrong | doubtful | ok |
|---|---|---|---|---|---|
| F.Cu | 21 (56) | 166 masked (thr 95) + 68 bare + ~20 targeted | 0 | 0 | all |
| B.Cu | 83 (259) | 1486 batch + ~150 targeted | 2 (W1 class, W2 path) | 0 | the rest |

- **trackcheck** F.Cu: 17 groups joined, 1 open (F1 = the GND pour: 3 drawn bars + 30 pour members, step 6), 0 EXTRA
  JOIN, 0 loose. B.Cu: 45 joined, 1 open (B1 = the GND pour, 23 pieces: the cap pads 2 + their vias, the U2 corner, the
  P3.MP / P3.24 set, the field vias, H1 / H3, TP18, R5.1, U2.5), 0 EXTRA JOIN, 0 loose. Both as expected.
- **DRC** of the build: no clearance item at all; only `track_dangling` x 4 (the F.Cu GND bars TF018-TF020 into the die
  strip and U3.1's run TF021 into the band: expected, those are zones of step 6), `via_dangling` 53, 43 unconnected.
- **Completeness**: every plain trace on both photos is drawn; no drawn track lies on bare laminate (every cut found the
  copper under it). The thin bars right of the bond lands at x 284-291 (and across the strip to the die pads at x ~305)
  are the bond wires, not copper (they cross the strip; U3.2 / U3.3 / U3.21 / U3.22 ... all show one).

## Wrong

**W1 -- B.Cu, class: V018's band into P3.4** (the GND track (568.5, 229.8) - (568.5, 239.5) - (574.214, 245.214) -
(577.5, 245.214), drawn w 8.66). The photo shows a real band (not a joint) from V018's ring down and 45 degrees into
P3.4's top-left corner, with parallel edges: cuts across the diagonal (`measure.py S304_full cut B.Cu 571 245.5 --angle 135
--len 9 --at 569,243.5 --at 570,244.5 --at 571.5,246`) 7.07 / 6.99 / 7.32, centre x-y 328.5-329.1 (drawn 329.0: the path
is right); horizontal cuts just below the ring (y 238 / 239 / 240) 7.44 / 7.43 / 7.78; it widens (9.5) only in the last mil
into P3.4's corner (teardrop). The narrowest design reading 7.0-7.4 is nearer the board's 6.69 (0.17 mm) than 8.66: the
wide track draws the band 0.6-0.8 per side too wide along its whole ~10 mil. **Change: w 6.69, path unchanged** (the comb
trace's start (573.8, 244.8) stays on its centreline). If the orchestrator prefers it as an area (step 6), drop the track
and list it; the photo supports either, not 8.66. (The P3 ring-land merges below are different: joints, no band.)

**W2 -- B.Cu, path: V056's keyhole from R2.1** (the +2V8 track (41.0, 432.0) - (47.5, 438.5) - V056 (47.5, 455.0), w
6.69). The neck's 45-degree part lies 1.3 mil lower-left of the drawn diagonal: cuts across it (`cut B.Cu 44 435 --angle
135 --len 8 --at 44.5,435.5 --at 45.5,436.5 --at 46.5,437.5`, plus (46, 435) and (47, 438)) give x-y -392.6 / -392.9 /
-392.7 / -392.9 / -392.7 / -393.1 (mean -392.8; drawn -391.0); a horizontal cut at y 438 reads the copper 40.6-49.6
(centre 45.1; drawn 47.0). The vertical part is right (centre 47.2-47.4 at y 442-446, widths 6.7-7.5). Crop
`B_V056.png`. **Change: path [(40.6, 433.4), (47.5, 440.3), V056]**, w unchanged (the start stays inside R2.1: x <= 43.75,
y <= 433.69).

## The drafter's judgement calls (each judged on the photo)

1. **P3's ring-land merges as wide links** (V018-P3.2, V024-P3.7, V030-P3.12, V031-P3.11, V040-P3.15, V042-P3.18,
   V047-P3.22, V052-P3.MP): **ok, keep**. The rings and lands are 0.4-1.8 apart; vertical cuts in that gap / at the
   ring's side read 9.13 (V018-P3.2), 9.90 (V047), 8.40 (V024), 8.18 (V030), 8.07 (V052), 7.84 (V040), 7.82 (V031), 7.68
   (V042) (`cut B.Cu 576 Y --angle 90 --len 8`, right column at x 670): the fillets, i.e. the wide class at the joint
   (all >= 7.68, the midpoint between 6.69 and 8.66). At the land's own end (x 577 / 671-672) they read the land height
   (6.8-8.5) and from x ~579 on 6.8-7.1. So the ~0.7 overhang above and below the 7.25-high land along the round end
   (x 577-579.5) is not on the photo, but it is 0.7 mil over ~2.5 mil: zoom-only, no clearance effect (land-land gap 8.5
   -> 7.8 locally, rule 4.5); the fillets are teardrops (step 6) anyway. Alternative if the orchestrator wants no
   overhang: 6.69 fits under the land (the land-edge readings 6.8-7.6) -- not needed.
2. **The cap-pair necks** (C1-C2, C5-C4, C7-C6, pads 1 and 2): **ok, wide**. Each neck is an hourglass: narrowest in the
   middle 8.37 / 8.48 / ~8.7 (pads 1), ~8.4 / 8.26 / 8.27 (pads 2), flaring to 12-13.4 at the lands (`neck` cuts every 1
   mil along x 111.3 / 150.6, y 308.5-322.7 etc.). Centres within 0.3.
3. **V034 / V048 / V058 into their caps and R2.7**: **ok** (joints 11.4-13.6 into the caps, 9.2-9.3 into R2.7).
4. **U2.3 - V008 - R5.2**: **ok** (V008-U2.3 7.9-9.2 at x 618.5-620.5: nearest wide; V008-R5.2 10.2-14.5).
   **V009 - C3.2**: ok (9.6-10.8). **V009 -> TP6 wide**: ok (8.45-9.08 on 6 cuts; the diagonal sits +0.55 up-left of
   the drawing on all 6, below the 1-mil bar).
5. **U2-corner merges**: **ok**. V006 - C9.2: the merge reads 12.5-14.3 across (x ~618-631, centre 624.1-624.8); the link
   at x 622.5 lies inside it, the rest is fillet. V006 - U2.2: a diagonal band 9.3-11.0 across (`cut B.Cu 615.5 62
   --angle 45`), the drawn link fits it to y 66; its round end overhangs U2.2's right edge by up to 1.7 at (617.6-619.3,
   66-70) over laminate (crop `B_V006.png`): zoom-only. V004 - C9.2 10.7-11.8; V007 - C3.1 10.5-13.2.
6. **6.69 on the other constant necks**: **ok as tracks** (parallel edges, flared ends; not areas).
   R2's left column x 36.45: narrowest per gap 6.26 / 6.69 / 6.62 (y 374.5 / 394.5 / 414), flaring to 8-9.5 at the lands,
   centre 36.2-36.6. V033 keyhole vertical 6.68-7.06 (y 337-349), centre 48.3. V056 keyhole 6.4-7.5 (path: W2). TP2 - TH2
   6.72-6.90 over y 170-190, centre 121.65-121.91 (drawn 122.01). TH1 - TP17 6.75-7.14 over x 133-142, centre 554.0-554.2.
   V008 -> TP1 6.59-7.01 (y 123-128), centre 628.9-629.5.
7. **V018's band into P3.4**: see W1 (6.69, or an area; not 8.66).
8. **F.Cu GND bars U3.20 / U3.18 / U3.1 into the die strip (w 3.94)**: **ok**. Bare, Otsu: 3.79-4.41 between the land and
   the flare (x 286-290.6), then 4.9-6.5 (flare into the strip); centres within 0.4 (U3.20 223.5, U3.18 242.3, U3.1
   403.4). Ends at x 295.6 = 3.0 inside the strip's left edge (292.6). **U3.1's run down (w 4.33)**: 4.38-4.59 at its
   narrowest (y 408.5-411.5), flaring from y 413; centre 277.1; ends 2.8 inside the bare band (top edge 415.4; the pour
   continues under the mask below 419.5). The dangling ends are the strip / pour (step 6).
9. **F17 = TF016, U3.4 -> V057**: **ok**: 17 masked cuts, centre mean -0.02 (one scratch cut -0.98 at y 419.9), design
   1.8-3.1 (median 2.5) thin, bare tail 2.91-3.05; ends at V057's centre and in U3.4.

## The drafter's doubts

- **TF011 into U3.9 1.0 below its centre**: right. The trace runs at 328.6 (7 masked cuts mean -0.06; bare tail 328.61 /
  328.56) while U3.9's land reads centre 327.65 / 327.59 at x 279 / 282 (`cut F.Cu 279 327.6 --angle 90`). The end
  (276.91, 328.6) is the axis point nearest the centre; its round end reaches 0.23 below the land's edge: negligible.
- **TB011 into L3.3 1.9 above its centre**: right. 52 cuts along y 372.6, mean +0.18 (the run at ~372.8).
- **TB018's 3-mil step at (520-534, 228-237)**: right. Lower diagonal x+y 757.7-757.9 (drawn 757.8), the step at y
  228.0-228.1 (drawn 228.2), upper diagonal x+y 760.4-760.85 (drawn 760.8).
- **TB021's upper diagonal**: right. The photo drifts from x+y 775.3 (lower end) to 774.0 (upper end) over 76 mil; the drawn
  774.7 stays within 0.46 mil (perpendicular) of every cut.

## Checked and found right

- **F.Cu (21 tracks)**: the 17 fan traces V0xx -> U3 lands (TF001-TF017): masked centres within +-0.4 on 161 of 166 cuts
  (the other 5 split by scratches / specks: TF009 at x 205.9 / 212.6, TF010 at 220.9, TF015 at 222.5 / 232.4), design widths
  median 2.3-3.1 per trace; bare tails in the window 2.86-3.15 (widening into the lands), centres within +-0.3 (68 cuts):
  thin 2.76 for all. Corners at the photo's bends; all segments 0 / 45 / 90. TF006's first run reads 0.3 above, TF017
  +0.3: noise. The GND bars and TF021: item 8. No other trace on the F photo (pour, reliefs and the via-clearance islands
  only).
- **B.Cu (83 tracks)**: the thin traces (fan to L1-L3, the top bundle, the TP chains, the P3 routes, the comb) on 1486
  batch cuts: per-trace mean offsets -0.41 .. +0.25, single cuts beyond 0.7 only at bends / flares (TB016 at its bend,
  TB018 at TP5, TB027 into TP3, TB013 at x 285.9); median widths 2.36-2.98 (thin). Notes, no change: TB010's long run at
  y 354.79 (L3.4's centre) reads 0.4-0.5 above along 58 cuts (photo axis ~354.35), at the 0.5 limit; TB035 -0.34,
  TB007-TB009 -0.25 (noise). The comb: TB024 2.44-3.10, centre 573.6-573.9 (drawn 573.8); TB025's trunk 2.55-3.36 (median
  3.0), centre 621.7-622.1 (drawn 621.88); TB026 branch to P3.10. Wide: TB064 (R2.8 -> V058, B43) 8.39-9.16, +0.2..+0.5;
  TB077 (U2.4 -> TP6, B5) 8.51-9.13 (the upper third +0.5..+0.7, the rest within 0.1); the U2 strip TB073 (9.84): V005-U2.1
  link 9.1-9.3, C9.1-V005 joint 11.5-13, centre 586.1-586.5. Own 6.69: B41 (TB056) 6.35-8.0 (median 6.79), centre within
  0.4; the other 6.69 necks item 6. All 24 P3 contacts are reached as the photo shows.
- **V033's keyhole** (TB066, (48.4, 325.4) - (48.4, 351.0) - (42.0, 357.4)): its diagonal reads x+y 400.0-401.05 (drawn
  399.4): 0.85 mil, under the bar. If a fixer touches W2 anyway, the matching change would be corner (48.4, 352.2), end
  (42.0, 358.6) (inside R2.4); not required.
- **Clearance**: no DRC item to check. Side note for the orchestrator (a land matter, not tracks): the comb trunk at x
  621.9 reads 4.78 / 4.88 from P3.8 / P3.12's right ends (`cut B.Cu 618 Y --angle 0 --dark`, = the survey's 4.8), but the
  drawing has 5.86, because those two lands' right ends read at 615.5-615.6 on the photo (drawn 614.64; P3.2 / P3.4 read
  614.9). The trunk's centre is right.

## Undrawn copper for step 6 (pours, areas, strips)

F.Cu:
- The GND pour (left and bottom, and the right block x ~545-710, y ~110-450) with 4-spoke reliefs (V004, V006, V007, V014,
  V018, V015, V021, V025, V052, V053, V054, V061, V064 ...), solid field vias, the via-group clearance islands
  (x 545-610 / 640-680, y 260-430), the solid neck to V049 (165.9, 404.8), the pour tongue neck N304-3 at (559.5, 322).
- The die strip x 292.6-298.6, y ~190-410 (joins TF018 / TF019 / TF020) and the bare cream band y 415.4-419.5 under the
  die, continuing as masked pour below (TF021 ends in it).
- A small triangular bare copper mark at (272-281, 180-187) left of the die strip's top (no trace joins it).
- H2's land (no net), H1 / H3 in the cream field.

B.Cu:
- The GND pour with its pull-backs, reliefs (V021, V025, V061, V064 ...), solid field vias (V001-V003, V060, V063,
  V065, V066), H1 / H3, TP18's mask-defined contact (483.4, 555.8).
- The GND strip x ~130, y ~290-485 (N304-2) with side necks to C1.2 / C2.2 / C5.2 / C4.2 / C7.2 / C6.2.
- The pour tongue between R1.1 and R1.2 ((350-420, 180-195), neck up at x ~395); the pour finger x ~467-477, y ~345-420
  between L2 / L3.
- The U2 corner: U2.5's thermal diamond in the pour, U2.2's hairline neck (618-620, 83-84) (N304-1), C3.1 / R5.1 spokes,
  V004 / V007 / V006's merges into the pour around them (x 630-705, y 20-100), the V006 - C9.2 merge beyond the link
  (x 618-631).
- V054's ring into the pour below P3's right MP tab; V053 / V014 / V015 on the MP tabs (footprint overlap).
- The fillets of every wide link / neck (teardrops).
