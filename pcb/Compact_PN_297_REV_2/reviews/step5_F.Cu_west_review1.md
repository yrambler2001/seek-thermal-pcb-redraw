# Board B, step 5: F.Cu tracks, west box -- review 1 (reviewer `rw`)

2026-12-01. Box x 0-470, y 0-473 mil (U3's fan-out and the left pour's plain traces). Frozen build `--work rv5f`;
photos and drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`). F.Cu offset -0.2:
**design width = raw - 0.2**, **design gap = raw + 0.2**. "off" = measured photo centre minus drawn centre,
across the run (positive = +y for horizontal runs, -x for vertical runs going down, down-left for down-right diagonals,
down-right for up-right diagonals).

## Result

| class | count |
|---|---|
| wrong | **0** |
| doubtful | **1** (D1, no change suggested) |
| ok | all 20 tracks (49 segments) in the box |

`trackcheck.py B F.Cu --work rv5f --box 0 0 470 473`: 12 groups joined, 1 open (g01 = the left pour, zones step), 1
not drawn yet (g02, 7 members = the TH1 pour / comb, zones step), **0 EXTRA JOIN, 0 loose**.

## Doubtful

**D1 -- CAM_MCLK, TFW016/3 (diagonal (367.16, 398.51) - (388.55, 419.9)) reads narrower than its class.**
- Photo: `measure.py B width F.Cu` at 12 points 2 mil apart along the run, `--angle 135 --len 10`: raw 3.60-4.00,
  median 3.74 (design ~3.54); the same with a fixed threshold 145: 3.76 / 3.79. Neighbouring segments of the same
  trace: TFW016/2 (vertical x 367.16) raw 4.16-4.62 (median 4.25), TFW016/4 (y 419.9) 3.79-4.41 (median 4.10),
  TFW016/5 4.15-4.51; other diagonals in the area (DATA0 / DATA1 / FRAME) 4.3-4.9, so it is not a diagonal effect.
  The run's lower-left edge, facing the left pour's bottom lobe (gap 6.9 raw = 7.1 design, `cut ... --angle 135 --len 12`
  at (374.23, 405.58)), shows a strong blue fringe on the photo (`work/B/views/rw/mclk3_none.png`), which may eat
  into the grey reading.
- Drawing: `w 4.33` (thin), centreline right (6 cuts, off -0.33..+0.02, mean -0.08).
- It is ~65 mil from U3, so the neck-down rule does not apply; it is local (~30 mil between two bends) and the trace
  is thin before and after. **Suggested change: none** (thin kept as a local narrow spot, DRAFTING "Width classes":
  a local thin spot does not change the class). Listed only because it reads narrower than even the neck-down
  (raw 4.02); the orchestrator may decide otherwise.

## 1. Completeness

Scanned in tiles: the whole box at zoom 3; 100-mil tiles at zoom 6-7 over x 270-470 (centres (320, 230), (320, 290),
(320, 350), (380, 290), (380, 350), (420, 230), (420, 400), (350, 410), (440, 150), (430, 60), (440, 290),
(400, 455)); 150-mil tiles at zoom 5 over the pour (centres (75, 75), (225, 75), (375, 75), (75, 225), (225, 225),
(375, 175), (75, 390), (225, 390)); U3's land column without overlay at zoom 10-11 (y 215-385); close-ups at zoom
16-30 of the bars, the U3.3 / PCLK / VCC14 flares, the DATA1 jog, the VW033 - R1.1 link and the strip above R1.1.

- **Missing plain traces: none.** Every plain trace on the photo in the box is drawn.
- **Extra tracks: none.** Every drawn track has copper under it (all cuts found a plateau on the drawn centre).
- Nothing drawn and nothing on the photo (right): U3.4 / U3.5 / U3.6 / U3.18 (no net) are bare lands; VW005 (+2V8),
  VW015 (CAM_VBIAS), VW018 (+2V8) and VW023 (GND) have only their ring on F.Cu, each in a dark clearance.

**Undrawn pours / areas / slivers (for the zones step):**
1. **Left pour (GND, reading g01)**, U3's die area, x ~15-375, y ~25-445. Joins: VW003 (L via, relief with spokes),
   VW007 and VW009 (solid), VW014, VW017, VW021 (reliefs with spokes), VW028-VW031 (solid), VW032 (L via in the
   bottom lobe, 4 spokes), VW011 (relief, spokes N and E; U3.1's trace enters from SW), U3.13 / U3.15 through the
   drawn bars (pour edge at the bars x 286.2-286.7, `edges` at y 324 / 338 / 352). Clearances around H1, H4, H5,
   FID1, the left-end holes, VW005, VW015, VW013 / VW016 (fan-out vias, NE part x ~300-375, y ~190-265), VW025;
   the dark band x ~288-297 along U3's lands; the L-shaped die-corner pockets near (130, 210), (277, 210),
   (130, 380), (277, 385). Bottom lobe x ~300-375, y ~380-440 (VW032).
2. **TH1 pour / comb (GND, reading g02)**, in the box x ~405-470, y ~25-300 (continues east): VW001 (L via, relief
   with spokes), VW002, VW004, VW012 (reliefs with spokes); its west edge along the dark channel x ~375-405; CAM_CTRL
   (TFW007) runs in its own channel at x ~443-451 and ends at VW006 (472.4, 133) in the comb's clearance; VW018 in a
   round clearance at its SW corner.
3. **N4 sliver from R1.1 (GND)**: a neck from R1.1's top (x ~452-459, y 416-422; 6.4 raw at y 419) to a strip at
   y ~412-416 running east out of the box (raw 3.25 at x 460, 2.35-2.45 at x 465-470, 2.3 at x 490 / 510;
   `cut ... --angle 90 --len 6`), with a dead-end finger down at x ~476.5 (outside the box). Not a track.

## 2. Path (centrelines, corners, angles)

Method: a small batch of `measure.py`-style cuts (profile across each drawn segment, +-10 mil, the light plateau on
the drawn centre) every ~5 mil along every segment and 1.5 mil along the short U3 traces, plus single `cut` /
`width` checks. Cuts inside U3's lands and in the flares at vias (raw > 5.3) are left out of the numbers below.
All 49 segments are exactly 0 / 45 / 90 degrees (checked from `items.py`), which is what the photo shows.

| track | net | class | cuts | off (mil) | raw width (median) | note |
|---|---|---|---|---|---|---|
| TFW001 U3.1 - VW011 | GND | 3.94 | 14 | -0.10..+0.18 | 3.31-3.94 (3.6) | 45 deg into VW011, flare from s ~9 |
| TFW002 U3.13 bar | GND | 3.94 | 4 | -0.12..+0.08 (y 328.79-328.99) | 3.31-3.73 | ends 2.2-2.7 inside the pour edge |
| TFW003 U3.15 bar | GND | 3.94 | 4 | -0.16..+0.08 (y 346.80-347.04) | 3.42-4.07 | ends 2.2-2.7 inside the pour edge |
| TFW004 U3.2 - VW013 | CAM_VCC2 | 3.94 | 17 | -0.20..+0.14 | 3.42-4.15 (3.6) | 0.18 stub to the via centre |
| TFW005 U3.3 - VW016 | U3_3 | 3.94 | 11 | -0.57..0 (diag. s 1-6.7 mean -0.37) | 3.37-4.29 | short curved run into a large flare; ok |
| TFW006/007 U3.7 - VW006 | CAM_CTRL | 3.94 / 4.33 | 17 + 36 | horiz. +0.03..+0.40 (mean +0.18, dense: +0.24); diag. -0.42..+0.15; vert. -0.13..+0.19; NE diag. +0.08..+0.15; to VW006 -0.17..-0.09 | horiz. 3.51-4.12 (3.90); after the bend 4.05-4.78 (4.2-4.4) | step at the first bend |
| TFW008/009 U3.8 - east | CAM_FRAME | 3.94 / 4.33 | 16 + 19 | horiz. +0.02..+0.32 (mean +0.15); diag. -0.10..+0.13; y 314.65 in the box -0.36..-0.21 (mean -0.27) | 3.84-4.36 (4.10); after 4.25-4.94 (4.48) | |
| TFW010/011 U3.9 - VW026 | CAM_DATA0 | 3.94 / 4.33 | 14 + 21 | -0.17..+0.19 | 4.06-4.32 (4.17); after 4.01-4.88 (4.5) | |
| TFW012/013 U3.10 - VW027 | CAM_DATA1 | 3.94 / 4.33 | 13 + 23 | -0.20..+0.21 | 3.73-4.48 (4.16); after 4.05-4.74 (4.5) | jog (411.7, 364.1)-(408.9, 366.9) centred on the photo's S-jog (x 411.7 at y <= 360, 408.87 at y >= 371, 410.3 at y ~365.6); 0.7 stub to VW027 |
| TFW014 U3.11 - VW020 | CAM_PCLK | 3.94 | 10 | -0.04..+0.18 (one +0.60 at the bend) | 3.89-4.39 (4.07) | diagonal is all flare; its upper edge within ~0.35 of the photo's |
| TFW015/016 U3.12 - east | CAM_MCLK | 3.94 / 4.33 | 6 + 42 | -0.33..+0.38 (means -0.08..+0.09 per segment) | 3.70-4.03 (3.91); after: see D1 | |
| TFW017 U3.14 - VW022 | CAM_VCC14 | 3.94 | 9 | -0.11..+0.13 | 3.13-4.42 | flare from x ~314; 0.38 stub to the via |
| TFW018 U3.16 - VW024 | CAM_VCC16 | 3.94 | 25 | horiz. +0.13..+0.46 (mean +0.27, dense cuts y 356.10-356.40); diag. +0.10..+0.51 (mean +0.25) | 3.46-4.15 (3.75) | below 0.5: ok |
| TFW019 U3.17 - VW025 | CAM_VBIAS | 3.94 | 20 | -0.16..+0.27 | 3.34-4.23 (3.7) | |
| TFW020 VW033 - R1.1 | GND | 4.33 | 10 (x 437-446) | narrowest neck at x 443: centre 432.20 vs drawn 432.10 | narrowest 6.82 (6.62 design) | whole-length flare link; 45 deg stubs to both centres inside the lands |

Corners: every corner is the intersection of two runs whose measured centrelines lie within ~0.3 of the drawing, so
the corners sit at the photo's bends within ~0.3-0.4 (the cuts right at inner corners read up to +-0.6, flare).
The 3.94 -> 4.33 steps are drawn 0.5 mil past the first bend (a 0.71-mil 3.94 piece): on the photo the width rises
within the first ~2-7 mil of each diagonal (e.g. MCLK 3.73 at s 2, 4.38 at s 7; DATA0 4.01 / 4.53; DATA1 4.09 / 4.49):
matches the drawing within noise.

## 3. Width

- Neck-down `3.94` on the U3 horizontals to the first bend (CTRL, FRAME, DATA0, DATA1, MCLK: raw medians 3.90-4.17)
  and all along on the short traces near U3 (U3.1, U3.2, U3.3, U3.11 PCLK, U3.14, U3.16, U3.17: raw 3.1-4.4, medians
  3.6-4.07) and the U3.13 / U3.15 bars (raw 3.31-4.07): right.
- Thin `4.33` after the first bend (raw medians 4.2-4.6): right; TFW016/3 reads narrower: D1.
- VW033 - R1.1 (TFW020): narrowest 6.82 raw (6.62 design) at x 443 (`cut ... --angle 90 --len 10`, x 437-446 step 1):
  <= 7.2, thin: right.
- No other trace clearly wider or narrower along its run.

## 4. Ends and joins

Every track ends where the photo shows it entering: U3.1 -> VW011, U3.2 -> VW013, U3.3 -> VW016, U3.7 -> VW006
(472.4, 133, just outside the box), U3.9 -> VW026, U3.10 -> VW027, U3.11 -> VW020, U3.14 -> VW022, U3.16 -> VW024,
U3.17 -> VW025, VW033 -> R1.1; U3.8 / U3.12 leave the box east (FRAME, MCLK); the U3.13 / U3.15 bars end 2.2-2.7
inside the left pour's edge (x 284 vs edge 286.2-286.7). Diagonals aim exactly at their via centres (x+y / x-y equal to
the centre's); stubs of 0.18-0.7 where a run's axis passes just off a centre. trackcheck: no EXTRA JOIN, no loose.

## 5. Clearance

The orchestrator's DRC lists no F.Cu track item in the box (U3's bond-land gaps are pads: not reviewed). Checked
anyway: gaps between neighbouring fan-out traces on the photo 4.76-4.98 raw = 4.96-5.18 design (`cut --dark` at
(330, 288), (350, 288), (330, 306.3), (345, 306.3), (325, 315.4)); drawn 9.03 - 3.94 = 5.09: agrees. For the zones
step: TFW016/3 to the left pour's bottom lobe 6.9 raw (7.1 design).

Crops: `work/B/views/rw/` (ov_all, t_*, p_*, q_*, bars_*, r1link_*, pclk_*, u33_*, jog_*, vw011, mclk3_none,
r1top, r1strip, se_h2, u3a_none, u3b_none).
