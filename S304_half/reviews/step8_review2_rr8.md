# Step 8 re-review rr8: S304_half's FLAG- inner run and S304_full_27's six 0402 caps

Reviewer rr8, 2026-12-03. Two fixes only, each against its build before the fix:

| Part | Board | Build after | Build before | What changed (readback diff) |
|---|---|---|---|---|
| 1 | S304_half | `f8s304h` | `b8s304h` | TH1's footprint (In1 pad instead of In2) and the six FLAG- segments (In2 TK013 -> In1 TJ004); nothing else |
| 2 | S304_full_27 | `f8s27` | `o8b27` | C1 / C2 / C5 / C6 / C7 on C4's land type (pads and footprints), the GND reliefs JB01-JB04 recomputed, C1.1's mask trim recomputed; nothing else |

Result: **1 wrong** (W1, S304_full_27), **1 doubtful** (D1, S304_half), the rest ok (lists below). DRC 0 / 0 on both
builds (S304_full_27: only the three decided island exclusions EXF01-03). 3D models unchanged on every changed footprint.

Crops: `work/S304_half/views/rr8/` and `work/S304_full_27/views/rr8/`.

**How the raw X-ray was read.** The raw 16-bit frame (`x_b6b336b3...png`, the one `registration.yaml` warps into
`XRay.jpg`) was sampled through the board's own X-ray registration (the 58 matched points' homography and the canvas
field) at points I chose: profiles across the supposed run, each sample the mean along the run over +-1.5 to +-6 mil
(the frame is noisy). Values below are raw counts / 1000 ("k"; copper bright, saturation 65.5k). Calibration from this
frame: the drill holes and bare laminate both read 0-4k, a single outer copper layer reads ~0k too (F.Cu's pour corner
inside V062's B.Cu relief lobe), and the full stack saturates at 62-65k, so a gap in one inner layer shows only where the
other layers keep the level near saturation (then a dip to ~54-58k, as on the y 551.5 run below).

---

## Part 1 -- S304_half, the In1 FLAG- run TH1 -> V039 (`f8s304h`)

### Checked and right (ok)

- **DRC** `f8s304h`: 0 violations, 0 unconnected, no exclusions (the same as `b8s304h`).
- **Joins** `innercheck.py --work f8s304h` and `--work b8s304h` give the same output: 19 joined, 0 open, 0 EXTRA JOIN,
  0 loose; number 15 = V039 + TH1.1 joined.
- **The exit due east from TH1 and the run at y 551.5 (x 115-184) are on the X-ray.** Vertical raw profiles across
  y 551.5 (+-6 along the run) show two dips with a plane-level centre, the In1 "channel with a track":
  x 127: 57.6k at y 546.5 / 58.0k at 556.5, centre 62.4-63.0k; x 139: 54.5k / 55.5k, centre 62.5k; x 151: 56.8k at
  547.5 / 56.3k at 557.5, centre 63.7k; x 184: 50.0k at 545 / 52.8k at 557.5, centre 64.9k (plane outside 62-64k). Dip
  spacing 10-11 mil = a 3-mil track in 6-mil gaps after the X-ray's blur. The run's axis (551.49) sits within ~0.5 of
  the dips' midpoint. At TH1 itself the anti-pad ring is shallowest due east (radial profiles at r 40-41: 53.4k at
  0 deg, 47.6k / 48.0k at -8 / +8 deg, 44.7k at +-15 deg; but 51.9k due west too: mild support only).
- **The In1 channel**: the plane ZJ01 lost exactly one piece, 9652 mil^2 along the run (fill diff `b8s304h` -> `f8s304h`;
  nothing else in ZJ01 changed). Width 15.04 = 3 + 2 x 6.02 at x 140, x 380, on the NE diagonal, at x 590 and at
  y 400 on the vertical leg = the plane's track rule `plane_track_In1` 0.1524 mm (6.0). At x 300 it reads 16.06 because
  V065's anti-pad (bottom y 554.6) meets the channel (top 555.48); V066 the same: the web between them is thinner than
  the plane's min width, so those two anti-pads open into the channel (by rule; the X-ray shows dark under both vias
  there too).
- **Teardrops now on In1**: In1 +291.0 mil^2 = TH1 199.3 (box x 80.7-115.1, y 546.0-556.9: 10.9 wide, 5.9 past the pad's
  edge = the 6 x 11 land class) + V039 91.8 (box x 612.5-624.2, y 355.5-371.2: 11.7 wide, ~8 past the ring = the 8 x 12
  via class); In2 -281.3 (TH1 189.6 + V039 91.7 gone). TH1's footprint keeps its In1 pad (`zone_layer_connections
  In1.Cu`); its anti-pad on In1 is unchanged (the TH hole rule governs it).
- **Geometry and clearances**: (78.72, 551.49) -> (190, 551.49) -> (201.51, 563) -> (450, 563) -> (563, 450) ->
  (618.36, 450) -> V039: exact 0 / 45 / 90 deg; track to the nearest holes: V051 12.6 (y-450 leg), V062 14.1 (diagonal),
  V064 24.3 (y-563 leg), all above the 7.5 hole clearance.
- **Known / not decidable (ok)**: the NE diagonal crosses V062's B.Cu relief lobe at ~(505, 505), where the raw X-ray
  reads 0-2k across the drawn track (no bright stripe). Not evidence against the track: F.Cu's pour corner covers part
  of the same lobe and reads 0k as well (one layer is below this frame's floor).

### D1 (doubtful) -- the y 563 leg is not the X-ray's FLAG- channel; it sits on the band of the supposed In2 U3_VCC run

Layer In1, (201.5 .. 450, 563).

- **x 202-228** (from the jog to the band): no channel. Raw profiles across y 563 at x 213 and x 216 (+-1.5) read
  61-65k flat over y 550-576 (no dips at 556 / 570); here the stack is near saturation, so an In1 gap would show as on
  the y 551.5 run (54-58k). The jog itself (190 -> 201.5) sits on a dark diagonal blob (38-43k, ~8 wide, its middle
  ~1.5 SW of the drawn jog, no centre bump): consistent with a turn there, not with a track continuing at y 563.
- **x 228-398**: the X-ray has one broad band at y ~563, but with **no centre bump** (single dip, FWHM ~10): x 238
  45.5k at y 561; x 262 38.7k flat y 560-567; x 368 51-52k flat y 560-567; x 392 49.6k at y 562 (plane 61-64k). The
  y 551.5 run's track lifts its channel's centre back to plane level; here nothing does.
- **The band belongs to U3_VCC's route**: at its west end it turns up-left into V063's anti-pad (perpendicular profiles
  across In2 TK007/1 (V063 -> (243.73, 564)) at 50 % / 70 % of its length: one dip on x - y = -331, 42.2k at (221.1,
  551.9), 50.9k at (228.0, 558.9), joining the y 563 band at x ~232). The drawing already has the supposed **In2
  U3_VCC run TK007/2 at y 564, x 243.73-380.41** (V063 -> V064) on this band. The new In1 FLAG- leg at y 563 now runs
  1 mil above it on the adjacent layer for 137 mil: two supposed tracks read from one single-channel X-ray band.
- The rest (the NE diagonal, y 450, the x 618.4 leg to V039) is a clean supposed route (geometry, clearances above).

Concrete suggestion: **no drawing change** is needed for DRC or joins (In1 is supposed, and the X-ray shows no other
continuation of the y 551.5 channel past the jog that I could trace). Correct the record instead: on the review page /
README, say that the X-ray supports the In1 FLAG- run **from TH1 to the jog (x ~190) only**; from the jog to V039 it
is supposed, and its y 563 leg stacks over the supposed In2 U3_VCC run TK007/2 (y 564, x 243.7-380.4) on one X-ray
band. If the orchestrator prefers not to stack two supposed runs on one band, move the y 563 leg off TK007/2's band
(either leg); the X-ray does not decide which.

### Note (not a finding): this X-ray is oblique by a few mil

Along y 563 the raw dips at x 197 / 207.5 / 221.5 match B.Cu's gaps at x 191.4 / 202.3 / 215.4 (`measure.py cut B.Cu
212 563 --angle 0 --dark`: widths 6.2 / 6.0 / 5.9) shifted +5.2 .. +6.1; at y 575 the dips at x ~402 / ~430 match U4.5's
pour gaps at 396.9 / 423.0 (+4.6 / +7.0). TH1's hole reads only 32.5 x 37.5 wide in the raw frame (drill 42.6). So the
component face appears ~+5.6 mil in x from the via-barrel (mid-plane) registration and the sensor face about as much
the other way; In1 / In2 features may be read ~3-4 mil off in x (less in y). This does not change the y 551.5 reading
(a y position); it limits any x reading of inner features on this board. (README step 4 says the barrels show no
measurable face offset.)

---

## Part 2 -- S304_full_27, C1 / C2 / C5 / C6 / C7 on C4's land type (`f8s27`)

Drawn now: all twelve lands roundrect 19.80 x 21.90, r 3.2 (rratio 0.1616), pitch 35.58; mask margin 2.28 kept;
teardrops 2.5 x 7 per pad, 2.5 x 11 at C2.1 / C5.2 / C6.2 / C7.2 (the wide-track joins).

### Checked and right (ok)

- **DRC** `f8s27`: 3 violations, all excluded (isolated islands ZB06 / ZB07 / ZB08 = EXF01-03), 0 unconnected (as
  `o8b27`).
- **Across (y)** on B.Cu (`measure.py rect B.Cu --hint 19.8,21.9`, sides with spread < 1 used): C7 22.01 / -, C6 - /
  22.04, C5 21.80 / 21.95, C4 21.81 / 21.78, C2 21.67 / 21.65, C1.2 21.19 (C1.1's top carries the via link). 21.9 fits
  C2-C7 (the old 22.4 was 0.35-0.75 too wide on all). C1 reads ~0.3 per side narrower (cuts at x 478 / 484 / 490: 21.13 /
  21.09 / 21.18): zoom only, within the six's scatter -- ok as drawn.
- **Ends (x)**: 19.07-20.30 (unchanged 19.8; e.g. C7.2 19.07, C2.2 20.20): scatter, ok.
- **Corners**: `measure.py edges B.Cu` along the diagonal of 22 clean corners against each land's own measured sides:
  deficit 0.74-1.85 -> r 1.8-4.5, **median 3.46** (per cap: C7 ~3.7, C6 ~3.8, C5 ~2.8, C4 ~2.9, C2 ~2.9, C1 ~3.7) vs
  drawn 3.2: the copper corners are round on all six; one radius fits.
- **ZB01's straight edges** came ~0.25 closer with the narrower lands and now sit nearer the photo: `zonecheck.py
  B.Cu --box 200 145 510 285`: MISSING 65 -> 11 mil^2, EXTRA 437 -> 307 mil^2 (`o8b27` -> `f8s27`). The pour finger
  under C7.1 (photo copper at x 238: y 227.27-230.03) is now drawn (227.09-230.47; it was the 22.1 mil^2 MISSING blob).
- **ZB03** under C5.2 (x 323.6): photo edge 190.49, drawn 190.83 (was 191.08). Its strip at x 278 now ends at 199.15
  (photo copper 189.83-197.57; was 196.12): 1.6 long instead of 1.45 short, zoom only. **ZB06** under C1.1 (x 444 / 450 /
  455): photo top 276.20-276.26, drawn 276.88 (was 277.13).
- **Teardrops** (B.Cu |change| 122.9 mil^2 = 99.1 added + 23.8 removed): the new one at C5.2's diagonal join (82.7
  mil^2 with its part inside the land; o8b27 had none at that corner) fills the photo's fillet at (316-319.5, 164-172);
  C2.1's diagonal (-10.1) and C6.2's diagonal (-5.7) and the small changes at the C6.2 - C7.2 and C2.1 vertical joins
  (1.8-4.3 each) follow the photo's fillets at 1x (crops `c52td_*`, `c21td_*`, `c62td_*`).
- **B.Mask** (`maskcheck.py S304_full_27 B`, the fab shift (+0.50, +0.65) applied): OPEN+ 413 -> 212 mil^2 round the
  caps (per pair 120 -> 70, 108 -> 66, 188 -> 76), WHITE 2854 -> 2862 (unchanged); C1.1's via trim recomputed and
  smaller (its bottom OPEN+ 56.8 -> 15.7 + 9.2 + 6.4). The 2.28 margin is a decided value; the narrower openings fit the
  photo better.

### W1 (wrong) -- the rounded corners move ZB01 off the photo at three places (a spur under C7, two relief notches)

Layer B.Cu, zone ZB01 (GND). The pour keep-outs follow the new r 3.2 corners: the pour-to-pad clearance (7.1) round
C7.2's lower-left corner and the GND reliefs JB01-JB04 round C6.1 / C7.1 / C2.2 / C1.2 now recede ~1.3 along each
corner diagonal, and 2-5 mil where two keep-outs meet. The photo's pour follows the old sharp-cornered geometry there
(`o8b27` met it within 0.1-0.45):

| Place | Photo (`measure.py edges B.Cu`) | `f8s27` drawn | `o8b27` drawn |
|---|---|---|---|
| Spur between C7.1's relief and C7.2's lower-left corner, x 242-247.5, y 221.3-226 | x 244: copper only y 226.17-228.50; x 246: no copper in y 218-234 | x 244: 221.26-228.60; x 246: 222.62-226.60 (zonecheck EXTRA 28.4 mil^2, thick 4.7) | no copper there |
| Relief notch west of C6.1 / C7.1, y 190.5 | pour tip x 209.84 (209.67 at y 191.5) | 211.98 (+2.1; EXTRA 10.2, thick 2.5) | 209.74 |
| Relief notch east of C2.2 / C1.2, y 238.5 | pour tip x 497.21 (497.18 at y 237.5) | 494.03 (+3.2; EXTRA 15.7, thick 3.5) | 496.76 |

The spur shows at a whole-part crop (`c7_1x_fill.png`, zoom 5) as a round-topped bump of pour in the bare gap under
C7. Crops: `c7bot_*`, `c67l_*`, `c12r_*`.

Suggested change (copper by rules, no hand cut): give the shared land type (C4's, now on all six caps) **sharp
corners** -- rect 19.8 x 21.9, keeping the 21.9 across and the 2.28 mask, dropping r 3.2. The photo's corner rounding
(median r 3.46) then becomes a zoom-only difference (1.3-1.4 mil along each corner diagonal, ~2.5 mil^2 per corner:
etch rounding of a rectangular land), while the pour round the corners returns to the geometry the photo shows. Check
afterwards with `zonecheck.py S304_full_27 B.Cu --box 200 145 510 285`: no EXTRA at (244, 224), the notch tips back at
x ~209.8 / ~497.2, and the C7.1 finger (x 238, y 227.3-230.0) still filled. If the orchestrator keeps r 3.2 (the copper
corners are round on the photo), list the three spots as known differences instead (2.1 / 3.2 / 4.9 mil).
