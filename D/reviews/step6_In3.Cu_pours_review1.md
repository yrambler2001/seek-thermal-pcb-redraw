# Board D step 6c: In3.Cu pours, independent review 1 (`rd3`)

Judged from the In3 photo and the shared build (`work\D`) only: `view.py --overlay auto|none --fill`, `items.py`, `trackcheck.py`,
`zonecheck.py`, `measure.py` at points I chose, and `D\netlist\team1\In3.Cu.yaml`. No zone / join / rule / track decision file or
drafter report opened. Crops: `work\D\views\rd3\`. In3 copper reads 0.7 wider than design (DRAFTING, board D), so a copper edge
reads ~0.35 further out: "design" below = raw edge moved 0.35 into the copper (gap widths: raw + 0.7). A difference within ~0.5
is noise.

Result in short: connectivity right everywhere (trackcheck 18 / 18 groups joined, 0 open, 0 extra join; 2 loose = the two
no-net islands, as on the photo); every edge segment, corner, the tongue, notches, steps and shoulders within ~0.5 of the
photo; every GND via joined solid as on the photo; the eight trimmed GND pads right. Findings: three waists between two
anti-pads drawn with fill lobes the photo does not have (W1), a few pour finger tips that reach 2-2.5 closer to a trace than the
photo (W2), two thin redundant necks the rules drop (W3), the tongue tip's left corner rounded by the board-edge clearance (D1),
and four trace-into-pad junctions that are step 5 track matters (D2).

## Findings

### W1: fill lobes in three dark waists between two un-padded vias' anti-pads (EXTRA, visible at 1x, no connectivity change)

Two un-padded vias ~25-28 apart: their anti-pads (d 25.45) leave a gap under `min_width`, so KiCad drops the middle and keeps
a lobe on each side. On the photo the whole waist is dark: the copper stops 4-5 mil further back.

| place | vias | photo (raw, `cut --dark`) | photo copper ends (design) | drawn lobe tips | zonecheck |
|---|---|---|---|---|---|
| (325, 275.6) | VU051 / VU060 | horizontal dark 10.45 at y 276 (x 320.1-330.5), 11.87 at y 274, 12.53 at y 278 | x 319.7 (left), 330.85 (right) | x ~324.7 / ~325.6 (gap ~1) | EXTRA 20.9 + 16.7 mil^2, thick 3.8 / 3.3 |
| (217.4, 232.5) | VU041 / VU042 | vertical dark 10.53 at x 217.4 (y 226.9-237.5), 11.22 at x 215, 11.76 at x 219.5 | y 226.6 (top), 237.8 (bottom) | y ~230.8 / ~233.8 | EXTRA 13.2 + 12.1, thick 3.3 / 3.2 |
| (356.7, 522) | VL034 / VL036 | dark 14.13 across the line of centres (cut at 108.7 deg through the midpoint) | 7.4 from the midpoint each side | ~6.0 from the midpoint | EXTRA 9.2 + 8.1 (+ 7.2 at (335.9, 528)) |

Crops: `gal1.png` (325 / 217), `n325z.png`, `w217z.png`, `gal3.png` (357, 522). Fix: a zone hole (pocket) in ZI301 over each
waist, edges at the measured copper ends, e.g. (325): x 319.7-330.85, y ~270-281 (the rest lies inside the anti-pads); (217):
y 226.6-237.8, x ~212-223; (357, 522) optional (overshoot ~1.4).

### W2: pour finger tips reach closer to a trace than the photo (EXTRA, small, no connectivity change)

The photo's tips stop short of the 7.3 track clearance (and, at the anti-pad cusps, where the finger is still 5-8 wide):

| tip | bounded by | photo tip (raw `cut` -> design) | drawn tip | overshoot | zonecheck |
|---|---|---|---|---|---|
| (163.2, 184.2), finger pointing W between VU022 / VU032 anti-pads | J3_23 trace x 152.3 | x 163.0 -> 163.35 (gap to the trace 9.25 design) | x 161.35 (152.3 + 1.75 + 7.3) | 2.0 | EXTRA 23.8 |
| (235.0, 244.8), pointing E under VU042 | I2C0_SCL trace x 246.45 / its corner | x 233.87 -> 233.5 | ~236 | ~2.5 | EXTRA 8.2 |
| (595.0, 143.7), pointing W between VU017's anti-pad and the TMS trace y 153.95 | anti-pad / trace cusp | x 595.65 -> 596.0 | ~594.3 | ~1.7 | EXTRA 8.9 |

Crops `gal1.png`, `gal4.png`. Fix: trace these tips as free edges (a short notch / hole at each tip at the photo's tip
position). Smaller ones (~1-1.5, accepted unless done together): (236.1, 215.9) photo 236.35 vs drawn 237.4 (EXTRA 19.8, mostly
the tip's corners); ZI303's top tip (350.3, 344.2) photo 349.5 vs ~351; the pour tip (367.6, 348.9) photo 368.1 vs ~366.5.

### W3: two thin GND necks the rules drop (MISSING, redundant: no connectivity change)

- (482.7, 370.8), between VL006's anti-pad (CLK0, un-padded, above) and VL014's pad clearance (P1_1_BOOT0, below): photo neck
  raw 3.86 / 3.74 / 3.94 (vertical cuts at x 480.5 / 482.7 / 484.5) -> design 3.0-3.2, centre y 370.85. Drawn: the fill stops in two
  cusps (gap ~2.0 under min_width). MISSING 12.9 mil^2. The copper round VL006 is joined over its top anyway (`vl006.png`).
- (601.4, 486.8), between the J3_1 trace (x+y 1072.35) and VL031's anti-pad: photo neck raw 4.22-4.35 (45-deg cuts) -> design
  3.5-3.65, centre x+y 1087.3. Drawn: two cusps. MISSING 7.4. The region below VL022 is joined round VL031's E side (`vl031.png`).

Same configuration as the VU043 neck, which is drawn as a thin GND track (TGI3003). Fix, if the original's thin strips are to be
complete: thin GND tracks w 3.5, e.g. (478, 370.85) -> (487.5, 370.85) and (598.5, 488.8) -> (604.3, 483.0) (along x+y 1087.3),
each overlapping the fill lobes at both ends. Optional (no join depends on them).

### D1: the tongue tip's left corner (166.3, 945.7) is rounded by the board-edge clearance (MISSING 22.8, thick 3.8)

Photo (`tipL.png`, `tipLz.png`): the copper is square to the corner: left edge raw 163.7 (y 930-943, a small bite at 943-946),
bottom raw 947.6, corner radius ~2. The zone outline has that square corner (164.13, 947.09), but it sits only 4.0 from the
outline's tip arc (centre (178.2, 935.9), r 22, the step 2 estimate), so KiCad cuts the fill round (fill arc ~r 14.3 about the
arc centre: the fill leaves the left edge at y ~938 and meets the bottom at x ~169.5). The board edge itself is hidden there:
the photo's black cut-out meets the diagonal at (162.31, 951.39), exactly on the drawn arc (a convex hull, not the real edge).
Not a zone-outline error: either the tip-left corner radius is smaller than 22 (the copper says <= ~12 to keep ~7.7), or a local
edge-clearance exception. For the orchestrator (outline / rules level). The right tip corner is traced to the photo's own corner
(its fill is not cut); its drawn jog (474.04, 936) -> (472.96, 937.58) lies ~1 inside the photo edge (raw ~474.0-474.3, a purple
stain at y 938-945): minor.

### D2: trace-into-pad junctions (step 5 tracks, not pours; listed because zonecheck shows them)

The drawn last leg enters the pad 1.5-3 off the photo's trace + flare (KiCad's teardrops will cover part of the MISSING side,
not the EXTRA side):

- VL048 (J3_10, from WSW): the trace runs on x+y 935.1 (= drawn 935.05) to x-y ~-301, then turns SE: at x-y -291 the copper
  spans x+y 936.7-944.9 while the drawn leg (to (326.05, 609)) spans 932.6-937.5. MISSING (324.5, 616.4) 27.5 / EXTRA (322.6,
  612.3) 17.6 (`vl048.png`).
- VL022 (TMS_SWDIO, from NE): the photo trace keeps x ~626 to y ~438, then enters the pad's NE at ~(622, 441); the drawn diagonal
  from (625.85, 436.25) lies ~1.5-2 NW of it. MISSING (624.7, 441.7) 16.5 / EXTRA (621.9, 439.2) 10.8 (`vl022j.png`).
- VL062 (J3_1, from NE): the photo band meets the pad at its NE / E (~(414, 664)); the drawn leg runs to the centre along the
  pad's NW. MISSING (414.8, 662.1) 15.2 / EXTRA (411.1, 660.2) 10.4 (`vl062j.png`).
- VL019 (J3_21, from NE): the photo trace (x+y 640.0 to x-y -200) bends W before the pad (x+y 639.2 at x-y -206, 637.65 at -210)
  and enters at ~(212, 424); drawn diagonal to (208.6, 431.4). MISSING (212.4, 423.9) 11.8 / EXTRA (214.3, 427.3) 12.5 (`gal7.png`).

## zonecheck (`work\D\views\rd3\zc_In3.Cu.png`, list `zc_all.txt`): every blob judged

102 MISSING (1588 mil^2), 87 EXTRA (705 mil^2) at the default settings.

- ~89 MISSING of 13-22 mil^2, thick 1.5-3: each centred ~6 from an un-padded via at (+5.6, -2.3): the plated barrel (d ~8.7,
  ~3 right of the artwork) outside the 10-mil exclusion disc. Photo effect.
- ~22 EXTRA of 4-7 mil^2 at (+5.5, -2.3) from vias with a pad (GND vias VU003, VU010, VU027, VU045, VU057, VU065, VL007, VL015,
  VL043, VL052, VL057, VL059; trace pads VU012, VU018, VU043, VU069, VL020, VL022, VL048, VL049, VL062, VL074): the dark drill
  ~3 right of the artwork, beside the drawn hole. Photo effect.
- W1 (6 blobs), W2 (3 + 3 small), W3 (2), D1 (1), D2 (8): above.
- Stains on copper (brown / purple, copper texture continues; the laminate edge is straight): top edge x 500-542 (EXTRA (506.6,
  10.9) 19.3, (522.1, 11.1) 15.7, (516, 11.2), (534.5, 11.5); raw edge 10.7-12.1 there vs 9.1-10.0 elsewhere), tongue tip x 425-455
  (EXTRA (437.7, 946.6) 40.9, (453.3, 946.0), (362.1, 946.3); raw 945.3 / 945.7 at x 434 / 444, laminate from ~947 all along),
  top-right corner (577.3, 18.8) 24.4, (479.6, 150.2) 10.2. Photo effects; drawing right.
- Scratches across copper: (442.2, 31.1) 11.8, (410.0, 42.6) 8.6, (604.9, 646.9) 5.9, (344.5, 459.9) 7.8 (a scratch breaks the J3_10
  trace's reading there; the trace's centre x+y 802.2-802.7 elsewhere = drawn 803.0). Photo effects.
- Defects / marks with no design reason: (408.2, 365.0) 13.8, a dark bump ~2 into the x 389-410 strip's right edge; (349.9, 308.9)
  14.3, a curved dark mark in the copper. Accepted (not drawn).
- Small edge bites not traced (~1-1.5 deep): left (10.7, 631.2) 11.9 (raw 10.86 at y 629 vs ~9.6 around), left y 668-672 (raw
  10.7-10.9 vs drawn ~12.4: drawn ~1.2 inside, MISSING (12, 670) 6.8), right (627.9, 624.8) 6.8 (raw 627.5-628.15 at y 616-637).
  Below 1x: accepted.
- VU007's anti-pad top (357.2, 84.9) 14.3: the photo anti-pad ~1 larger at its top (circle fit raw d 25.15 -> 25.85). Noise.
- Cusps where an anti-pad meets a trace clearance (KiCad's sharp points vs the original's rounded ones), 4-6 mil^2 each:
  (299.6, 285.8), (363.4, 369.5), (313.1, 355.3), (325.8, 676.6), (316.6, 662.5), (239.4, 607.4), (446.6, 299.6), (465.0, 534.0),
  (210.8, 415.6), (199.7, 155.6), (575.3, 257.8), (438.9, 531.6), (370.6, 173.3), (224.8, 401.4), (334.6, 206.7). Accepted.
- Others: (202.0, 677.5) 7.0, the round end of TGI3004 at y 677 overhangs the strip's right edge by ~1 (could start at y ~680;
  trivial); (115.9, 504.0) 8.0, VL028's anti-pad bottom ~0.7 smaller on the photo (noise); (386.4, 350.6) 9.8, a local wide spot
  of the J3_10 trace (raw 5.19 vs 4.3); (305.1, 614.2) 6.4 / (316.7, 614.9) 4.6, the J3_20 trace's bend (track corner); (421.0,
  290.3) 5.3, VU062's barrel.

## Checked and found right

| item | how | result |
|---|---|---|
| Connectivity | `trackcheck.py D In3.Cu` | 18 groups joined, 0 open, 0 extra join; loose: ZI302#1, ZI303#1 (the no-net islands, isolated on the photo too) |
| All 39 GND vias (g16 34, g17 VU065 / VU073 / VL007, g18 VL012 / VL041) | `level --r 0.8` at 8 points r 11.5 round each; crops of VL042, VL057, VU038, VU061 and the 8 trimmed | copper on >= 4 sides of each, dark only on trimmed / channel sides: all solid joins, as drawn |
| g17 closed at its top (VU029 / VU037 / TMS channel) and g18 closed (finger tip under VU063, x 418 / 437 traces) | crops `g17cl.png`, `g18f.png` | separate from g16 as on the photo (no extra join) |
| Trimmed GND pads (design edge from the photo vs drawn) | `edgeline` / `cut` | VL005 W 443.25-443.85 vs 443.4; VL007 E 608.14 vs 608.05; VL012 W 379.63 vs 379.55; VL052 NW pad edge / trace edge within 0.25 (photo gap 4.3 design); VL059 E 157.45 vs 157.2; VU065 E 608.2 vs 608.35; VU067 E 269.93 vs 269.8; VU073 E 607.92 vs 607.95 |
| Other-net pad zones (VL013, VL016, VL020 / VL023, VL022, VL048, VU029) | crops | pads / gaps as on the photo (junctions: D2) |
| Un-padded anti-pads | `circle` at VU007, VU041, VU042, VU051, VU060, VL034, VL036 | raw d 24.8-25.15 -> 25.5-25.85 vs 25.45 |
| Island ZI302 (J3_20 / J3_16 strip) | 45-deg cuts at 5 spots, crops | copper 27.3 / 19.2 / 12.1 / 15.2 / 15.6 wide (raw), dark ~6.2 raw to both traces, ends isolated (VL025's anti-pad, VL048's pad): present and isolated |
| Island ZI303 (x 323-373, y 338-463) | cuts at y 380 / 420, crops | copper 33.07 raw (design 32.4 vs drawn 32.2), dark 6.77 / 6.29 raw to BUCK_MODE / J3_10; closed at the top by the merged VU071 / VL004 anti-pads + the BUCK_MODE channel, at the bottom by the J3_10 channel (6.8 raw): present and isolated |
| Free edge below VL022 | `edgeline` 18 pts (611-627) | drawn within 0.1-0.4 of the design edge; tip at (627.5, 461.5) as the photo |
| Neck under VU043 (TGI3003) | 5 vertical cuts | raw 3.75-4.56 -> thin; centre y 248.2-248.8 = 248.5 drawn; joins both sides |
| Strip x ~200.8 (TGI3004) | 5 + 2 cuts | raw 4.23-4.85 -> thin; centre x 200.5-200.9 vs 200.8; SW bend flare 5.2-6.1 |
| g17 sliver (TGI3001) | 45-deg cuts at 3 spots | raw 4.23-4.45 -> thin; centre x+y 1057.5-1057.9 vs 1057.65; top joins g17, bottom pocket (395-425, 634-657) filled as the photo |
| g18 finger (TGI3002) | 45-deg cuts at 4 spots | raw 3.95-4.16 -> thin; centre x+y 747.3-748.1 vs 747.6; tip blob and lower end as the photo |
| Neck at (343.5, 232) | 5 horizontal cuts | raw min 4.46 -> 3.76; drawn fill 3.5 (VU043 pad 7.45 / VU044 anti-pad) |
| Top edge | `edgeline` 18 pts x 130-555 | raw 9.13-9.96 (fit 9.64) -> 9.99 vs 9.98 (x 500-542: stains) |
| Top-right corner | `edges` on 7 rays from (562.23, 75.36) | raw r 65.53-65.88 (mean 65.71) -> 65.36 vs drawn 65.38 |
| Right edge | `edgeline` y 80-140 (7 pts), y 470-700 (12 pts) | raw 627.94 -> 627.59 vs 627.61; raw 628.90 -> 628.55 vs 628.44 |
| Bottom corners, body bottom L / R | `edges` at 7 + 4 drawn points; `edgeline` 9 + 15 pts | within 0.0-0.8 raw (~0-0.5 design) |
| Notch concave corners L / R | `edges` radial at 4 + 4 points | within 0.0-0.6 raw |
| Notch sides, steps, convex corners | `edgeline` 8 / 9 / 9 / 9 pts, crops | notch L 107.53 vs 107.5, R 530.5 vs 530.53; step L 820.64 vs 820.61, R 820.87 vs 820.95; corners sharp as the photo |
| Shoulders L / R | `edges` radial 2 + 3 points | within 0.0-0.35 raw |
| Tongue sides and dents | `edgeline` 25 + 24 pts | L 164.2 vs 164.33, dent 166.9-168.2 vs 168.2, lower 163.75-164.9 vs 164.13; R 472.6-474.1 vs 473.48, dent 470.1-471.0 vs 470.36, lower 473.6-474.2 vs 474.04 |
| Tongue tip bottom | `edgeline` 29 pts | raw fit 947.46 (-0.17 deg) -> 947.1 vs 947.09 |
| Left edge and its bites | `edgeline` 57 pts + finer at y 188-236, 286-392, 640-700 | straight parts raw mean ~9.4 -> 9.75 vs 9.83; bites y 192-232, 298-373, 489-535 traced within ~0.5; the y 655-700 bend within ~0.5 except y 668-672 (~1.2, minor) |
| Chamfer and its corners | `edgeline` 15 pts | x+y raw ~122.3 -> 122.8 vs 122.86; both corners as the photo |

## Orchestrator's decisions (2026-11-24)

- **W1 adopted for the two large tips** (re-measured at (325, 275.6): `cut In3.Cu 325 275.6 --angle 0` copper only at x
  315-320 and 330-335, the ~10 mil between bare; `--angle 90` no copper): zone holes over the bare gaps between VU051 / VU060
  and VU041 / VU042 at the photo's copper ends (KiCad's fill tips reach 4-5.25 into them, 12-21 mil^2). The VL034 / VL036 tip
  (~1.4) not changed.
- **W2 not changed** (tips 1.7-2.5 past the photo's: zoom-level, the no-over-polishing rule, as the sharp fill points on In2
  and board A).
- **W3 not drawn**: the two redundant necks read 3.0-3.2 / 3.5-3.65 raw = 2.3-2.5 / 2.8-2.95 design, below the board's 3.5
  minimum track width and joining nothing new (as In2's D1); noted.
- **D1 (the tongue tip's corner)**: an outline question (step 2's tip corners are an estimate, r 22 +-5, hidden by the
  photos' cut-out on every layer, In4 included): put to the user. **D2** (step-5 trace-to-via joints at VL048 / VL022 /
  VL062 / VL019 1.5-3 off): noted for step 8 (tracks).
- The W1 fix goes back to the drafter `dz3`.
- Applied by dz3 (2026-11-24): two holes in ZI301 at the photo's copper ends (VU051 / VU060: bare x 320.11-330.50 raw at
  y 276, copper ends 319.76 / 330.85 design; VU041 / VU042: bare y 226.92-237.46 raw at x 217.4, ends 226.57 / 237.81;
  cross-cuts bare; 10 points per side). zonecheck EXTRA 757 -> 642 mil^2 (the four W1 lobes gone); trackcheck 18 joined, 0
  open / extra; DRC on In3: 15 step-5 pairs + 8 GND-via pad pairs at 4.40-4.90 (the original's spacing), 2 isolated islands,
  nothing on a zone.
