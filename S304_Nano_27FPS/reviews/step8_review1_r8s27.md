# S304_full_27 step 8 (DRC to zero, ring flats, lands, moved tracks, 3D models) -- review r8s27

Reviewer r8s27 (independent; the photos and the frozen build `--work o8b27` only; `--work o8a` = the build before
step 8b, for before / after). Crops in `work/S304_full_27/views/r8s27/`. Units mil, board coordinates (top view).
"Photo r" = the copper edge's distance from the drawn via centre along a ray (B.Cu: Otsu edge, offset 0).

**Result: 1 wrong, 2 doubtful, the rest ok.**

- **W1 (B.Cu, lands)**: C1, C2, C5, C6 and C7 read exactly like C4 on the photo (about 21.8 across, corners r about
  3.2-3.9); they are still drawn on the shared 0402 type (22.4 across, square corners). Put all six 0402 caps on one
  board land type (C4's). Details under W1.
- **D1 (U3's 3D model)**: every stitch is on its land, but the die sits about 8 mil (0.2 mm) left of the photo's die
  and is not turned with it (about 1.15 deg). A question for the user, as on B.
- **D2 (F.Cu flats read through the mask)**: V029's and V035's F.Cu flats toward the via below may be 0.5-1.0 deeper
  on the photo than drawn; F.Cu cannot settle it (+-0.7). Keep as drawn.

## How I measured

- **Ring flats, B.Cu**: a batch of measure.py-style brightness profiles along 72 rays (every 5 deg) from each drawn
  via centre, r 0-14 (script `rays.py` in my scratch folder, measure.py's own `profile` / `local_thr` / Otsu). Photo
  ring edge = the first light-to-dark crossing beyond r 4; the gap = up to the next dark-to-light crossing. The drawn
  edge and gap come along the same ray from the readback (the via's ring at its `dia_layers` size + its pad zone fill
  + own-net tracks; the other nets' copper). All 62 vias on B.Cu and on F.Cu. Ring centres: `measure.py circle`.
  Via-to-via gaps: `measure.py edges` along the line joining the centres.
- **Ring flats, F.Cu (blue mask)**: Otsu edges are useless here (they find the mask dimple at r about 5.8). I used the
  surveyors' highlight profiler (`work/sensors/g3w/ws3/hprof.py`, radial sectors and profiles across via pairs). On
  four untouched full rings (V004, V007, V008, V010) the copper edge shows as a weak line at r 7.2-8.1 and a strong
  rim line about 0.9 (90 deg) to 1.5 (0 deg) further out, **only on the sides facing E, SE, S and NE**; on the W and
  N sides no edge line shows at all. So only E- and S-facing F.Cu flats can be read, against that calibration.
- **Lands**: `measure.py rect --hint` on B.Cu; corner radii from one ray per corner (the edge along the
  centre-to-corner direction solved for the radius; script `corners.py`). Mask openings: view.py crops on B.Mask
  (fab shift applied) and `maskcheck.py B` before / after.
- **Tracks**: `measure.py cut` across each moved run (45 deg cuts on the diagonals, x+y read off), `edges` for the
  photo gaps to P3's land corners; drawn gaps from the readback.
- **Nothing else moved**: an item-by-item diff of the two readbacks (o8a vs o8b27); `trackcheck.py` (F.Cu, B.Cu) and
  `innercheck.py` on both builds; `zonecheck.py B.Cu --offset 0` on both builds (P3 field + fan field + arrays + R2);
  per-net drawn copper area differences (script `cmpnet.py`); drawn minimum clearances and hole clearances from the
  readback (script `minclr.py`).
- **3D**: `kicad-cli pcb render` (top, bottom, an angled bottom view, close views of the die and P3; a scratch copy of
  the board without the shutter model for the die views).

## DRC (o8b27 `drc.json`)

- 0 violations, 0 unconnected; 3 excluded, exactly EXF01-EXF03 (isolated_copper ZB06, ZB07, ZB08). OK.
- The three islands on the photo (`b_islands.png`, `b_p3field.png`): ZB06 (x 395-470, y 255-372, the finger between
  U1's columns), ZB07 (x 405-475, y 355-397) and ZB08 (x 515-555, y 345-405, right of P3.8-P3.12) are copper with a
  dark gap all round; no track, via or land joins any of them. The exclusions fit. OK.

## W1 -- the 0402 caps: one land type for all six (B.Cu)

What the photo shows (`measure.py rect B.Cu --hint 19.8,22.4`; corner radii by `corners.py`, clean corners only):

| Land | across (y), photo | along (x), photo | corner r, photo | drawn |
|---|---|---|---|---|
| C4.1 / C4.2 | 21.83 / 21.78 | 19.83 / 19.58 | 3.2, 3.2, 1.9, 3.7 / 3.9, 2.9 | 19.8 x 21.9, r 3.2 (own type) |
| C5.1 / C5.2 | 21.81 / 21.94 | 19.60 / 20.25 | 3.6, 3.2, 2.8, 3.0 / 3.0, 3.4, 3.9 | 19.8 x 22.4, square |
| C6.1 / C6.2 | 21.80 / 22.02 | 19.79 / 19.28 | 3.9, 3.5, 3.6, 4.3 / 3.8, 3.7, 4.0 | 19.8 x 22.4, square |
| C7.1 / C7.2 | 22.01 / 22.09 | 19.80 / 19.06 | 4.4, 4.5, 4.1, 4.1 / 3.6, 3.5, 2.8, 3.5 | 19.8 x 22.4, square |
| C2.1 / C2.2 | 21.66 / 21.65 | 19.47 / 20.18 | (traces) / 3.7, 3.1, 4.0, 3.1 | 19.8 x 22.4, square |
| C1.2 (C1.1 joined by traces) | 21.18 | 20.15 | 4.3, 3.9, 3.6, 3.8 | 19.8 x 22.4, square |

The five caps read the same as C4 (across 21.65-22.09, mean about 21.85; corners r 2.8-4.5, median about 3.6),
not as their drawn 22.4 square lands; both ends come in about equally (C6.1: photo y 161.76-183.56, drawn
161.47-183.87; C5.1 161.74-183.55 / 161.56-183.96; C7.1 197.98-220.00 / 197.77-220.17; C2.2 208.80-230.45 /
208.46-230.86). The B.Mask crop (`bm_caps.png`) shows the same rounded silver lands in all openings.

**Change**: give C1, C2, C5, C6, C7 the board land type C4 already has (roundrect r 3.2, 19.8 x 21.9, the same
pitch 35.58, centred where the lands are now); keep each part's own mask value (2.28 for the 0402s; C1.1's trimmed
opening as it is). The shared 0402 type (C / D's) stays unchanged. Then one board type serves all six 0402 caps.

## D1 -- U3's die model (doubtful: a question for the user)

- The model (C's 23-wire 0.24 mm die, 6.0 x 5.0 mm): **all 23 stitches lie on their lands** (renders
  `r3d_die_test.png`, `r3d_die_right.png`; each wire ends on the upper half of its land, U3.1 .. U3.23). The wires are
  vertical in the model: each die pad sits about 0.6 left of its land's centre.
- Measured in the renders (scale from the bond lands' 9.449 pitch): model die x 220.6 .. 456.8, die-pad row y 297.8,
  top edge y 291.1, not turned.
- Photo (F.Cu, `f_die_tl.png`, `f_die_tr.png`; `measure.py edges F.Cu`): die from x 227.8 (light edge band 227.8-
  232.4, dark body from 231.65) to x about 462-467 (right side muddled by a dark margin); top edge y 290.2-290.9 at x
  260, 293.4-293.9 at x 420 (turned about 1.15 deg, the drafter's 1.25); the bond balls at y 296 (x 244.5) .. 299.5
  (x 452.5), 23 at the land pitch, **8.2 right of the land centres** (ball 1 at 244.5 vs U3.1 at 236.3).
- So the model's die is about 7-9 mil (0.2 mm) left of the photo's die and its pads 8.8 left of the photo's balls.
  The light band at the left edge reads as part of the die's top (the die from 227.8 to about 463 is 5.96 mm, the
  model's 6.0), so I cannot confirm the drafter's parallax explanation; the original's wires simply lean about 8 mil
  (0.2 mm) right from land to ball.
- Moving the model 8 mil right would put the stitches off their lands (half land width 2.8), so it should not be moved.
  Turning it about 1.15 deg round the die centre keeps the stitches on the lands (they move about +-1.8 in y along the
  14.75-long lands) but is barely visible at 1x.
- **For the user** (as B's "b (later)"): keep it as placed, or a model variant from the user's generator with the die
  pads about 0.2 mm right of the stitches (and, if wanted, the die turned 1.15 deg), placed with the stitches on the
  lands as now.

## D2 -- F.Cu flats facing S on V029 / V035 (doubtful; keep)

- V029 F.Cu bottom (toward V030): the strong rim at r 7.36 (profile across the pair from (563.45, 342.6) at 92 deg);
  the S-facing rim of an unflatted ring sits about 0.9 outside its copper (V030's own bottom rim 8.82 for its round
  7.9; references V007 / V010 8.81-8.84), so the photo's flat edge is about r 6.45; drawn r 7.46.
- V035 F.Cu bottom (toward V037): rim at r 7.81 -> copper about 6.9; drawn r 7.40-7.54.
- The same reading gives V037's and V042's round F.Cu bottoms about 0.56 inside 7.9 (rims at 8.26).
- These are within the F.Cu reading noise through the mask (+-0.7, the brief), the N-facing partners' edges (V030,
  V037, V041, V047 tops) cannot be read at all, and the B.Cu face of the same pairs agrees with the drawing exactly
  (below). No change.

## Checked and ok

### Ring flats, B.Cu (both halves, 27 via layers with flats measured ray by ray)

- **447 flat rays on 27 vias** (V005, V006, V009, V011, V012, V015-V019, V023, V024, V029, V030, V035-V037, V041-V043,
  V047-V049, V054, V055, V058, V059): photo minus drawn edge mean -0.02, median -0.03, mean |d| 0.21 (9 % over 0.5);
  the gaps photo minus drawn mean -0.01, median 0.00, mean |d| 0.31. As close as D's (r8r: 0.15 / 0.18). Examples
  (photo / drawn): V011 (the die fan's most cut ring, 6 flats) 48 rays, mean -0.05, gaps 0.00; V016 (B d 10.7) 34
  rays, NW flats r 5.30-5.49 / 5.36-5.46; V042 42 rays +0.07; V035-V037 B pair 7.37 / 4.88 / 6.40 vs 7.38 / 4.88 / 6.38.
- **Via-via pairs on B.Cu** (centre line; photo vs drawn ring / gap / ring): V029-V030 7.45 / 5.03 / 7.13 vs 7.45 /
  4.96 / 7.20; V035-V037 as above; V047-V049 8.62 / 4.36 / 6.56 vs 7.86 / 4.53 / 7.14; V037-V041 8.17 / 4.34 / 7.21 vs
  7.87 / 4.74 / 7.12; V008-V010 (both round) 7.48 / 4.67 / 7.76 vs 7.9 / 4.11 / 7.9; V007-V013 7.56 / 4.25 / 8.22 vs
  7.9 / 4.23 / 7.9; V004-V005 7.65 / 4.48 / 7.91 vs 7.9 / 4.26 / 7.9. All gaps right within about 0.4 (V008-V010: the
  photo 0.56 wider: zoom-level).
- **Zoom-level sectors (ok, as D's "flats 0.4-1.0 off" not adopted)**: V048 NE (20-75 deg) drawn 0.5-0.8 deeper than
  the photo with the same gap (P3's right-row lands placed from the mask photos: the known warp); V005 E (5-35 deg)
  drawn 0.3-0.8 deeper; V016 E (5-15 deg) drawn 0.2-0.6 deeper, photo gap 4.0-4.3 vs drawn 4.9; V037 NE a 1-mil horn
  where the pad zone's arc round P3's land corner meets the ring (`b_v037_z.png`; the whole V037 B ring reads 1.06
  low); V017 W flat ends at 200 deg while the photo's ring stays 0.6 inside to 215 deg.
- **No flat drawn where the photo has none; no missed flat.** Every "ring reads small" spot I found next to other
  copper is a B.Cu ring that sits off the drawn via centre on the B photo (not a step-8 item): V013 1.0 W (fit
  (368.80, 238.74) r 8.00, round), V019 (0.6, 0.7), V024 1.07 low, V030 / V037 / V047 0.9-1.1 low, V036 about 0.8
  lower-left (the P3 field reads low on B.Cu: the known warp). V002 / V003 sit inside the GND piece (its edges, not
  ring flats).
- **Smallest rings**: V016 B d 10.7 (photo NW flats r 5.3-5.5), V011 F d 10.0 (F: the dark laminate band between
  CAM_DATA5's rim at x 290.4 and V011's inner circle at x 294.5 leaves no room for copper beyond r 5.0: fits), V009 F
  10.5 (its W side cannot be read; the dark gap between V005's rim and V009's inner circle fits V009's copper at
  r 5.26 and a 5.0-5.3 gap: drawn 5.04). `board.yaml` min via 9.9 / annular 1.9 fit the drawn 10.0 / 2.0.
- **ZB01 at V054 / V055** (`b_v054_o8a.png` / `_o8b27.png`): the GND bar plus the two rings read as one copper area,
  as before; the rings now cut back at the L3 land corners as on the photo (GND removed 16.6 / 19.4 mil^2 there).
- **ZB04 by V017** (CAM_VCC21, not GND): its lost 52 mil^2 are now covered by V017's pad zone; the net's copper in the
  box (425-452, 230-258) changed by -4.0 mil^2 only (V017's W flat). The ring + neck into C1.1 reads as on the photo
  (`b_v017_*.png`).
- **The pours**: F.Cu GND changed by -2.6 / +3.9 mil^2 over the whole board; B.Cu GND -68 (the V054 / V055 / V058
  flats, C4) / +82 (along the narrowed array lands); the islands +16 (ZB06) / +28 (ZB07) / -3 (ZB08) along the
  narrowed lands. zonecheck B.Cu: step 8b removed 14 EXTRA blobs of 10-30 mil^2 (V016, V042, V037, V055, V054, the
  ARESET_N jog, V047, V009, V036, V049, V023, V011, V019, V024) and the MISSING one at (468.5, 373.9); the new blobs
  are all <= 10 mil^2, <= 2.1 thick (rounded clearance corners at the narrowed land corners, e.g. ZB07's corner by U1.4
  at (433, 377)). Priorities: pours 0 / 2, GND pad zones 1, signal pad zones 3 (west), 3-5 (east: V029 4, V035 5, V037
  4, V047 4); the results fit the photo, so the order is fine.

### Ring flats, F.Cu (read through the mask; 9 via layers and 8 pairs)

- E- / S-facing flats that can be read (rim position minus the reference offset): V013 at 45 deg photo about 7.0
  (drawn 7.22), at 30 deg 7.1-7.2; V016 at 45 deg 6.65-6.7 (drawn 6.72); V011 at 310 deg about 7.0 (drawn 7.16);
  V005 at 130 deg weak edge line 6.24 (drawn 6.46); V049 at 265 deg weak line 7.26 (drawn 7.16). All within 0.3.
- Round sides that must stay round: V004 E rim 9.46 (round), V008 E rim 9.23 (round: no missed flat toward V010),
  V007 toward V013 rim 8.5 (round), V047 bottom 8.64 (round), V005 toward V009 7.65-7.78 (round). OK.
- W- and N-facing flats (V006, V009, V011 W, V012, V017, V018, V019, V030, V037 tops) show no edge through the mask:
  not checkable; the crops (`f_v011_wide.png`, `f_p3col.png`) show nothing that contradicts them. V029 / V035: D2.

### The array lands and their openings

- R2, U1, U2, L3 at 10.0 x 21.55 (inner end kept): photo widths 9.44-10.53 (mean 9.84 over 11 lands), lengths
  21.27-22.24 (about 21.6); ends where drawn within 0.3 (R2.8 y 122.59-143.93 vs 122.47-144.01; L3.8 509.22-530.49 vs
  509.00-530.55; U1.5 x 362.73-384.19 vs 362.62-384.17). OK.
- B.Mask openings (expansion 2.0, fab shift applied, `bm_r2.png`, `bm_u1.png`): the drawn openings follow the outer
  edge of the dark band round each silver land, as before; maskcheck B over R2 / U1 / U2 / L3 before and after: WHITE
  unchanged (466 / 900 / 225 mil^2), OPEN+ 90 -> 85, 75 -> 71, 91 -> 83 mil^2. OK.
- C4's own land (roundrect r 3.2, 21.9 across): photo 21.83 / 21.78, r about 3.2. OK (and W1).

### Moved tracks (B.Cu, In1)

- **ARESET_N TB025, the run at y 515**: the photo's centreline reads 514.13-514.32 for x 446-470, 514.47 at 473, 515.00
  at 476-480 and 515.05-515.5 further east: the 0.65 jog drawn at x 473.15-473.8 is on the photo (the east part reads
  up to 0.5 lower: zoom-level).
- **TB025 in the P3 field**: photo x+y 938.54-938.71 on the upper diagonal (drawn 938.8), 940.34-940.84 on the lower
  (drawn 940.7), and the 1.9-long vertical piece at x 523.88 (drawn 523.8). The step is on the photo. OK.
- **TB039 (FLAG-)**: photo x+y 956.67-956.83 (one 956.02 near its end), drawn 956.65. OK.
- **TB030-TB033**: along the diagonals the B.Cu photo's lines are not quite 45 deg (x+y grows 1-2 along each), so
  single cuts differ by 0.4-1.0 from the drawn lines; at the places that set the clearance (the P3 land corners) the
  photo's track edges sit 0.2-0.3 from the drawn ones, and the photo's gaps along the 45 deg line to the rounded land
  corners are 4.69-5.13 (drawn to the square corners 3.94-4.03; a corner r of about 2.7 accounts for the rest). The
  moves fit the photo relative to P3's lands (`b_p3_tb03x.png`). OK.
- **In1 FLAG+ (supposed)**: moved to x 549.5 from y 226.5 to 385 (2.0 W of before); the X-ray's strip reads about
  x 551 on the low-zoom crop (`xr_in1_flag_bare.png`), too blurred to place within 2 mil; allowed for supposed tracks.
  Hole clearances now 7.60 (V030) / 7.70 (V024). The In1 GND plane ZJ01 follows the run by its rule (-59.7 and
  -16.6 mil^2 along the upper part, x 431-541, y 172-281); no In1 photo, the X-ray cannot resolve it. OK.
- **Inner pads**: V035 / V037 In2 14.6, V029 / V030 In2 15.4, V047 / V049 In1 15.4: drawn gaps 4.04 / 4.21 / 4.14
  (>= 3.94), no photo for these layers. OK.
- trackcheck F.Cu 17 joined (+ the S2 under-die EXTRA JOIN, unchanged from o8a), B.Cu 42 joined, 0 open, 0 extra
  joins, loose = the 3 islands (as o8a); innercheck 11 joined, 0 open, 0 EXTRA JOIN (as o8a). Nothing else moved: the
  readback diff lists only the pad zones, the array / C4 lands, R2 / U1 / U2 / L3's centres (0.1-0.2, inner ends kept),
  the tracks above, the TH1 / TH2 In1 pads, ZB06's and JB06's outlines and the models.

### Rules

- `clear_U3_lands` 3.8: drawn U3 land-land 3.818, land-track 3.810-3.811 (decided). OK.
- `clear_P3MP_ARESET_N` 3.8: photo gap between P3's bottom-left MP tab and the ARESET_N run 3.74-4.00 (6 cuts at x
  486-506; one 4.58 at the tab's rounded corner), drawn 3.81. Fits.
- Hole clearance 6.3: the drawn minimum is F.Cu CAM_DATA5 (TF004/2, x 287.85) past V011's hole, 6.38. The photo's
  strong right-edge rim of that trace sits at x 290.35-290.5 (hprof at y 226-234); on the reference traces the same
  rim sits 2.6-2.9 right of the centre, so the photo's centreline is 287.6-287.9: the track is where the photo has it.
  Next: F.Cu V011 vs TF004/3 7.11, B.Cu V023 vs P3.MP 7.05, V016 vs TB017 7.18. OK.
- Edge 7.8 and hole-to-hole 12.0 (V011 / V005 12.18): DRC 0. OK.
- Remark (no change needed): the F.Cu rule RE34 (`PZF_V037`, all items) is 3.9, below the board's 0.1 mm; the drawn
  gaps it governs come out >= 3.94 (V041's ring 3.94), so it changes nothing; if the file is touched anyway, 3.94.

### Teardrops

- U3's F.Cu funnels at the 3.94 clearance (`f_funnels_W.png`, `_E.png`): the flare into each land at the window edge
  reads as on the photo at 1x. OK.
- V009's B.Cu via teardrop (gone since o8a) at (320.6, 231.5): the photo shows the ring meeting the trace with only the
  ring's own curve (`b_v009_*.png`); no flare is missing. OK.
- Via teardrops at the flatted vias (anchored on the smaller rings): none reaches beyond its ring + pad zone + track by
  more than 1.8 mil^2 (V005, V015, V018, V029, V030, V017 F); the two large "teardrops" at V029 / V035 B are the land
  necks into P3's lands and match the photo (`b_v029_v035_td.png`). Nothing looks wrong at 1x.

### TH1 / TH2 inner pads

- In1 pads d 61.03 on TH1 (FLAG-) and TH2 (FLAG+) where TJ001 / TJ003 leave; on the X-ray (`xr_th1.png`, `xr_th2.png`)
  the light pad ring (r about 30) and the dark anti-pad (out to r about 37.6) match the drawn pad and the In1 plane's
  cut; the strips leave at y about 76 (TH1, drawn 76.8) and on the SE diagonal (TH2). OK.

### 3D models (`r3d_top1.png`, `r3d_bottom1.png`, `r3d_iso_bot.png`, `r3d_p3_bot.png`, the die views)

- U3: C's 23-wire model, all stitches on their lands (D1 for its place).
- Shutter on TH1: pins in TH1 / TH2 (they show through both holes on the bottom), the paddle over the die (x about
  185-458, y about 194-489 vs the die 221-457 x 291-488), nothing under the frame on the sensor side (only vias). OK.
- P3: Hirose DF40C-24DP, 14 tails a side on the 12 signal lands + 2 MP tabs of each row, body centred on the rows.
- U1 / U2 / L3: Taiyo Yuden BK20104M121-T, electrodes on the lands (U1 / U2 turned, L3 not). R2: KiCad's
  R_Array_Convex_4x0402 turned -90, terminals on both rows. C1, C2, C4-C7: KiCad C_0402; R1 KiCad R_0402; on their
  lands. No model on TH2, H3-H5, MW1 (as the other boards). OK.
