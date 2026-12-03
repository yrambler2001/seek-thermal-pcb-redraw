# S304_full_27 step 8b draft, east half (x >= 450: the P3 field) -- drafter d8e27, 2026-12-03

Start: build `o8a` (8a). My build: `--work d8e27` (it also carries the west drafter's files as they stood). Helpers
(report only; they batch measure.py-style profiles at points I chose): scratchpad `d8e27/` `flatsum.py` / `rays.py`
(B.Cu ring edge along rays every 2.5 deg from the drawn via centre, local Otsu), `cornergap.py` (gap from a ring flat to
a land's photo SQUARE corner = its two photo sides extended), `lands.py` (P3's sides and corner insets), `frays.py`
(F.Cu ring edge by hue through the mask, the G4 survey's rule), `drawncheck.py` (drawn ring edge vs photo per ray),
`holeclr.py` (hole clearance per layer from the readback). Crops in `work/S304_full_27/views/d8e27/` (pairs `*_o8a.png` /
`*_d8e27.png` are before / after).

## Files changed

| File | Entries |
|---|---|
| `decisions/vias.yaml` | 16 vias: `dia_layers` + a STEP 8 note (V023, V024, V029, V030, V031, V035, V036, V037, V041, V042, V043, V047, V048, V049, V058, V059) |
| `decisions/zones/rings_e.yaml` (new) | 21 pad zones: 16 `PZB_*` (B.Cu), 5 `PZF_*` (F.Cu) |
| `decisions/rules/rings_e.yaml` (new) | 40 rules RE01-RE40 |
| `decisions/tracks/B.Cu/main.yaml` | 6 tracks moved: TB025, TB030, TB031, TB032, TB033, TB039 |
| `decisions/tracks/In1.Cu/main.yaml` | 1: TJ003 (FLAG+, supposed) |

No change to footprints, teardrops, board.yaml, exclusions.

## 1. Ring flats (the user's 5b, as D)

Method as D: per via layer `dia_layers` = 2 x the fill's flat (rounded down) + a pad zone d 15.8 of the via's net with
its own rule = the photo's gap at the flat. Gaps to a P3 land corner are taken to the land's photo square corner (P3's
corners read at this board's etch baseline, section 2). B.Cu raw = design. Photo values: ring edge r from the drawn
centre; "gap" = perpendicular photo gap.

| Via | Layer | Facing | Photo r | Photo gap | Rule | Drawn flat | dia |
|---|---|---|---|---|---|---|---|
| V023 PCLK | B | P3.MP (top left) TL corner | 6.30-6.45 | 4.09-4.16 (square corner) | RE01 4.1 | 5.92-5.96 | 11.8 |
| V024 PCLK | B | TB009 (W) / P3.MP (top right) BL corner | 7.25-7.35 / 6.35-6.50 | 4.15-4.25 / 4.85-4.98 | RE02 4.2 / RE03 4.9 (GND) | 7.32 / 6.30 | 12.6 |
| V029 RW | B, F | V030 (pair) | 7.30-7.60 | 4.85-5.15 | RE04 / RE31 4.95 | 7.46 | 14.9 |
| V030 FRAME | B, F | V029 (pair) | 7.10-7.35 | 4.85-5.15 | RE06 / RE32 4.96 (catch-all RE05 4.0: P3.7 unflatted) | 7.20 | 14.4 |
| V031 FRAME | B | P3.8 TL corner | 7.75-7.90 | 3.95-4.01 | RE07 3.95 | 7.76 | 15.5 |
| V035 DATA0 | B | P3.7 BL corner / V037 | 6.55 / 7.40-7.55 | 4.16-4.23 / 4.90-4.95 | RE08 4.2 / RE09 4.89 | 6.52 / 7.40 | 13.0 (F 14.8) |
| V036 DATA0 | B | P3.10 + P3.12 left ends: ONE straight flat x 473.7 (as D's VL028) | 6.00-6.10 | 4.15-4.27 | outline cut + RE10 4.15 | 6.04 | 12.0 |
| V037 DATA1 | B, F | V035 / P3.9 BL corner | 6.35-6.50 / 6.10-6.20 | 4.90 / 3.95-4.05 | RE12 5.74 (V035's hidden ring) / RE11 4.0 | 6.40 / 6.54 | 12.7 (F 12.8) |
| V041 DATA2 | B | P3.15 TL corner / V037 | 7.10-7.15 / 7.10-7.15 | 4.70-4.83 / 4.30-4.60 | RE13 4.7 / RE14 6.22 | 6.56 / 7.12 | 13.1 |
| V042 FLAG- | B | TB025 (ARESET_N) round the N half | NW 6.15-6.30, N 6.50-6.60, NE 6.70-6.75, E 6.85-7.0 | 4.45-4.75 | RE15 4.6 | 5.92 / 6.40 / 6.48 / 6.98 | 11.8 |
| V043 DATA1 | B | P3.16 left end | 7.00-7.05 | 4.55 | RE16 4.55 | 6.94 | 13.8 |
| V047 FLAG+ | B | TB025 (E) / TB039 (SW) | 6.75-6.90 / 6.10-6.25 | 4.35 / 4.75 | RE17 4.35 / RE18 4.75 | 6.78 / 5.96 | 11.9 |
| V048 DATA3 | B | TB030 (DATA4) / P3.17 / TB025 (W) | 6.60-6.70 / 7.20-7.33 / 7.55-7.65 | 4.70 / 4.93 / 4.35 | RE19 4.7 / RE20 4.35 | ~6.0 / 7.54 / 7.58 | 12.0 |
| V049 +2V8 | B, F | TB040 (SW) / TB025 (E) / V047 (N) | 6.60 / 7.10-7.50 / 6.50-6.65 | 4.55 / 4.55-4.80 / 4.45 | RE21 4.55 / RE22 6.4 | 6.40 / 7.24-7.46 / 7.17 | 12.8 (F 14.3) |
| V058 GND | B | TB025's riser (priority 1) | 6.75-6.95 | 4.35 | RE23 4.35 | 6.96 | 13.9 |
| V059 DATA3 | B | TB025's y-515 run | 6.50-6.55 | 4.35 | RE24 4.35 | 6.63 | 13.2 |

- Other candidates in the half: V014, V028, V050 -- no flat (V028 7.35 toward P3.4's corner 13 away, round gap 5.09: the
  ring's offset, not a shave; V050 / V014 round).
- **Via pairs**: both rings flatted where the photo shows it; each pad zone gets its flat from a rule against the other
  via's own (smaller, hidden) ring (RE06 / RE09 / RE12 / RE14 / RE22: d - r_other - r_flat), so the result does not depend
  on KiCad's fill order. Priorities 3 (signal; ZB02-ZB08 already use 2), pairs 4 / 5, GND V058 1. Found on the build:
  KiCad knocks a lower zone out round a higher zone's FILL (the pours now keep 7.1 from the flatted fill), so my pair rules
  RE27-RE30 / RE38-RE39 are inactive; the west drafter's later RWB02 / RWF02 (pad zone to pad zone 3.94) override them
  anyway; harmless (checked: every flat at its designed radius, `drawncheck.py`, table above).
- **Pours**: RE25 / RE37 (pours by name `ZB*` / `ZF*` to pad zones 7.1 / 6.8; by name so other nets' teardrop zones keep
  the pad zones' own rules). Pour copper unchanged where visible: ZB01 +16.7 mil^2 only on top of its own GND lands (P3.MP
  x2, P3.7, where the pad zones are flatted toward them); ZB07 (no-net island) +8.9 at (466.9, 373.7): its neck between
  V031 / V036 now passes min_width -- the photo has copper there (o8a's MISSING blob gone); ZB08 -2.8 at (525-532,
  398-401) (TB025's diagonal moved); In1 ZJ01 -22 at (529-541, 270-281) (TJ003's channel moved).
- **F.Cu** (through the mask, hue +-0.7): only the three via pairs closer than 0.1 mm (V029 / V030, V035 / V037, V047 /
  V049). Their facing copper is the other via's ring on both faces (one artwork), so the same CAM shave as B.Cu; the F hue
  readings agree within noise (facing sides 7.05-7.6 vs free sides ~8.1): the B.Cu flats are drawn on F
  (`f_V029_V030.png`, `f_V035_V037.png`, `f_V047_V049.png`, `f_col_*.png`).
- **Teardrops** (D's known compromise: KiCad anchors them on the smaller pad): B.Cu teardrop area at V023 / V036 / V042
  52 -> 44 mil^2, V043 52 -> 48, V048 52.5 -> 34, V049 64 -> 59; V047 gets a B.Cu teardrop it did not have (44 mil^2; its
  track end is off the axis, now inside the small pad); In2 at V029 / V030 / V035 / V037 -0.8..-2.5.

## 2. P3's lands: square (no change)

- Corners: diagonal inset of the free corners on B.Cu, inside the land's own photo square corner (`lands.py`): **P3
  median 1.25 (n 78, mean 1.20, sd 0.36) = r ~3.0**; this board's square-drawn arrays U1 / U2 / L3 / R2 1.10-1.21 (n 23-29
  each) = r 2.6-2.9; D's etch baseline r ~2.7. P3 reads at the baseline: drawn square (KiCad's roundrect 0.25 = r 2.1 would
  not show). The survey's "0.8-1.7 inside the drawn corners" = the baseline plus the B.Cu photo's warp at the right row.
- Ends on B.Cu: left row outer ends median +0.09 (14 lands, -0.23..+0.66), inner ends -0.2..+0.34; right row inner ends
  -0.1..+0.35, outer ends median +0.13: as drawn (the survey's 0.4-0.65 short was B.Mask's finish). Widths: left row reads
  ~8.85, right ~8.3 (fp3a's 8.73 / 8.34): unchanged.
- **The right row reads 0.4-0.9 lower (+y) on B.Cu than drawn** (top / bottom edges +0.42..+0.97), the column vias' drills
  +0.1..+0.44 (left column 0 +-0.05): the B photo's local warp (step 3 review rv3s27; P3 placed from the mask photos). The
  tracks drawn from B.Cu into the right row therefore sat too low against the drawn lands.

**Track-to-land spots** (drawn gap o8a -> now; photo gap to the land's photo square corner):

| Spot | Change | o8a | now | photo |
|---|---|---|---|---|
| ARESET_N (TB025) vs P3.14 | last diagonal split at the photo's curve: x+y 938.8 / vertical step x 523.8 (y 415-416.9) / 940.7 (cuts 938.6-938.95 and 940.3-940.8; the cut reads 3.5 = vertical at y 415-416) | 3.30 | 4.08 | 4.0-4.1 |
| DATA5 (TB031) vs P3.21 | diagonal x+y 1035.0 -> 1034.08 (0.65 perpendicular, the limit) | 3.38 | 4.03 | 4.12 |
| DATA6 (TB032) vs P3.23 | vertical x 567.2 -> 566.63 (photo 566.95-567.08 + warp), diagonal 1050.75 -> 1049.9 (0.60) | 3.37 / 3.88 | 3.97 / 4.45 | 4.51 / 4.45 |
| DATA7 (TB033) vs P3.MP (bottom right) | diagonal 1066.4 -> 1065.7 (0.49) | 3.44 | 3.94-3.96 | 3.87 (+0.08 by the 0.2-mil rule) |
| DATA4 (TB030) vs P3.19 | diagonal 1018.5 -> 1018.36 (0.10) | 3.91 | 4.01 | 4.0-4.09 |
| FLAG- (TB039) vs P3.16 | run onto its measured axis x+y 956.65 (cuts 956.14-956.85, mean 956.57) + a 0.32 45-deg stub from V042's centre | 3.91 | 4.22 | 4.31 |
| ARESET_N (TB025) vs P3.MP (bottom left) | **not changed**: the original's own gap (below) | 3.81 | 3.81 | 3.68-4.00 (mean 3.80) |

Also TB025's y-515 run, west part (x 442.4-473.15, past V059) 515.0 -> 514.35 (0.65; cuts 514.03-514.43 at x 444-472) with
a 45-deg step at x 473.15-473.8 where the photo steps (514.43 / 514.63 / 515.00 at x 472 / 474 / 476; TB030 below steps
at the same x, 522.28 -> 523.18): V059's flat then sits at the photo's place (6.63 drawn, 6.50-6.55 photo).

## 3. P3's teardrops: left as they are

Not every P3 junction is flare-free: P3.15 (TB038) reads 5.1 / 4.1 / 3.75 / 3.6 at ~0.4 / 0.9 / 1.4 / 1.9 from its end
(`measure.py width B.Cu` across TB038 at x 572.5-569) against the 8 no-flare lands' 3.5 / 3.4 / 3.3 (S3c's tdj readings),
and the via-link lands P3.1 / 3 / 5 / 9 are all flare (S3c). So the type keeps no `teardrops: false`; the 9 per-pad
entries (P3.8, P3.16-P3.23) stay.

## 4. The In1 FLAG+ run (TJ003, supposed)

Vertical x 551.5 -> 549.5 from y 226.5 to 385, a 45-deg step back to x 551.5 at y 385-387, then the same SW diagonal
x+y 978 into V047; the SE diagonal into it now x-y 323 from (528, 205). Hole clearance (track w 6, hole 6.0): V024 / V029 /
V030 / V035 7.70 / 8.30 / 7.60 / 8.60 (were 5.70 / 6.30 / 5.60 / 6.60); the step is needed because V042 (x 536.4) and V030
(x 563.1) are 26.7 apart (< 2 x 13.5) and V042 has an In1 pad (FLAG-, d 15.8): x 551.5 beside it gives 4.2 to the pad, 9.1
to the hole. The X-ray shows no path here (TJ003's own note); joins unchanged (innercheck 11 joined, 0 EXTRA).
Crop `in1_TJ003_*.png` (X-ray background).

## 5. Inner pads (supposed layers)

`dia_layers`: V035 / V037 In2 14.6 (2.84 -> 4.04), V047 / V049 In1 15.4 (3.74 -> 4.14), and also V029 / V030 In2 15.4
(3.81 -> 4.21: the third layer of that pair's o8a item). Annular 4.3-4.7.

## 6. P3.9's 5 solder_mask_bridge items: gone

With V035's B.Cu ring at d 13.0 (r 6.5) the tented via's copper no longer reaches into P3.9's trimmed opening (trim r 7.56
round V035): KiCad flagged all five DATA0 items only while the via ring lay inside the net-less opening polygon (the same
copper as before otherwise). `mask_via_trim` needs no change. PZB_V035 (same net, no flat toward P3.9) still reaches 0.34
into the trim circle; not flagged.

## 7. Hole clearance, east half (after)

B.Cu: **7.05** V023 <- P3.MP (top left) TL corner (the land's photo square corner is 0.46 farther: photo 7.51; the land
drawn ~0.3 / 0.3 off its B.Cu place within P3's placement scatter), **7.21** V036 <- P3.12 TL corner (photo 7.15: the
original's), 7.53 V042 <- TB025 (was 6.97), 7.56 V037 <- P3.9, 7.71 V047 <- TB039, 7.72 V048 <- TB030, 7.73 V035 <- P3.7,
then >= 7.96. F.Cu >= 8.24. In1 >= 7.60 (TJ003), In2 >= 8.34. **The east half's outer minimum: 7.05** (7.0 rounded down;
7.2 if the P3.MP corner is accepted as drawn ~0.3 near).

## Self-check

- `draw.py S304_full_27 --work d8e27 --drc`: no PROBLEM line, readback 0 differences, **0 unconnected**.
- DRC, east half: o8a 46 = 39 clearance + 2 hole_clearance + 5 solder_mask_bridge -> **1 clearance** (P3.MP / ARESET_N
  3.81, the original's own) **+ 27 via_diameter + 14 annular_width** (board rules: the flatted rings are below
  `min_via_dia` 15.7 and KiCad's min annular 0.1016 mm: **smallest dia_layers 11.8 (V023, V042 B.Cu), annular 2.9**; F.Cu
  12.8, inner 14.6). Whole build at my last run: 80 = annular 30, clearance 1, via_diameter 49 (the west's 22 + 16 rule
  items included); the 3 islands excluded as decided.
- trackcheck F.Cu 17 joined, 1 EXTRA JOIN (the F GND / die piece, the same in o8a), 0 loose; B.Cu 42 joined, 0 open, 0
  extra, 3 loose (the islands ZB06-ZB08) -- both as o8a. innercheck: 11 joined, 0 EXTRA, 25 same-net -- as o8a.
- zonecheck B.Cu box (450-620, 280-525): MISSING 2 blobs / 17 mil^2 -> 1 / 8; EXTRA 77 / 1118 -> 66 / 866; at the 16
  vias EXTRA 11 blobs / 239 mil^2 -> 4 / 36 (V024 NW 11.4, V030 NW 7.8, V037 W 9.6, V047 N 7.1: those rings sit 0.6-0.9
  off the drawn centre on B.Cu, the opposite sides read 8.2-8.65 -- offsets, not flats; not drawn).
- Crops: overview `ov_B_*.png`; `b_colR_top_*`, `b_colR_bot_*`, `b_mid_*`, `b_colL_*`, `b_rowR_tracks_*`,
  `b_TB025_P3_14_*`, `b_V058_V059_*`; F `f_col_*`; inner `in1_TJ003_*`, `in2_pads_*`; zonecheck `zc_B_*.png`.

## Doubtful places (for the orchestrator / reviewer)

1. **P3.MP (bottom left) vs ARESET_N's y-515 run, (497.7, 509.5)**: drawn 3.81, photo 3.68-4.00 (mean 3.80, 7 dark cuts x
   482-516): the original's own gap below 0.1 mm -> a local rule (like `clear_U3_lands`) or the run's east part to its local
   photo axis 515.17 (cuts 515.0-515.5) -- but that leaves TB030 (y 522.52) 3.81 away unless TB030's east part also moves
   to its photo place (523.0-523.35 east of x 474, the same step). Not changed. Crop `b_V058_V059_*.png`.
2. **The step at x ~473** in TB025 and TB030 (TB031 does not show it): photo distortion (the track header's "tilt") or
   design? I moved only TB025's west part (V059's flat).
3. **Right-row warp**: DATA5 / DATA6 at the 0.65 limit; DATA6 stays 0.5 short of the photo's gap to P3.23 and now 4.03
   from DATA5's x+y 1039.2 piece (photo 4.7). A larger move needs the user. `b_rowR_tracks_*.png`.
4. Flats offset by that warp / by ring offsets (the rule keeps the photo gap, the flat follows the drawn neighbour): V041
   NE 0.5 deeper (6.56 vs 7.1), V037 NW 0.45 shallower (6.54 vs 6.1), V023 0.4 deeper (P3.MP top left drawn 0.3 off), V049 N
   0.6 shallower (V047's ring sits ~0.7 south: its S side 8.6).
5. V031's flat is 0.1 deep (below the 0.4 noise limit): drawn because the round ring was 3.87 from P3.8's corner while the
   photo's gap is 3.95-4.01.
6. F.Cu flats on three pairs copied from B.Cu (F hue readings agree within +-0.7).
7. V036's flat is an outline cut (one straight line x 473.7, as D's VL028), not a rule cut.
