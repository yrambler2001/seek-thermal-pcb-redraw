# S304_full_27 step 6 (S3c) draft -- drafter d3c27 (2026-12-02)

Brief: `S_d3c_common.md` + the d3c27 points (the user's track comment first, then step 6). Private build `--work d3c27`
(`work\S304_full_27\drafts\d3c27\`), crops `work\S304_full_27\views\d3c27\`, helpers in the d3c27 scratchpad (they only
batch measure.py-style readings at points / lines I chose, or do arithmetic on my values). No git, no other files touched.

## 0. The user's comment n1 (S3b review page, B.Cu (554.6, 541): "should be 45 degree") -- fixer part

All four turns of the L3 -> P3 bus (TB030-TB033, `tracks/B.Cu/main.yaml`) are 45-degree chamfers on the photo, not the
drawn square corners (the inner trace's short, the outer one's long, as concentric bends). Measured with 45-degree cuts
(`measure.py cut B.Cu --angle 45 --len 26`) every 1 mil along x-y 0 ... 34 across all four diagonals at once:

| entry | turn (was) | chamfer x+y (cuts, mean) | new points |
|---|---|---|---|
| TB030 DATA4 | (543.0, 522.52) | 1061.72-1062.15 (x-y 16-23) -> 1061.93 | (539.41, 522.52), (543.0, 518.93) |
| TB031 DATA5 | (551.05, 530.8) | 1073.28-1074.01 (x-y 12-28) -> 1073.68 | (542.88, 530.8), (551.05, 522.63) |
| TB032 DATA6 | (559.05, 539.5) | 1084.71-1085.36 (x-y 8-30) -> 1085.06 | (545.56, 539.5), (559.05, 526.01) |
| TB033 DATA7 | (567.05, 548.17) | 1096.10-1096.75 (x-y 4-32) -> 1096.39 | (548.22, 548.17), (567.05, 529.34) |

Widths along the chamfers 3.2-3.9 (a square corner reads 5.0 at its bisector). Each note got `FIXER d3c27 ...`. Check:
DRC unchanged (103 / 45 before the zones), trackcheck B.Cu the same 39 joined / 0 extra / 0 loose; crop
`bus_corners.png` (the chamfers on the photo's diagonals).

## 1. Files

| file | entries |
|---|---|
| `decisions/board.yaml` key `teardrops` | via / round (false) / rect classes + note |
| `decisions/teardrops/main.yaml` (new) | 28 (U3: 16 funnel class + 3 none; P3: 9 none) |
| `decisions/rules.yaml` (new) | 13 zone-only rules |
| `decisions/zones/fcu.yaml` (new) | ZF01, ZF02 |
| `decisions/zones/bcu.yaml` (new) | ZB01-ZB08 |
| `decisions/zones/in1.yaml` (new) | ZJ01 (plane), ZJ02 (keep-out) |
| `decisions/joins/fcu.yaml` / `bcu.yaml` (new) | JF01 / JB01-JB06 |

## 2. Teardrops (first, before the pours)

tdb's `tdj.py` / `tde.py` / `trial.py` adapted (B.Cu only, offset 0: F.Cu is masked). 80 track ends on B.Cu, 77 usable;
13 trial builds. Photo B.Cu flares are modest: thin vias 6.1 / 5.1 / 4.4 / 4.0 / 3.5 at s 0 / 0.5 / 1 / 2 / 3 from the
ring edge (back to the 3.54 track at ~2-3), array lands 4.8 / 4.3 / 3.8 / 3.5, P3 lands none (3.5 / 3.4 / 3.3).
- **via**: caps 3 long x 9 wide, curved: drawn 5.7 / 4.9 / 4.4 / 4.3 / 3.6, rms 0.62 (none 0.88, KiCad default 2.61,
  B's 7 x 12 1.08). Applies on F.Cu too (the survey's "rounded flares" under the mask), and on the inner via pads.
- **rect**: caps 2.5 x 7: arrays rms 0.34 (none 0.42); 0402 supply 0.31. **round**: false (no round land has a track).
- **U3's bond lands** (per pad, `teardrops/main.yaml`): the bare funnel in the window measured on F.Cu (Otsu) 4.70 / 4.25
  / 3.81 / 3.42 at s 0.28 / 0.78 / 1.28 / 1.78 (lands 5-13); class width ratio 1.5, 3 long, 9 cap, curved: 4.50 / 3.98 /
  3.79 / 3.72 (rms 0.22; the board rect class 4.02 / 3.68: too thin). Lands 1 / 18 / 20 (die-side tails): none.
- **P3's lands** with a plain trace (P3.8, 16-23): none (photo no flare).
- All classes together: rms 0.47 vs 0.62 none / 2.90 KiCad's defaults. 112 teardrop pieces in the build. KiCad draws no
  teardrop at V005 / V012 / V047 (track ends not on the axis): left.

## 3. Rules (`rules.yaml`; design values; the user's 5a: one rule per layer and type, one value where types agree)

| rule | value | evidence |
|---|---|---|
| F.Cu pads / tracks / vias / zones | **6.8** | masked face, highlight lines (ws3 hprof): tracks F15 channel 8 readings -> 6.58; vias 18 isolated rings 7.2 E-W / 6.4 N-S -> 6.8 (survey); pads U3.23 E 6.77 / 6.70, TH1 / TH2 ~7.0: types agree within the masked reading's +-0.4 |
| B.Cu pads / vias | **7.1** | P3 odd lands' E ends 11 cuts mean 7.01 (7.13 from the drawn land end), R1 4 cuts 6.69-7.81: n 15, 7.09; vias rays V014 / V019 / V015 / V023 7.13 / 7.24 / 6.98 / 7.09 |
| B.Cu tracks / zones | **6.85** | tracks n 18 mean 6.81 (TB010 W, TB033 S, TB009 both sides); the comb's GND gap n 16 mean 6.89 |
| H3-H5 lands (all layers) | **0** | the corner holes' finished lands run into the pour with no gap (step 2 notes, survey); without it In1 kept 3.8 off the land outline |
| In1 other-net vias | hole 12.0 (d 30) | the X-ray reader's anti-pads d ~30 (= ring 15.8 + 2 x 7.1) |
| In1 +2V8 vias (V001) | hole 11.5 | x02's channel ends round V001 at the strip's width (xs27): needed so the band between the strips joins the plane (below) |
| In1 TH1 / TH2 | hole 16.5 (r 37.6) | X-ray dark to r 38-41; the faces' value (pad + 2 x 7.1) |
| In1 plane to tracks | **7.5** | X-ray channel widths, 13 readings mean 7.54 (x01 ~8.0, x02 / TH2 strip ~7.2) |

## 4. Zones and joins

**F.Cu** -- ZF01 GND, the whole sensor side (F1: grid, V054-V058, V002 / V003 solid; U3.1 by its W spoke JF01, gap 8.66
spoke 6.3; H3-H5 met). Pull-back (survey copper-side lines, my hprof checks): top 10.7, bottom 9.8, left 8.3, right 10.6;
corners one arc each **tangent to the sides** (the F corner lines are not concentric: TL runs from 8.6 to 11.0), radius
fitted on the corner readings: R 66.52 / 67.66 / 69.52 / 68.30 (rms 0.20-0.45). Hole = the die (dark extent x 227.5-467.5,
y to 491). **ZF02** GND, `supposed (hidden: ...)`: the pour under the die from y 280, its edge to the land row by the land
rule (~286.6); joins lands 1 / 18 / 20 by their tails (S2 3a). The fan's cleared field, V001, TH1 / TH2, the P3 groups,
the finger N1 (min_width 3) all come from the rules; crops `f_fan_fill.png`, `f_p3_fill.png`, `f_top_fill.png` match.

**B.Cu** -- ZB01 GND pour: pull-back top 10.0, bottom 9.8, left 8.7, right 8.85, tangent corner arcs R 71.20 / 65.89 /
63.94 / 68.23 (on the survey's corner readings; the survey's concentric radii meet the side means only with 0.4-1.9 steps).
Holes (free edges found by zonecheck): round the caps C5 / C4 (C5.1 / C4.1 sit in the cleared field), round the island
ZB05, and the relief pockets of three MP tabs (computed: tab + 8.66, minus the E end at the tab's width and the outer
side's 6.8 spoke measured on the photo) -- a join entry could not be used because the four MP tabs share one pad number
and the bottom-left tab joins the island along its whole side. Joins: C6.1 [N, W], C7.1 [W, S], C2.2 [N, E], C1.2 [E]
(the N / S spokes found on the photo: zonecheck MISSING 57-60 mil^2, spokes measured 6.5 centred on the lands), P3.2 /
P3.7 [E] at the land width, gap 8.66 (photo 8.28-10.32 along the MP tabs).
- ZB02 **+2V8 comb** traced: bar top 46.95, sides 263.5 / 332.2, 45-deg shoulders, four stubs 9.4-9.7 wide, three slots
  10.1-10.35 with round tops at ~61.5 (the photo's tips a little skewed); GND gap by the zone rule.
- ZB03 **GND piece B6** traced on the free edges (grid of cuts), rule-made edges run over the fan vias / C5.2 / C7.2.
- ZB04 **V017 - C1.1** merge: the drawn ring and land already overlap; a small zone fills the two crotches.
- ZB05 **GND island** P3.24 / MP bottom-left / V058: the band between the two lands (round W tip at x ~513.8) + V058's
  ring; P3.24's E end does not merge (the agreed reading's island, traced).
- ZB06-ZB08 **no-net islands** (island: never): every edge on the photo is rule-made (6.7-7.1 from the neighbours), so
  outlines through the neighbouring items, cut by the B rules.
- The P3 links TB034-TB037: **kept as tracks** -- the photo's necks are whole-length flares of a trace (6-9), and with the
  via / rect teardrops the drawn reads 6.5 / 5.5 / 4.5 vs photo 6.6 / 5.6 / 4.9 (rms 0.6-1.2); no other shape.

**In1** -- ZJ01 GND plane (supposed), outline = B.Cu's pull-back polygon (the X-ray edge is not separable from the faces');
grid vias / V054-V058 / V002 / V003 solid; anti-pads / channels by the rules. ZJ02 copper keep-out (rule area, tracks
allowed) traced on the X-ray's dark field round the right column (x 545-578, y 288-430) and the middle group + V048
(x 517-576, y 405-476). Crop `ov_in1.png`.

## 5. Checks (final build)

- draw.py: no PROBLEM line, readback 0 differences, 12 zones filled, 112 teardrop pieces.
- **DRC: 74 violations, 0 unconnected**: 71 clearance (59 unique pairs: track(B)-via 22, track(F)-via 12, pad(B)-via 10,
  via-via 9, pad(B)-track(B) 6; smallest 1.48) = the known trimmed-ring / land-corner items for step 8, **none involves a
  zone or teardrop**, the same 71 as before step 6; 3 isolated_copper = the no-net islands ZB06-ZB08 (as the photo; step 8
  exclusions). The 29 via_dangling + 3 track_dangling warnings of the track-only build are gone.
- trackcheck B.Cu: 42 joined, 0 open, 0 extra, 3 loose (= the no-net islands, by design). F.Cu: 17 joined, 1 EXTRA JOIN
  = F1 with U3.18 / U3.20 (the readers' iso21 / iso22): the S2 3a supposed join under the die, intended.
- innercheck (no --extra): all 11 numbers joined, 0 open / loose; 1 EXTRA JOIN = number 1 (GND: V002, V003, V058) with
  the unnumbered GND grid vias V020-V062 / V054-V057 through the plane: the X-ray's joined list and nets.yaml (GND), not a
  real extra -- the user numbered only three GND vias.
- zonecheck B.Cu (`zc_bcu.png`, offset 0): MISSING 294 mil^2 / EXTRA 1348 mil^2 in ~170 blobs, all <= 53 mil^2, mostly
  < 2.5 thick (land ends / ring offsets / teardrop slivers). Larger ones: H4's land over its non-round bore (EXTRA 53, a
  land, not a zone); **TB003 leaves C7.2 at the land's bottom-right on its diagonal while the photo's trace leaves the
  bottom at x ~256.5 vertically to y ~226** (EXTRA 45 at (264.7, 222.1) + MISSING 17 at (257.9, 222.5): a track finding,
  not my entry); TH2's ring top (MISSING 37.5, a land); C7.1's pocket corner (MISSING 28, KiCad's round relief corner);
  the comb's skewed slot tips (15 / 11); V016's teardrop sliver (30).
- zonecheck F.Cu (`zc_fcu.png`): **not usable on the masked face** -- copper and laminate under the blue mask have the same
  gray (87-98 vs 80-93; the readers separated them by g / b), so Otsu takes only the bright lands / highlights and every
  pour reads EXTRA. F was checked on fill crops instead (fan, P3 groups, top band, overview): the drawn edges sit on the
  highlight lines.
- Overviews: `ov_fcu.png`, `ov_bcu.png`, `ov_in1.png`.

## 6. For the user / orchestrator

1. The GND piece B6 under C5.2: the photo's gap is ~5 (4.65-6.78), the land rule cuts 7.1: the piece is up to ~2 lower there.
2. In1: the narrow strip of plane between TJ003's and x02's channels (from TH2 SE to the keep-out) has no GND item and is
   closed off by TH2's anti-pad (0.9 from x02's channel): dropped by the island removal, not supposed as floating copper.
   The band between x01 and x02 joins the plane through the web past V001 (the rule plane_x02end_hole_In1).
3. The F corners and B corners are tangent arcs (radius fitted) rather than the survey's concentric arcs + steps.
4. Teardrops on this board are small (via 3 x 9): the survey's "strong" flares read +2.5 at the ring edge, gone in 2-3 mil.
5. TB003's start at C7.2 (section 5) for a track fixer.
