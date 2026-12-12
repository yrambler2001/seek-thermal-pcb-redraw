# Board D step 5, F.Cu tracks: review of the area "bga_w" (reviewer rbw)

Area: U2 columns A-D and the parts west of it (C8, C6, C26, C27, X1, C20, C21), box x 0-290, y 0-430 mil.
Seen: the F.Cu photo and the shared drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no decision
files, no drafter report, no netlist readings. All numbers are raw F.Cu photo readings (F.Cu offset 0, so raw = design).
"off" = photo centreline minus drawn centreline, across the track. Noise on F.Cu: 0.5 mil.

## Summary

| class | count | what |
|---|---|---|
| wrong | 4 | three track ends that run past the photo copper where a trace joins a ball off-centre (VDD into U2.C10, I2C0_SCL into U2.D6, P2_5 into U2.D10), and the P2_5 bend at VU005 (1.0-1.2 off, bend 1.6 too high) |
| doubtful | 2 | VL019's ring slightly flat on both sides facing the XTAL traces (0.4-0.6, at noise level); U2.D10's east side has a small bump (+1.5) towards the J3_8 trace |
| ok | everything else | 29 groups joined, 0 extra joins, 0 loose; no missing or extra trace; every other path within 0.5 (mostly 0.0-0.3); every width class right |

The brief's specific questions: (a) the XTAL2 jog is **real copper**, drawn well; (b) the XTAL1 run **is** 45-degree
steps with short horizontals, drawn well; (c) **yes**, the VDD end reaches 1.7 mil past the photo copper; (d) the
I2C0_SCL end and the P2_5 bend are **not** on the photo (W2, W3); (e) the five links are **solid** land-to-via links
(10.8-12 wide), not spokes; the lands also have real thermal spokes (5.8-7, for the zones step); (f) all five are
**pour** (slivers between clearance outlines and one thermal spoke), not traces.

## trackcheck

`trackcheck.py D F.Cu --box 0 0 290 430`: 29 groups joined, 1 open (g01, the GND pour, 40 pieces: expected until the
zones step), 0 not drawn, **0 EXTRA JOIN, 0 loose**.

## Findings

### W1 (wrong) -- VDD trace VU004 -> U2.C10: the end runs past the photo copper (brief item c)

- Run (229.7, 96.7) -> (250.22, 117.22), w 9.4. The run itself is right: 10 cuts across it (s 6-19.5 from VU004) give off
  -0.41..+0.22 (median -0.1), widths 9.1-9.8 (10.2 at s 13.5, 10.5 in the ring's flare) -> wide. Its axis (x-y = 133.0) passes 5.77 from
  C10's centre (x-y 124.84), so the trace joins the ball off-centre and its NE edge runs into the ball's NE rim.
- Photo (`measure.py D cut F.Cu` at s 21-28.5, angle -45, len 12; and `edges` from C10's centre): the photo's NE copper
  edge lies inside the drawn NE track edge by 0.26 (s 21), 0.33 (22.5), 0.69 (24), 1.0 (25.5), 1.65 (27), 2.5 (28.5).
  At the drawn end corner (253.5, 113.9) the photo edge is 8.75 from C10's centre along the NE diagonal (drawn corner
  10.44): **1.7 mil past the photo copper**.
- Suggested: end the run at about (246.3, 113.3) (s = 23.5, still inside the ball, 7.98 from its centre; the NE edge
  there is ~0.55 past the photo edge), or end it where the photo trace meets the ball (~(245.3, 112.3)) and join
  C10's centre with a short stub (as the planned centre stubs).

### W2 (wrong) -- I2C0_SCL end in U2.D6 at (272.0, 241.65) (brief item d)

- The last 45-degree run (292.3, 221.35) -> (272.0, 241.65) is on the photo up to s = 19.5 (14 cuts, off -0.28..+0.28,
  -0.54 at its upper corner; w 3.2-4.0). Its axis (x+y 513.65) passes 7.97 from D6's centre, so it is inside the ball only for s 26.2-31.2, and the
  drawn end (the axis point nearest the centre) makes the track run 8 mil along the ball's NW rim.
- Photo (cuts at s 21-28.5, angle 45, len 10): from s ~20 the trace has merged into the ball; the photo's NW copper
  edge there is at -0.42..-0.98 from the drawn axis, the drawn NW edge at -1.75: **the drawn track stands 0.8-1.3 mil
  outside the photo copper** over its last ~8 mil.
- Suggested: end the 45-degree run where it meets the ball, about (277.6, 236.4) (s ~21), and join U2.D6's centre with
  a short (vertical) stub inside the ball and the trace's flare. Shortening alone cannot work (the axis enters the ball
  only at s 26.2).

### W3 (wrong) -- P2_5: the bend at VU005 (brief item d)

- Drawn: VU005 (262.3, 97.1) -> (270.35, 105.15) (45 deg) -> (270.35, 121.3).
- Photo: the short diagonal between the ring and the bend (cuts at s 9 / 10 / 11 from VU005, angle -45, len 10) is
  off **-0.91 / -1.16 / -1.10** (to the SW), neck width 4.2 / 3.5 / 3.3 (thin); its axis x-y ~163.5-163.9 (drawn 165.2,
  i.e. it passes ~1.1 from VU005's centre). Horizontal cuts every 0.5 mil (y 100-113): the photo reaches the vertical at
  y ~106.8-107.0 (x 270.09 at y 107, 270.22 at 107.5), not at 105.15. The drawn diagonal's NE edge lies 0.6-1.2 over
  bare laminate between the ring and the bend (crop at zoom 28).
- The vertical run is right: x 270.18-270.66 for y 107.5-112 (off -0.17..+0.31), w 2.9-3.5 -> thin.
- Suggested: path [VU005, (270.35, 106.8), ...]: one short off-45 segment (~50 deg) from VU005's centre to the bend,
  which follows the measured neck within 0.1-0.3 (it lies mostly in the ring's flare), then the vertical as drawn.

### W4 (wrong, same kind as W1 / W2) -- P2_5 end in U2.D10 at (270.35, 121.3)

- The vertical's axis is 7.29 from D10's centre; the drawn end follows the "axis point nearest the centre" rule. The
  photo trace meets the ball at y ~113 (horizontal cuts at y 113-123: one plateau from the ball, west edge 269.9 /
  269.6 / 269.0 / 269.2 / 269.4 at y 115 / 117 / 119 / 121 / 123). The drawn track's west edge (268.6) stands **0.4-1.3
  outside the photo copper** from y 115 to 121.
- Suggested: end the run at about (270.35, 114) and join D10's centre with a short stub (centre-stub step).

Note on W1, W2, W4: all three ends follow the literal "Ends" rule (end on the axis, inside the land, nearest the
centre); the overhang comes from traces that meet a ball off-centre. The planned centre stubs solve all three.

### D1 (doubtful) -- VL019 (J3_21) ring slightly flat towards the XTAL traces

- Radial edges from VL019's centre (`edges`, 20 directions): 7.30-7.39 at -150..-127.5 deg (towards XTAL1 /3) and
  6.9-7.5 at 37.5-60 deg (towards XTAL2 /3); elsewhere 7.6-8.15 (circle fit d 15.63). The zoom-30 crop shows a slight
  flat on both sides. At noise level (0.4-0.6 below the drawn 7.91); it makes the photo gaps larger than drawn (see the
  table), so no change is needed for the tracks. Possibly the fab's pad shaving seen on In2 / In3, much weaker here.

### D2 (doubtful) -- U2.D10's east side bump towards J3_8

- Radial edges from D10's centre: 9.81 at 0 deg, 9.03 at +-10 deg, 8.2-8.9 elsewhere: a small tab ~4 mil tall
  (y ~119-123) on the side facing the J3_8 trace (x 292.55, just outside the box). Photo gap 3.70 there (4.38 at y 118
  and 124), drawn 4.80. A land-shape matter (step 8a), not a track error; reported for the clearance list.

## Brief items (a), (b), (e), (f)

**(a) XTAL2 jog at (220, 431-434): real copper, drawn ok.** Horizontal cuts every 1 mil from y 420 to 446 (27 cuts):
the trace's axis is at x+y 650.8-651.1 down to y 431, then moves to 653.5-653.9 by y 435-437 (a 2.05 mil sideways step,
spread over y 431-435.5: x 220.12 / 219.70 / 219.46 / 219.11 / 218.49 at y 431-435). Both edges of the trace kink there
(zoom-14 crop). Not a seam: the parallel USB0_VSSA trace 14 mil away keeps x+y 671.4-671.9 across y 412-451 (28 cuts,
no step), the XTAL1 trace crossing the same rows has no step, and VL019's ring beside it is round. The drawn vertical
(220, 430.91-433.8) is within 0.3-0.54 of the photo centres (worst 0.54 at y 433, a smooth curve drawn as a 45 / 90
step): ok.

**(b) XTAL1 between U2.B1 and x 175: 45-degree steps, drawn ok.** 46 vertical cuts (x 161-206, every 1 mil): the photo
centre is flat at y 414.24-414.71 for x 201-204 and at 421.54-421.95 for x 189-192, and falls 1:1 between (x 193-198:
y 420.91 -> 415.96; x 175-188 likewise); not one straight line at another angle. Drawn within -0.63..+0.72 at the
corners (rounded on the photo), within 0.3 elsewhere.

**(e) Links C8.1 / C6.1 / C26.1 / C27.1 / C20.1 to their GND vias: solid links, not spokes.** Vertical cuts between the
via ring and the land (x 49 / 50 / 51, C20.1 x 68 / 69 / 70): 10.8-11.1 / 11.0-12.0 (then the land), centred within
0.4 of the drawn link (C27.1 0.3-0.4 above; ok). That is wider than the lands' real thermal spokes (below), so the
drawn wide links (9.4, by the "very short link" rule: narrowest reading >= 7 -> wide) are right. The vias join the pour
solid on their outer side. The same lands also have **thermal spokes** (zones step): C8.1 / C6.1 / C26.1 / C27.1 an
**E spoke** 5.8-6.9 wide (cuts at x 74 / 76 / 78) onto the x ~81.6 strip; C8.1 also an **N spoke** 6.1-7.3 (y 108-112);
C20.1 an **S spoke** 6.1-6.8 (y 434-438). The VDD sides (C8.2 / C6.2 / C26.2 / C27.2 -> VU011 / VU020 / VU031 / VU040)
are land + via ring + a solid link 11.5-12.0 at x 112 (drawn wide 9.4: right); the "D"-shaped dark outlines around
them are only the GND pour's clearance, there is no separate VDD pour.

**(f) Undrawn items: all pour, none a trace** (for the zones step):
- **x ~81.6 strip** (y ~105-255): raw 2.5-3.2 wide (10 cuts), centre x 81.5-81.9, between the GND lands' relief gaps
  and the VDD lands' clearance; joins the main pour at both ends; the E spokes of C8.1 / C6.1 / C26.1 / C27.1 land on
  it. A pour sliver. Narrower than a zone min_width of 3 in places: the fill may drop parts of it (it carries only the
  E spokes; the lands are joined by their W links anyway).
- **y ~142 / 179 / 217 strips** between the VDD islands: raw 2.7-3.65 at x 95-110 (centres 141.9-142.0, 179.1,
  217.3), widening to 5.0-7.7 at x 125 where the outlines curve. Pour slivers, joining the x 81.6 strip to the pour
  east of the islands.
- **x ~99.4 finger** (y ~265-309): raw 2.6-3.7, between C21.1's clearance and C21.2's relief; C21.2's W spoke lands on
  it at y 288; dead end at y ~309. Pour sliver.
- **U2.A3's neck west** (x 168-176, y ~341.7): 6.1-6.6 wide (cuts at x 170 / 172 / 174), ~7 long, centred on A3's row:
  a **thermal spoke** of the pour (same width as the lands' spokes), not a trace.
- **C21.2 (GND)** joins the pour by spokes: N 6.2-6.3, W 5.8-6.5 (onto the finger), E 9.1-9.7; no S spoke.
- **Main GND pour** (west and north part of the box): joins solid VU001, VU010, VU019, VU030, VU039, VU057, VU058, VU074,
  VL009, VL015, VL018 and U2.A1, A2, A4, A5 (broad contact on their west side); A3 by the W spoke; the cap lands by the
  spokes above. Anti-pads in it: VU056 (VDD, large dark ring, no F.Cu join), VL002 (I2C0_SDA). Its edge follows the XTAL
  traces, the X1 lands and the VDD islands.

## Check 5: lands, balls and via rings beside tracks (drawn gap under ~5.5)

Cut through the object's centre towards the track, perpendicular to it (`measure.py D cut F.Cu ... --len D+5`, light and
`--dark`); "photo edge / drawn edge" = distance of the object's edge from its drawn centre on that side. Balls drawn r
8.36, via rings 7.91. Rows marked * involve a track just outside the box (x > 290) beside a D-column ball.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| U2.D8 | J3_6 | SW (135 deg) | I2C0_SCL /3 | 8.47 / 8.36 | 4.05-4.13 | 4.03 | round as drawn |
| U2.D8 | J3_6 | S | I2C0_SCL /4 | 8.21 / 8.36 | 4.87 (4.71-5.11) | 4.70 | round |
| U2.D8 | J3_6 | SSE (73 deg) | I2C0_SCL /5 | 8.64 / 8.36 | 5.36 | 5.38 | round |
| U2.D7 | SPIFI_MOSI | NE | I2C0_SCL /5 | 8.85 / 8.36 | 4.46 | 4.92 | reads larger (D7 reads ~8.7 all round) |
| U2.D7 * | SPIFI_MOSI | E | I2C0_SCL /6 | 8.98 / 8.36 | 4.16-4.49 | 4.55 | reads larger |
| U2.D7 | SPIFI_MOSI | SE | I2C0_SCL /7 | 8.98 / 8.36 | 3.0-3.3 | 4.19 | reads larger; the trace there is 0.2-0.3 nearer and 0.2-0.4 wider (within noise) |
| U2.C8 | GND | E | I2C0_SCL /2 | 9.20 / 8.36 | 4.34 (4.6-5.4 at +-3) | 5.15 | reads larger on that side (other sides 8.3-8.9) |
| U2.D6 | I2C0_SCL | W | SPIFI_MOSI /2 | 8.44 / 8.36 | 5.22 | 5.43 | round |
| U2.D10 * | P2_5 | E | J3_8 /2 | 9.87 / 8.36 | 3.70 (4.38 at y 118 / 124) | 4.80 | local bump (D2) |
| U2.C1 | XTAL2 | SE | USB0_VSSA /3 | 8.53 / 8.36 | 4.22-4.30 | 4.54 | round |
| U2.D1 | USB0_VDDA3V3 | W | USB0_VSSA /2 | 8.29 / 8.36 | 5.89 | 5.43 | round (trace 0.4 farther) |
| U2.D2 | USB0_VDDA3V3 | W | USB0_VSSA /2 | 8.32 / 8.36 | 5.79 | 5.43 | round |
| U2.D1 * | USB0_VDDA3V3 | E | USB0_DM /3 | 8.39 / 8.36 | 4.28 | 4.54 | round |
| U2.D1 * | USB0_VDDA3V3 | ENE (-15 deg) | USB0_DM /2 | 8.04 / 8.36 | 5.42 | 5.09 | round (reads 0.3 small) |
| VL019 | J3_21 | NW | XTAL1 /3 | 7.31 / 7.91 | 5.09-5.39 | 4.41 | slightly flat? (D1) |
| VL019 | J3_21 | SE | XTAL2 /3 | 7.49 / 7.91 | 4.88 | 4.27 | slightly flat? (D1) |
| VL019 | J3_21 | E | XTAL2 /2 (jog) | 8.01 / 7.91 | 7.32 | 7.64 | round |
| X1.2 | no net | SW corner (135 deg) | XTAL2 /9 | corner 2.69 inside the drawn square corner | 6.67 | 3.94 | **rounded corner** (X1 lands r ~7-8 from the area deficit; drawn square) |
| X1.2 | no net | W | XTAL2 /10 | 14.91 / 14.10 at y 382.7 (median left edge 65.83, drawn 65.93, spread 2) | 4.19-5.11 | 4.93 | uneven edge, reads larger locally |
| X1.2 | no net | S | XTAL2 /8 | 15.16 / 14.85 | 4.2-6.0 (median ~5.2) | 5.17 | reads 0.3 larger; the trace has a small bump at x 76-80 |

## Check 6: clearance items from the DRC

| DRC item | drawn | photo gap (raw = design, offset 0) | comment |
|---|---|---|---|
| U2.D8 (J3_6) vs I2C0_SCL near (261.4, 188.1), 2 spots | 3.99 | 4.05-4.13 to segment /3 (4 dark cuts); 4.71-5.11 to /4 | the drawn gap is the photo's (within 0.1): the original's tight spacing |
| X1.2 (no net) vs XTAL2 near (64.8, 404.5), 2 spots | 3.94 | **6.67** at the corner (diagonal cut); >= 5.7 along the bottom edge near the corner | caused by X1's square drawn corners; the photo's lands have rounded corners (r ~7): a footprint matter (step 8a), the track is right |
| U2.C1 (XTAL2) vs USB0_VSSA near (262.1, 409.5) | 4.50 | 4.22-4.30 (3 dark cuts) | the photo is 0.2-0.3 tighter than drawn (both within noise of their centres) |
| XTAL1 vs VL019 (J3_21) near (199.7, 414.5), 2 spots | 4.41 | 5.09-5.39 (3 dark cuts) | the photo is wider: the ring reads 0.6 small on that side (D1), the trace 0.24 farther |

Also measured (not listed): I2C0_SCL /7 vs SPIFI_CS (other area): drawn 4.47, photo 4.4-4.8.

## Checked and found right

Every drawn F.Cu track in the box, about 1,000 profile cuts in all:
- **XTAL2** TFW001 (/1, /2, /3, /6-/11; ~120 cuts) and TFW002: off -0.5..+0.4 (runs within +-0.2; TFW002 +0.2..+0.47), w
  2.98-4.2 -> thin; ends at U2.C1, X1.1 (x+y 407.7 vs 407.46), C21.1.
- **XTAL1** TFW003 (/1-/8, 46 vertical + 22 perpendicular cuts) and TFW004 (10 cuts): within 0.3 except the rounded
  corners (<= 0.72); C20.2 entered on y 422 (photo 421.74-422.47).
- **Dogbones** (necks cut every 0.5 mil): thin A10-VU009, B10-VU014, A8-VU022, B8-VU023, A7-VU032, B7-VU033, C7-VU034,
  A6-VU048, C4-VU066 (narrowest 3.1-4.7), B6-VU041 (5.96, all flare: thin, as the survey); wide C9 / C8-VU024, C6-VU042,
  C2-VL011, B2-VL010, A3 / B3-VL003, D4-VU067 (narrowest 8.5-9.7), the ball-to-ball link D5-D4 (9.1-10.3, wide). Every
  neck on the drawn centre line within 0.4 (A7 +0.2..+0.4, B6 +0.35..+0.48, the rest <= 0.3).
- **SPIFI_MOSI** TFW007 (17 cuts, within 0.41 except 0.53 at its corner, w 3.0-4.0), **I2C0_SCL** TFW005 /1-/6 and /7
  up to s 19.5 (52 cuts, within 0.3 on the runs, w 2.7-4.0); the J3_16, P2_9_P1_0, J3_20, SPIFI, RESET_N, DBGEN and
  TMS_SWDIO dogbones are in the list above.
- **VDD** run VU004-C10 (except its end, W1) and the 8 cap links (C8 / C6 / C26 / C27 to their VDD and GND vias, C20.1
  to VL018): centred within 0.4.
- D-column tracks inside the box (also from the neighbouring drafters): J3_6 out of D8 (TFN001/1, 11 cuts, within 0.3),
  J3_8 into D9 (TFW006/3, 9 cuts, x+y 430.27 vs 430.43), USB0_VSSA out of D3 (TFM005/1-/3, TFM004/3; 70 cuts, within
  0.4 except -0.53 at y 367), USB0_VDDA3V3 D2-D1 and down (TFM001, 21 cuts, w 7.0-7.8 -> mid, within 0.3).
- Completeness: tiles of 100 mil at zoom 7 over the whole box plus zoom 10-30 crops at every junction: no plain trace
  missing, no drawn track without copper. Free (no-net) balls A9, B9, B4, B5, C3, C5 and lands X1.2, X1.4 are free on
  the photo; VU013 (J3_23), VU059 (I2C0_SDA), VL001, VL002 have no F.Cu trace, as drawn.

## Orchestrator's decisions (2026-11-24)

- **W1 adopted:** TFW014 (VDD, VU004 -> C10) ends at (246.3, 113.3) on its axis, 7.98 from C10's centre, inside the ball.
- **W2 adopted:** TFW005 (I2C0_SCL) ends its diagonal where it meets D6, at (277.64, 236.01) on its axis, and a vertical
  stub joins D6's centre.
- **W3 adopted** after re-measuring (cuts at 135 deg near the ring: x-y 164.12 / 163.91; horizontal cuts at y 105.5 /
  106.5 / 107.5: x 268.87 / 269.64 / 270.22): TFW015 starts on the measured 45-deg axis x-y 163.55 at the axis point
  nearest VU005's centre (1.17 off, inside the ring), bend at (270.35, 106.8).
- **W4 adopted:** TFW015's vertical ends where it meets D10, (270.35, 114.01), and a 45-deg stub joins D10's centre.
- W1 / W2 / W4 came from the literal "Ends" rule on round lands met far off-centre: DRAFTING.md "Ends" now says to end
  such a run where it meets the land and add a centre stub.
- D1 (VL019's ring slightly small / flat toward the XTAL traces), D2 (U2.D10's bump toward J3_8) and X1's rounded land
  corners (XTAL2 vs X1.2 drawn 3.94, photo 6.67): step 8; no track change.
