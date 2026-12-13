# S304_half step 8 fix -- fixer f8s304h (2026-12-03): review r8s304h D1, the supposed FLAG- inner run

Item: the review's doubtful finding D1 (FLAG-'s supposed inner run TK013 left TH1 to the south-east, where TH1's clear
ring reads dark on the X-ray, while the ring is bright due east). Build `--work f8s304h`, compared with `--work b8s304h`
(the reviewed build). Crops: `work/S304_half/views/f8s304h/`.

## Result

**FLAG- now runs on In1 (new entry TJ004), not In2 (TK013 deleted), and leaves TH1 due east.** The raw X-ray shows TH1's
clear ring bridged due east and, east of it, a channel in an inner plane (a dark gap on each side of a trace): the
signature of a track on the layer that has the plane. In this drawing only In1 has a plane (In2 has no pour by the S3b
method), so only In1 can reproduce it. TH1 takes the In1 pad type, as TH2.

## How I read the X-ray

`XRay.jpg` is contrast-equalised per tile (CLAHE), so a dark spot there is not proof of "no copper". I read the
**raw 16-bit frame** of the same X-ray (b6b336b3, `_origin.raw`) through `registration.yaml`'s homography, with the
X-ray reader xs304h's sampling scripts (copied to my scratchpad): point levels, profiles and tables of column means at
points I chose, and crops (raw, raw minus a Gaussian blur of 5 mil = "high-pass", with the drawn copper outlined).
Raw counts: higher = more copper. A thin inner track in an empty area reads about +1400 to +1600 counts (for example
In1 FLAG+ east of TH2, x 180: 57460 -> 59188 at y 231 -> 57760). Noise is about 60-150 counts.

## Evidence and decision

1. **TH1's exit is due east.** Raw at r 33.5 (inside the copper-free ring), every 5 deg: peak 61498 at 5 deg (61293
   at 0 deg, 61284 at 10 deg). The ring's SE side, where TK013 left (30-55 deg), reads 59850-60000. The W side reads
   60200, the N / S sides 58300-59400. Along the 5 deg ray, r 30-38 reads 640-1210 counts above the -10 deg ray, and
   the excess is gone by r 42. Crops `th1_east_raw.png`, `th1_east_raw2.png`, `raw_th1_ring.png`.
   - TH2's E side has no such excess over its W side (60680 against 60450: the beam's smear along x only). The
     reviewer's processed-X-ray reading "bright due east at TH2" is that smear. The FLAG+ line east of TH2 (x 180-240,
     y ~231) is real in raw.
2. **There is a channel in an inner plane east of TH1, x 115-165, centre y ~551.5 (TH1's centre line).**
   - Raw columns 6-8 wide at x 126, 133, 140, 147, 154 and 162 dip by about 150-250 at y 546-548 and at y 555-557.
     The centre returns to the plane level. Example x 133: 61022 / 61201 / 61052 at y 548 / 552 / 556, against
     61250-61300 at y 538 and 560.
   - The F and B pours are solid there (photos), so the dips are inner. Gap-trace-gap is a trace inside a plane. An
     In2 track over a whole In1 plane would read as a raised line with no dips.
   - The dip spacing 9.5 matches w 3 + 2 x the In1 track rule 6.0 within the blur. Crops `s1_hp.png`, `hp_s3_p2.png`.
3. **x 166-228: hidden.** C10.2's B relief, V063 and the B trace at x 205-215 cover this stretch.
4. **x ~228 to ~398: a 10-wide darker band at y 558-568 (centre 563).** High-pass columns every 8 read -120 to -640
   there, with brighter rows above and below. This is the trial lt304's "visible bottom band". I read it as the same
   channel, shifted 11.5 south. Crops `hp_route_p2.png`, `raw_route_west.png`.
5. **Beyond x 400: no line I can follow** (U4, V064, the P3 B bus). The quiet area x 494-590, y 520-580 shows no
   channel (high-pass within +-100), so the route keeps out of it. `hp_s4_p2.png`, `raw_route_east.png`.

**New route** (In1, w 3, 0 / 45 / 90 degrees; 685.8 long, TK013 was ~672):

TH1.1 -> east along y 551.49 -> SE 45 at x 190 (in the hidden stretch) -> east along y 563 (the band) -> NE 45 on
x+y 1013, between V062 and V064 -> east along y 450 -> up x 618.36 into V039.

Tightest distances, centre to centreline:

| item | distance | gap |
|---|---|---|
| V051 (GND, In1 pad) | 17.12 | pad gap 7.77 |
| V062 (GND, In1 pad) | 18.62 | pad gap 9.27 |
| V066 / V065 | 23.9 / 24.1 | hole gaps 19.4 / 19.5 |
| V064 | 28.9 | |
| V063 | 29.2 | |
| V067 (GND) | 34.5 | pad gap 25.2 |
| FLAG+ (TJ001) | 56.7 | |

Hole clearance >= 7.5 and clearance >= 3.94 everywhere, with margin.

Where the reviewer's dark spots on `XRay.jpg` now sit:
- (166, 575) and (275, 575): 23.5 and 12 below the runs.
- (436.5, 531.5) and (486, 482): 31.8 off the diagonal. In raw both read lower than "both faces bare" (58400 and
  57990), so nothing inner is there.
- (560, 385): 58 away.

The In1 plane gets a channel along the run by its own rules (`plane_track_In1` 6.0). TH1's anti-pad (r 37.4,
`plane_TH_hole_In1`) is unchanged.

## Files and entries changed (5 files, 7 entries; each with a `STEP 8 f8s304h` note)

| file | entries |
|---|---|
| `decisions/tracks/In2.Cu/main.yaml` | TK013 deleted |
| `decisions/tracks/In1.Cu/main.yaml` | TJ004 added (FLAG-; the evidence above is in its note) |
| `decisions/parts/holes.yaml` | TH1 `fp` MH_PTH_42.6_60.9 -> MH_PTH_42.6_60.9_IN1, note appended |
| `decisions/footprints/MH_PTH_42.6_60.9.yaml` | description and pad: In2.Cu removed again; no part uses the type now |
| `decisions/footprints/MH_PTH_42.6_60.9_IN1.yaml` | description: now TH1 and TH2 |

## Self-check (b8s304h -> f8s304h)

- **draw.py --drc**: no PROBLEM line; readback check 0 differences; **DRC 0 violations, 0 unconnected** (b8s304h
  0 / 0). No DRC item added or removed.
- **innercheck**: identical output on both builds. 19 joined (15 = V039 + TH1.1), 0 open, 0 EXTRA JOIN, 0 loose.
- **trackcheck In1 / In2**: no readings on inner layers (0 entries). Only the counts move: In1 12 -> 18 segments,
  In2 73 -> 67.
- **Zone fills** (the reviewer's zdiff):
  - In1 GND -9651.9 mil^2: the channel along TJ004, one region in x 114.7-626.5, y 368.9-570.5.
  - Teardrops at TH1 and V039 moved from In2 to In1 (In1 +199 / +92, In2 -190 / -92).
  - F.Cu teardrops +0.07 (rounding). Every other layer and net is identical.
- **Crops before / after**: `ov_xray_b8s304h.png` / `ov_xray_f8s304h.png` (overview on XRay, In1 / In2 drawn);
  `th1_xray_b8s304h.png` / `th1_xray_f8s304h.png` (TH1's exit). The raw evidence crops are listed above.

## Doubtful / for the orchestrator

1. **The jog (x 190 -> 201.51, y 551.49 -> 563)** sits in the hidden stretch x 166-228. Its place is not seen; it
   could be anywhere in that stretch.
2. **The band at y ~563 (x 228-398)** is read as FLAG-'s channel. In2's U3_VCC (TK007) is drawn at y 564 under it, so
   the two lanes are now stacked on adjacent inner layers. That is legal, but if In2 really had a pour (the X-ray's
   second inner pour, not drawn) the band could be U3_VCC's channel instead. The X-ray cannot tell In1 from In2 by
   depth.
3. **x 400 -> V039 is supposed.** The diagonal, the y 450 run and the x 618.36 run cross copper-dense areas (U4, the
   P3 B bus), where the X-ray can neither confirm nor exclude a channel. They avoid the one quiet area that shows no
   channel.
4. **Stale text outside my entries:**
   - TK007 / TK012 notes in `tracks/In2.Cu/main.yaml` still give distances to "FLAG- (TK013)".
   - The In1 file's header says "these three tracks" (now four).
   - `README.md` "Routing" says "inner In1 3 / In2 17" (now In1 4 / In2 16).
   - The S3b note in SENSORS.md ("the X-ray shows no inner trace") is now contradicted on this board: FLAG+ east of
     TH2 and FLAG- east of TH1 both show.
5. No exclusions added.
