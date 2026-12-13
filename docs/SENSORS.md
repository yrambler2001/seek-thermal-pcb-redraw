# The five sensor boards -- redrawn from their photos, every element decided by the agent

> "The half boards" / "the halves" = S206_8FPS and S304_9FPS; "the full boards" / "the full pair" = S206_32FPS and
> S304_18FPS.

> 2026-12-12: `out/` became `output/` (the user's layout; schematic/output_layout.yaml, tools/paths.py).
> `<board folder>` = `output/camera/<model>/<revision>/` for the four camera boards (e.g.
> `output/camera/Mosaic PCB604/Mosaic PCB604 REV B/`) or `output/sensor/<board>/` (e.g. `output/sensor/S206 32FPS/`);
> inside it the KiCad project, `fab/<set>/<set> <finish>/`, `boardview/`, `schematic review/`, `pcb review/`, and
> the variant builds `jlcpcb/`, `pcbway/`; pairs in `output/pairs/<sensor> + <main>/`; the user's drawing copies in
> `output/user/<board> draw/` (the rest removed 2026-12-13). Folder names have spaces (quote them in commands), file names
> are unchanged. Folders that no longer exist (old trees, old comparison pages) keep their old out/ paths.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths and board names of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

Same principle, conventions, tools and agent rules as the main boards Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D and Nano_PCB5070_REV_8: the
`docs/METHOD.md` (principle, conventions, decision-file fields, tools, the process checklist) and `docs/DRAFTING.md`.
This file holds what the five boards share: their inputs, the user's facts and decisions, the method, the status and
the checkpoints. Each board's own folder (`pcb/S206_32FPS/` ... `pcb/S304_Nano_27FPS/`, the same layout as `pcb/Compact_PN_297_REV_2/`) gets its
own README from step 1 for its measurements and results. Started 2026-12-01 (the user: "i need to also make 5 PCBs
for these 5 sensor boards").

Which firmware runs with which sensor board, and the firmware-vs-PCB findings (e.g. S304_18FPS's grounded SPI pins):
`docs/FIRMWARE.md`.

## The boards

| Folder | Board mark | Main board (the user) | Split of (the user) | Notes (first look, 2026-12-01) |
|---|---|---|---|---|
| `S206_32FPS` | PCB2433 REV3 (read "PCB2435" until the G4 survey g4m206) | Mosaic_PCB604_REV_B | Compact_PN_297_REV_2 | green; sensor die + shutter on the sensor side; 30-pin board-to-board connector on the component side |
| `S206_8FPS` | PCB1830 REV2 | Mosaic_PCB604_REV_B | Compact_PN_297_REV_2 | green; SPI flash (8-pin, 6 x 5) on the component side; a grey blob over the shutter's coil area |
| `S304_18FPS` | PCB2436 REV3 | Mosaic_PCB604_REV_B | Compact_Pro_PN_714_REV_D | blue; three 8-pin filters (L1, L2, L3: the silk; "L4" was a phone-photo misreading) |
| `S304_9FPS` | PCB1887 REV3 | Mosaic_PCB604_REV_B | Compact_Pro_PN_714_REV_D | blue, "QVGA"; SPI flash (MX25...) on the component side |
| `S304_Nano_27FPS` | PCB5103 REV1 | **Nano_PCB5070_REV_8** | Compact_Pro_PN_714_REV_D | blue, "QVGA", "XY-M4", date 2432; R1, R2 (10 R array), C1-C7, U1, U2, L3 |

Each board is ~17-21 mm a side with ~15-25 parts: on the sensor side a bare die, glued and wire bonded, and a coil
shutter over it; on the component side the board-to-board connector (P3), 0402 parts, a 4-resistor array, 8-pin
filters, 6-pin ICs (and the SPI flash on the two "half" boards). The pairs and splits are the user's (2026-12-01,
G1 page): S304_Nano_27FPS pairs with Nano_PCB5070_REV_8 and the other four with Mosaic_PCB604_REV_B; 304 is
Compact_Pro_PN_714_REV_D; 206 is Compact_PN_297_REV_2.

## Inputs (read-only)

- **Microscope layers, aligned**: `..\aligned_sensors\<board>\{top,bottom,top_flipped,bottom_flipped}\` (made by the
  photo pipeline, 2026-12-01): every layer registered to the sensor side's no-shutter photo; the component side also
  flipped to the same view. Layers per board in `boards.json`: sensor side "Top No Shutter" / "Top" (shutter on);
  component side "Bottom" (parts on), "Bottom No Components", "... Sanded" (mask ground off: the outer copper);
  S304_18FPS also "No Epoxy" 1 / 2, S304_Nano_27FPS "No Plastic" and "Dirty". Alignment report: `report.json`,
  overlays `check\`.
- **Scale**: `..\aligned_sensors\scale_from_scan.json`, from the flatbed scan with a ruler (the sensor PDF's pages
  5-6): 320.11-321.66 px/mm per board (the boards differ by up to 0.5 %, the microscope's focus height);
  S206_8FPS is not on the scan (the mean, 320.85). Step 1 checks it against a known pitch.
- **The user's photos** (`Desktop\uploads\sensors\sensors\<board>\IMG_*.HEIC`, phone photos, not aligned): per board
  one **values photo** (component side, the part values written in red: 51R, 10r, 1n, 2u2, 22k, 100n, 100r) and one
  **numbers photo** (the component side sanded, green numbered dots): S206_32FPS 9518 / 9523, S206_8FPS 9517 / 9527,
  S304_18FPS 9516 / 9528, S304_9FPS 9519 / 9526, S304_Nano_27FPS 9510 / 9529. Windows' HEIF decoder reads them.
- **X-rays** (`<board>\X\*.png`, 16-bit 1300 x 1800, the scanner's processed image, with its raw detector frame `_origin.raw` each; stop S4b: the raw frame is the inner layers' photo `XRayRaw`): S206_32FPS 2, S206_8FPS 4,
  S304_18FPS 5, S304_9FPS 3, S304_Nano_27FPS 18. They see both sides and every inner layer at once; the copper under
  the die shows. Not registered.
- **The scan** (`scanner (use ruler to calibrate) sensors, last 2 pages ... .pdf`, 6 pages; pages 5-6: four of the
  boards beside a steel ruler, turned 90 deg between the pages).

## The user's facts and decisions

### Method choices (2026-12-01, answered page, removed 2026-12-13)

1. **a**: the sensor boards first, all five through step 9; then the schematic for all nine boards with one method.
2. **a**: all five together, the steps in five groups: **G1** = steps 1-3 (inputs, outline, holes, parts), **G2** =
   step 4 (netlist), **G3** = steps 5-6 (routing, pours), **G4** = steps 7-8 (silk, mask, DRC), **G5** = step 9 (fab
   files). One method page per group for all five boards; a checkpoint after each group (S1-S5 below). One agent per
   board per step (Opus), each draft checked by a reviewer against the photos.
3. **b**, multilayer, with the user's note: "either 4 or 6, we should also try to draw the inner wires
   "In.Supposed" based on connections, e.g. some amount of supposed copper layers (3-4-5-6 so that all connections
   would connect), inner layers would be not faithful but would be tried to connect, maybe xray would help but i
   think that would be hard so try and at least make connections as wires in inner layer, if possible try to match
   the xray".
4. **a**, with the user's note: "my numbers are connections on the inner layers between vias; there are multiple
   inner layers but we do not have them, xray might help, might not. we need to try to make connections on inner
   layers based on numbered connections."

### What follows from them

- **Outer layers faithful, inner layers supposed.** F.Cu (the sensor side) and B.Cu (the component side) are read
  from the photos as on the four main boards. The inner layers have no photos: they are drawn as **supposed** copper
  whose job is to join every group of vias the user numbered alike, following the X-ray where it shows a path. They
  are marked as not faithful (layer names like `In1.Supposed`; the README and the fab notes say so). The number of
  inner layers (2 or 4, i.e. 4 or 6 copper layers) is the fewest that join every numbered group cleanly; decided in
  G2 / G3 from the netlist, with crops to the user.
- **The numbers**: same number = one connection on the inner layers between vias (measured by the user). **The
  numbering is per photo** (the user: "my numbers might differ across images so "1 is gnd on all PCBs" might be not
  true, but might be true"): a net is identified per board from its copper and parts, never from the number alone.
- **Paths that no photo shows**: from the X-ray where it shows one, else the shortest clean inner path, listed as
  inferred. A reading that contradicts the user's numbers goes to the user with crops.

### Sensor + main board = a split Compact_PN_297_REV_2 or Compact_Pro_PN_714_REV_D (the user, 2026-12-01)

The user (with today's board names): a Mosaic_PCB604_REV_B PCB connected to a sensor PCB (Nano_PCB5070_REV_8 for the
sensor "27") should be similar to the complete Compact_PN_297_REV_2 or Compact_Pro_PN_714_REV_D schema (with very
small deviations): these sensors + Mosaic_PCB604_REV_B or + Nano_PCB5070_REV_8 are split variants of the
Compact_PN_297_REV_2 or Compact_Pro_PN_714_REV_D PCBs.

- Boards Compact_PN_297_REV_2 and Compact_Pro_PN_714_REV_D carry their sensor (U3, a wire-bonded die: Compact_PN_297_REV_2 18 fingers at 0.229 mm,
  Compact_Pro_PN_714_REV_D 23 lands at 0.24 mm) and the shutter (TH1 / TH2) on the main board. A sensor board + Mosaic_PCB604_REV_B (or + Nano_PCB5070_REV_8)
  splits the same circuit over two boards joined by the board-to-board connector.
- Use in **G2 (netlist)**: a sense check and a naming source. The sensor board's nets should match Compact_PN_297_REV_2's or
  Compact_Pro_PN_714_REV_D's U3 / shutter / filter nets (CAM_DATA0-7, PCLK, MCLK, FRAME, RW, ARESET_N, SHUTTER_A / B, the
  supplies) up to small deviations; Mosaic_PCB604_REV_B's or Nano_PCB5070_REV_8's connector pins carry the other end. Differences go to the user.
- Use in **the schematic** (after G5): sensor + Mosaic_PCB604_REV_B and sensor + Nano_PCB5070_REV_8 are drawn as split variants of Compact_PN_297_REV_2's or
  Compact_Pro_PN_714_REV_D's schematic.

### The board-to-board connector (the user, 2026-12-01, G1 page)

The user: "connectors are DF40C-24DS-0.4V(51) DF40C-24DP-0.4V(51)"; "connector schematic is supposedly this" (three
screenshots, copied to `datasheets/DF40-sensor-connector/`, `datasheets/INDEX.md`): a camera core's table and its two
symbols, **processor side P1 = DF40C-24DP-0.4V(51)** (header), **sensor side J1 = DF40C-24DS-0.4V(51)**
(receptacle). Transcribed:

| Signal | P1 (processor) | J1 (sensor) | Type / level (the table, processor side) | Description |
|---|---|---|---|---|
| PCLK | 1 | 23 | in, 2.8 | pixel clock |
| RW | 3 | 21 | in, 2.8 | bus direction |
| FRAME | 5 | 19 | in, 2.8 | frame sync |
| DATA0-7 | 9, 11, 13, 15, 17, 19, 21, 23 | 15, 13, 11, 9, 7, 5, 3, 1 | I/O, 2.8 | data bus |
| MOSI | 4 | 22 | in, 2.8 | sensor SPI MOSI |
| SCLK | 6 | 20 | in, 2.8 | sensor SPI clock (in from the sensor) |
| MCLK | 8 | 18 | out, 2.8 | "Not Used" |
| nSS (SCT_NSS) | 10 | 16 | out, 2.8 | sensor SPI chip select |
| FPA_EN | 12 | 14 | out, 2.8 | sensor power enable to the LDO |
| MISO | 14 | 12 | out, 2.8 | sensor SPI MISO |
| ARESET_N | 16 | 10 | out, 2.8 | sensor reset |
| FLAG- | 18 | 8 | out, VIN | shutter drive - |
| FLAG+ | 20 | 6 | out, VIN | shutter drive + |
| VIN (VIN_A) | 22 | 4 | power, 3.3-5.0 V | supply |
| GND | 2, 7, 24, 0 (shell) | 2, 17, 24 | power | return |

Notes for G2 / G1's step 3 (not decided here): the signal names match Compact_Pro_PN_714_REV_D's sensor nets (DATA0-7, PCLK, MCLK, FRAME,
RW, ARESET_N; FLAG+/- = SHUTTER_A / B). Mosaic_PCB604_REV_B's and Nano_PCB5070_REV_8's J3 were identified in their step 3 as a receptacle (DS,
`DF40C(2.0)-24DS-0.4V`, from the measured stack height); in this reference the processor side carries the header
(DP). Which one the sensor boards' P3 is (DP or DS) is read from the photos in G1's step 3; the mismatch with Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's
J3 (and the user's "(51)" vs Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8's "(2.0)") goes to the user if the photos confirm it.

### G1 method (the user, 2026-12-01)

Answered by the pairs above; questions 1 (the nine stops) and 3 (how G1 runs) not changed by the user: the
recommendations stand (1a, 3a).

### G1 wave 1: the orchestrator's rules from the first drafts (2026-12-01)

- **Scale per axis.** The aligned photos are stretched differently in x and y (S304_Nano_27FPS -0.36 %, S206_32FPS
  +0.33 %; the scan's canvas_x / canvas_y show the same per board). Rule for all five: `px_per_mm` = P3's 0.4 mm
  pitch (along its rows); the other axis from designed pitches (0.5 mm arrays, the die's bond fingers) as a linear
  registration field `canvas` (frame.yaml `layers:`, centred on the origin), borrowed by every photo layer
  (`registration: canvas`). The existing per-layer field mechanism (Compact_PN_297_REV_2's step 4a), no tool change.
- **P3 has 2 x 14 = 28 lands** on all five boards, rows ~2.40-2.46 mm apart (centres). **The user (2026-12-01): "4
  corner pins might be mechanical tabs that are connected to gnd"**: 24 contacts (the DF40C-24 reference) + 4 corner
  mechanical tabs on GND (S206_32FPS's drafter: the end lands touch the pour). Step 3 identifies the part (the DF40
  catalog: which variant has corner tabs, its land pattern vs the measured row spacing) with this as the working
  reading.
- **The faces' artwork offset** (review rv12s27): on S304_Nano_27FPS the component-side rings / lands sit (-1.1, +0.9) mil
  from the sensor-side ones while the drills agree F to B within 0.5: the original fab's misregistration between the
  faces. Rule for all five (Compact_PN_297_REV_2's lesson: its step 4a registration came after step 3 and 61 bottom parts had to be
  re-placed): the design is the sensor-side (F) artwork frame; the component-side ARTWORK photos (B.Cu, B.Mask,
  B.Mask@*, B.Numbers) borrow a field `canvas_B` = `canvas` + that constant offset (measured from hole rings and via
  pads on both faces); edge-only layers (`*@Unmasked`) and the X-rays stay on `canvas` (physical / drill frame).
- **Edges on the unmasked stacks**: the aligned photos end in the pipeline's convex cut, inside the board at rounded
  corners; `tools/sensor_inputs.py unmasked` maps the pipeline's unmasked stacks (`out_sensors/work/*_straight.jpg`)
  onto the canvas (agent r12s206f's method).
- Settled from the drafts (the user's outline rules): straight edges through tab remnants / filing steps, one corner
  radius per board, holes as measured; the numbers photo's lens distortion (25-40 um mean) is fine for reading
  numbers (no tool change).

### Stop S1a: the user's answers (2026-12-02, answered page, removed 2026-12-13)

1. **a** -- the outline rule for all five: **one clean rounded rectangle, each side at its outermost intact (routed)
   level**; inward steps count as filing / breakout, tab remnants are left out; **one corner radius** (~78 mil on
   S304_18FPS) fitted to the visible corners (a corner may sit up to ~2 mil outside a filed corner). Only S304_18FPS
   changes (its stepped edges); the other four drafts already follow it.
2. **a** -- the burnt top-left plated holes on the two half boards (S304_9FPS H1 59.1 / 64.0, S206_8FPS H1 63.4 /
   64.1): **as measured** (the copper at the hole edge is the pad; the ~106 mil gold ring is the shutter post's eyelet
   flange). The faithful set keeps them as a documented DRC exception (step 8); the fab sets widen the ring.

### Settled at the start (method page, no objection)

- Folder names as the user's folders. Inputs and the user's folders read-only.
- Scale from the ruler scan, checked in step 1 against a known pitch (the pitch wins if they differ, as Compact_PN_297_REV_2's U2
  grid).
- Values from the red labels; IC types from markings; footprints reused from the four main boards where the part is
  the same; the sensor die as on Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D (bond fingers are lands, no paste), the shutter as on Compact_PN_297_REV_2
  / Compact_Pro_PN_714_REV_D (its coil terminals); 3D models in step 8 (the user's own sensor / shutter library where it fits).
- The design is drawn, not the damage (scorched or scraped corners, glue, epoxy, the blob on S206_8FPS).
- Board thickness: needed in G5; the user may measure one board with calipers before then.
- Fab sets: decided in G5 (Compact_PN_297_REV_2's: faithful, JLCPCB, PCBWay x 4 finishes).

## G1 wave 1 results: steps 1-2 on all five boards (2026-12-02, stop S1a)

Each board: a drafter (r12s206f / r12s206h / r12s304f / r12s304h / r12s27), an independent reviewer (rv12s*), fixes by
the drafter, re-reviews rr12a / rr12b, and on S304_18FPS a third reader (rr12c); every report and the orchestrator's
routing in `pcb/<board>/reviews/step12_*.md`; each board's README has its section. Private builds `--work r12s...`:
readback 0; DRC 0 / 0, except the two half boards' H1 (the user's 2a: the burnt pad as measured, a step-8 exception).

| Board | Scale (px/mm, P3 along y) | Other axis / field | `canvas_B` (mil) | Outline (mil), one R | Holes |
|---|---|---|---|---|---|
| S206_32FPS | 321.22 (inner 24 lands) | x +0.33 % (the scan; nothing designed along x) | (+0.805, +0.407) | 728.51 x 646.73, R 80.03 | H1 plated 91 / 147, H2 oval slot, H3 plated 60 / 84, TH1 / TH2 |
| S206_8FPS | 320.705 (not on the scan) | a sheared photo: rotation -0.0264 deg, dx = +1.915 u - 0.859 v - 5.435 u v (one fit of lines + pitches) | (+0.48, +0.61) | 730.31 x 646.20, R 78.5 | H1 plated 58.9 / 64.1 (burnt, 2a), H2 NPTH 65.7, TH1 / TH2 |
| S304_18FPS | 321.69 | x +0.16 % (the scan) | (+0.01, +0.19) | 732.66 x 646.42, R 76.7 (the third reader's edges on the unclipped X-rays) | H1 / H3 plated without own ring (land = mask window), H2, TH1 / TH2 |
| S304_9FPS | 321.21 | x +0.36 % (the flash's 0.8 mm 8-USON row; step 3 confirms the part) | (+0.68, +0.63) | 724.73 x 643.68, R 78.74 | H1 plated 59.1 / 64.0 (burnt, 2a), H2 NPTH, TH1 / TH2 |
| S304_Nano_27FPS | 320.77 | x -0.39 % (0.5 mm arrays, bond fingers) | (-1.18, +0.75) | 641.40 x 725.55, R 77.97 | H1 / H2 = the shutter terminals (renamed in step 3), H3-H5 NPTH |

Lessons (for the next waves and boards):
- **Breakaway-tab remnants are ~150-270 mil wide** on these boards (not ~60): judge them by their signs (mid-side,
  sticking out, notches, torn texture), not their length. The orchestrator's ~60 mil threshold put S304_18FPS's top on a
  tab for one round.
- **The board edge is the laminate, never the mask edge**: the mask can stop 1-3 mil short (S206_8FPS's component side,
  S304_18FPS's left); a dark band outside the mask can be side wall or shadow (S304_18FPS's top). The sanded photo's
  scratched laminate and the **unclipped X-rays** decide (S304_18FPS: raw shots 84a9 / d517 / e69a; the chosen `XRay`
  ff103f11 clips bare laminate to black, so its edge is the inner planes, 17-25 mil in; S206_8FPS's X-ray likewise).
- **A field term changes more than it was fitted for**: S206_8FPS's shear u v term shrank x by ~0.3 % at mid-height; fit
  every constraint (lines straight AND designed pitches true) in one least-squares fit.
- **The faces' artwork offset** (0.2-1.4 mil) is fixed before parts are placed (`canvas_B`); a constant per board, right
  on average (S304_Nano_27FPS: two holes miss by up to 0.95 in opposite directions: accepted).
- The X-rays are oblique: the two faces project ~1.5 % apart in scale on some boards; registration on the via
  mid-depth (barrels).

## G1 wave 2: the land types (step 3; type agents fp3a / fp3b, 2026-12-02)

25 shared land types in `pcb/sensors_common/footprints/` (reports `pcb/sensors_common/reviews/step3_types_fp3a.md` /
`_fp3b.md`, each with a starting list of instances per board); all load on all five boards.
- **P3 = Hirose DF40C-24DP-0.4V(51), the plug (header), on all five boards** (fp3a): body 1.74 x ~6.2 mm (the
  catalog's 24-contact plug, 6.32 mm; the receptacles are 2.9 x 7.4), "HRS" moulded on one end; 2 x 14 lands = 24
  contacts + the 4 corner contacts, which the catalog's plug note calls retention tabs ("will not be energized"; pad
  `MP`, joined to GND copper on the boards: the user's reading confirmed). It mates with Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's J3, the
  DF40C(2.0)-24DS receptacle. **The user's reference table puts the receptacle (DS) on the sensor side: the boards say
  the plug** (a question at stop S1b). Rows 2.40 mm apart on the four sensor boards of Mosaic_PCB604_REV_B (the step-1 spread 2.41-2.46 came
  from lands with traces on their ends); S304_Nano_27FPS its own type (rows 94.96 mil, lands 8.5 x 39.6). Numbered as the
  reference's plug column (Mosaic_PCB604_REV_B's J3 convention: odd row on the right in top view, pin 1 at its top; GND at the tabs' end
  contacts and pin 7, the shutter vias at pins 18 / 20 on S206_8FPS fit).
- **The half boards' flash** (fp3b): Macronix MX25L3233F (S304_9FPS's marking; S206_8FPS's top blank, the same body and
  copper), 8-USON 4 x 3 mm at 0.8 mm: the half boards' x fields stand (the flash rows read 0.8005 / 0.7998 mm). Its
  datasheet is not in `datasheets\` (a download needs the user's OK).
- U2 = TI LP5907 (X2SON4, marked "CI") on the four sensor boards of Mosaic_PCB604_REV_B (two land variants); on the half boards also U4
  (SC70-5, "-AG-", function unknown) and a 4-pad oscillator can (MCLK?). **No 6-pin ICs**: S304_Nano_27FPS's U1 / U2 are
  0804 8-terminal arrays like the filters. No 0603 / 0805 parts, no fiducials. S206_32FPS: an unfitted 12-contact
  0.5 mm FPC footprint beside P3 (`FPC12_P0.5_TABS`).
- Bond fingers: 18 on the 206 boards (S206_32FPS 0.2292 mm = Compact_PN_297_REV_2's; S206_8FPS 0.2327 mm, real), 23 on the 304 boards at
  0.24 mm (Compact_Pro_PN_714_REV_D's); bare lands, one type per board.
- Names: the half boards print U3 on the flash, so there the die takes the next free U number (provisional).
- **Names across the five boards** (the orchestrator's rule after the step-3 drafts, 2026-12-02): the boards come in
  sister pairs with the same layout family and numbering: **S206_32FPS (PCB2433) / S304_18FPS (PCB2436)** and **S206_8FPS
  (PCB1830) / S304_9FPS (PCB1887)**; S304_Nano_27FPS (PCB5103) stands alone. (1) A printed designator wins. (2) An
  unprinted or unreadable one takes the sister's printed designator of the same part in the same place and role (e.g.
  S206_32FPS prints nothing: its left cap column is C1, C2, C5, C4, C7, C6 as S304_18FPS's and S206_8FPS's). (3) Else
  Compact_PN_297_REV_2's (206) / Compact_Pro_PN_714_REV_D's (304) designator of the same part in the same role, (4) else the next free number. Every name not
  printed on the board itself is provisional until step 4. The shutter terminals' value is "TH" on all five (Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D).

## G1 wave 2 results: step 3 on all five boards (2026-12-02, stop S1b)

Per board: a placement drafter (p3s206f / p3s206h / p3s304f / p3s304h / p3s27), an independent reviewer (rv3s*), the
findings routed by the orchestrator and fixed by two cross-board fixers (fx3a: the shared LP5907 land, S206_32FPS; fx3b:
the half boards, the shutter terminals' value). Reports: `pcb/<board>/reviews/step3_draft_*.md`, `step3_review_*.md`;
`pcb/sensors_common/reviews/step3_types_*.md`, `step3_fix_*.md`. Orchestrator builds `--work s1b`: readback 0, no PROBLEM
lines; DRC 0 / 0 except the known (the half boards' H1 ring, the user's 2a; S304_Nano_27FPS's 22 bond-land clearances at
0.24 mm, step 8). Review pages `output/<board folder>/pcb review/index.html`; the user's page (removed 2026-12-13).

| Board | Parts (+ holes) | Names | Board-own land types | Notes |
|---|---|---|---|---|
| S206_32FPS | 15 (P3, U2 LP5907, R2 / R3 arrays, R5, 8 caps, J1 unfitted FPC, U3 die) | none printed: from the sister S304_18FPS (cap column C1, C2, C5, C4, C7, C6; U2, C9, C3, R5), R3 from S206_8FPS, J1 next free | - | the cap column's right lands were 4.4 mil off (fp3a's 34.6 pitch was a misreading: 1.0 mm); J1's contacts 38.4 |
| S206_8FPS | 29 (flash U3, U4 SC70-5, U2, X1 can, TP1, R1 dnp, C11, 0402s, R2 / R3, P3, U5 die) | printed; X1, C11, U5 by role | `RARRAY4_0804_END_L18.3` (R3) | X1 / C11 / R1 under the potting from the X-ray (question 2 to the user) |
| S304_18FPS | 35 (P3, U2, L1-L3 filters, R1 51R, R2, R5, 8 caps, TP1-TP18, U3 die) | printed (the third filter L3); TP1-TP18, U3 by role / position | - | no wrong findings |
| S304_9FPS | 24 (flash U3 MX25L3233F, U4, U2, X1 can (4th land drawn as designed), L1-L3, R1 dnp, C8, C11, 0402s, R2, TP1, P3, U5 die) | printed; C8, C11, R1 from the sister S206_8FPS; X1, U5 by role | - | the potting lands read ~0.5 / side small (unsanded): the shared type |
| S304_Nano_27FPS | 13 (P3 from B.Mask, R1 51R, R2 10R, C1, C2, C4-C7, U1 / U2 / L3 0804 arrays, U3 die); H1 / H2 -> TH1 / TH2 | printed (no C3: a gap in its numbering); U3 by role | - | U1 / U2 are 8-terminal arrays (filters), not ICs |

Die orientation on every board: bond land 1 where Compact_PN_297_REV_2's / Compact_Pro_PN_714_REV_D's ground fingers join the copper (the 206 boards 13 / 15, the
304 boards 1 / 18 / 20); the step-4 netlist confirms. The shutter terminals' value "TH" on all five.

Lessons:
- **A land measured where traces or pours meet it reads long or offset**: the type agent's FPC contacts and 100r arrays
  read 2.5-3.6 mil long (trace tapers), S206_32FPS's cap column 4.4 mil off (the pour's relief edge); reviewers measured
  free ends only. Type agents' instance lists are a start; the drafters moved centres by up to 1.7 mil.
- **Sister boards share their numbering** (PCB2433 / 2436, PCB1830 / 1887): the naming rule (above) took names from
  the sister's silk, not from Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D.
- **Unsanded areas** (potting) show lands ~0.5 mil per side smaller: compare like for like (mask photo with mask photo).
- `tools/review_html.py` now falls back to the nearest photo layer where a board has no notes / inner-layer photos.

### Stop S1b: the user's answers (2026-12-02, answered page, removed 2026-12-13)

1. **a** -- P3 is the Hirose **DF40C-24DP-0.4V(51) plug** on all five boards, numbered as the reference table's plug
   column (P1), the 4 corner retention tabs on GND (as drawn; the table's sides are the other way round).
2. **a** -- S206_8FPS under the potting: **C11 = 100n, R1 not fitted** (both provisional), as on S304_9FPS.

The user then gave a screenshot of a 206 half board's component side without the potting ("on "206 half" this img
"under epoxy" might help"; copied to `work/S206_8FPS/inputs/src/user_screenshot_under_epoxy_20261202.png`, not in git;
256 x 258 px, not mirrored, a flex cable over the middle band; probably another unit): a fitted 0402 at C11's place,
the oscillator's four lands **bare** (no can), traces from the 0402's ends to the two upper lands; R1's place under the
flex. The user then: "screenshot is same as xray, except on screenshot there is no components, but on xray there is
cap and crystal oscillator" (our unit: C11 and X1 fitted). **Fixer fx3c done** (`pcb/S206_8FPS/reviews/step3_fix_fx3c.md`):
C11 = 100n; the screenshot registered (affine on 9 vias, rms 0.65 mil): X1's four lands within ~1 px of the drawing,
the three vias under the potting within 0.2-2.3 mil of our X-ray's barrels, and the traces there listed for step 4
(C11 to X1.1 / X1.2, C11.2 to a via, X1.1 to X1.4 (OE to VDD), X1.4 and X1.3 to vias, X1.3's via on toward R1.1).
X1 and C11 stay fitted; R1 not fitted (2a).

### G2 method: the user's answers (2026-12-02, answered page, removed 2026-12-13)

1. **a** -- two independent readings per board and a third reader on the differences, as on the camera boards: **4a** the vias (one
   drafter and one reviewer per board, no nets), **4b** the readings (each reader: the sensor-side copper, the sanded
   component side, the user's numbers on the vias), `netcheck.py` compares, a third reader settles, **4c** names and
   checks. The user's notes: "connector net names are priority. agents also need to compare wiring "sensor pcb with
   pcb a" with "b pcb" and "c pcb" since my via connections might be wrong a bit (i believe they are right, but there
   might be a human error)". So 4c joins each sensor board to Mosaic_PCB604_REV_B (or Nano_PCB5070_REV_8) at P3 / J3 and compares the result with Compact_PN_297_REV_2 (206)
   or Compact_Pro_PN_714_REV_D (304) net by net. A numbered group that disagrees with Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D and with the copper goes to the user with crops;
   otherwise the numbers stand.
2. **a** -- names: Compact_PN_297_REV_2's / Compact_Pro_PN_714_REV_D's where the signal is the same, the connector table's (plug column) for the rest, else
   part-pin names. The user's note: "it says 8 mclk not used but that might be not true - it might be used": the
   table's "Not Used" for MCLK (plug pin 8) is not assumed; the copper decides. The note on 1, "connector net names are
   priority", is kept open: at S2 the name list shows each P3 pin's table name beside its Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D name, so the user can
   choose per pin.
3. **a** -- the layer count per board, the fewest that work (4 or 6), from a trial in 4c; proposed at S2. The user's
   note: "if possible agents need to try to match the xray inner wiring based on xray (it might require separate agents
   and might be not true/not possible at all)". So 4b adds **one X-ray reader per board**, separate from the two readers
   and not shown the user's numbers. It traces every inner path the X-ray shows (via to via, via to pad) and says where
   the X-ray shows nothing usable. 4c compares its paths with the numbered groups; the trial and G3 follow the X-ray's
   paths where they exist.

Settled with the method page (no objection): the numbers are the inner joins, per photo; unnumbered vias join only
through the outer copper; inferred joins and contradictions go to S2; a number on a hole / land counts as that pad's;
vias are drawn without nets; blind / buried vias go to the user; Mosaic_PCB604_REV_B's and Nano_PCB5070_REV_8's files stay as they are in G2 (the mating
map P3 <-> J3 comes from the nets and is checked against the table's two columns); the bond wires are not drawn;
`netcheck.py` learns a numbers file.

**Step 4 plan (orchestrator):** 4a via drafters vs206f / vs206h / vs304f / vs304h / vs27 (`pcb/<board>/decisions/vias.yaml`,
ids V001 ...), S206_8FPS after fx3c; then one via reviewer per board. 4b per board readers n1 / n2 and an X-ray reader x
(15 agents, waves of five), the third readers on the differences. 4c: the sense checks for the 206 boards (Compact_PN_297_REV_2 + Mosaic_PCB604_REV_B) and
the 304 boards (Compact_Pro_PN_714_REV_D + Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8), the layer-count trial, the names. Stop S2.

## G2 step 4a results: the vias (2026-12-02)

Drafters vs206f / vs206h / vs304f / vs304h / vs27, reviewers rvv*, fixer fx4a (S304_Nano_27FPS); reports in each board's
`reviews/step4a_*.md`; all Opus. `pcb/<board>/decisions/vias.yaml`, ids V001 ..., no nets, all **through** (every via a
hole or ring on both faces and an X-ray barrel; no blind / buried candidate; no via under any die).

| Board | Vias | Types (drill / ring, mil) | Numbered by the user | Review |
|---|---|---|---|---|
| S206_32FPS | 60 | S 49 (6.0 / 15.1), L 11 (7.9 / 18.6) | 51 + TH1 / TH2 (the 9 vias solid in the component-side pour unnumbered) | nothing wrong |
| S206_8FPS | 49 | one (7.9 / 17.4) | 43 + TH1 / TH2 (3 under the potting hidden) | nothing wrong |
| S304_18FPS | 67 | S 56 (6.9 / 15.5), L 11 (8.6 / 18.5) | 47 + TH1 / TH2 | V067 moved 0.75 |
| S304_9FPS | 68 | one (6.1 / 15.7) | 68 + TH1 / TH2 | nothing wrong |
| S304_Nano_27FPS | 62 | one (6.0 / 15.8) | 21 + TH1 / TH2 | ring convention fixed (fx4a) |

- **Position = the copper ring's centre** on the sensor side, else the sanded component side's ring (through
  `canvas_B`), else the drill + the board's ring offset. S304_Nano_27FPS's sensor side shows only the mask's dimples: every
  via there = its drill (F dimple and B hole) + the measured ring - drill offset (+0.32, +0.81) (fx4a).
- **Ring sizes** = the sanded component side's copper ring (the sensor side is read through the mask, whose rim reads
  1-2 mil larger); S206_8FPS (bare gold pads on the sensor side) the mean of the faces. Drills = the mean of the faces'
  holes (the sanded holes smear, the masked ones blur). The original's vias are below KiCad's default minimums (8 / 16):
  step 8's rules.
- Vias touching or merged with lands on the component side (P3's ends and tabs, J1's contacts, cap pads, C8 / R5):
  listed in the reports, for the readers.
- **Open for G3**: the constant `canvas_B` leaves a small tilt on S206_8FPS (~+-0.5 mil in y at the corners, -0.7 near
  x 165; the reviewer's linear fit) and ~0.8 at S206_32FPS's left edge: a linear `canvas_B` fitted on the via rings is
  proposed on G3's method page, before B.Cu is routed.

## G2 results: step 4 on all five boards (2026-12-02, stop S2)

All Opus; reports in each board's `reviews/step4b_*.md`, `step4c_*.md` and `pcb/sensors_common/reviews/step4b_spots_n3a.md`.

- **4b readings** (`pcb/<board>/netlist/team1|2/`: F.Cu, B.Cu, Numbers.yaml; `netcheck.py` learned `Numbers.yaml` and
  `--work`): on every board **both teams read the user's numbers identically**; copper differences 1 (S206_32FPS,
  S304_18FPS, S304_Nano_27FPS), 3 (S304_9FPS), 4 (S206_8FPS), settled by third readers n3a / n3b ->
  `pcb/<board>/netlist/agreed/` (team 2 on S206_32FPS / S304_18FPS / S304_Nano_27FPS, team 1 on S206_8FPS / S304_9FPS).
  Comparisons `work/sensors/n4/<board>_compare.txt`; merged nets `_nets.txt` (with the numbers) / `_nets_outer.txt`.
- **X-ray readers** (blind to the numbers; `pcb/<board>/netlist/xray/Inner.yaml`): the X-rays show inner **planes and
  clearances** on every board, a few partial inner traces (the shutter leads toward P3 on the 304 boards, nine paths on
  S206_32FPS), none on S304_9FPS; where comparable they agree with the numbers. Inputs' polarity wording fixed (copper
  light) on S206_32FPS / S304_18FPS.
- **4c sense checks** sc206 / sc304 / sc27: every board + Mosaic_PCB604_REV_B (S304_Nano_27FPS + Nano_PCB5070_REV_8) **matches Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D net by net**; no reading
  or numbering slip; every joining number supported. **Mating map = the table's two columns** (P3 even n <-> J3 26 - n,
  odd n <-> 24 - n) on all five; Mosaic_PCB604_REV_B's / Nano_PCB5070_REV_8's J3 numbering already = the table's J1 column. The dies numbered as Compact_PN_297_REV_2's / Compact_Pro_PN_714_REV_D's
  U3. MCLK used on S206_32FPS / S304_18FPS / S304_Nano_27FPS, not on the half boards (R1 not fitted, X1 clocks the die). The
  206 boards use the die's SPI (lands 8-11 -> R3 -> P3.10 / 14 / 4 / 6 -> Mosaic_PCB604_REV_B's SSP0), P3's odd row and P3.7 open.
  S304_18FPS's table SPI pins on GND. P3.22 = VIN with Mosaic_PCB604_REV_B, +2V8 with Nano_PCB5070_REV_8.
- **Names / nets**: names files `pcb/<board>/netlist/names_sc*.yaml` -> `pcb/<board>/decisions/nets.yaml` (32-42 nets) and every
  via's `net` (scratchpad `sensors/write_nets.py`); names on P3 pins provisional (S2 question 1). Builds `--work n4`:
  readback 0, no PROBLEM lines (DRC unconnected = the inner joins, not drawn until G3).
- **Layer trials** lt206 / lt304 (`step4c_layers_*.md`, sketches `work/<board>/views/lt*/`): every inner join routes on 2
  inner layers on all five (F / In1 ground plane or pour with a few joins as islands in channels / In2 routes / B); one
  stack fits all; S304_9FPS's X-ray (two unbroken inner pours) favours 6. S206_8FPS: an X-ray band V006 -> V034 closes
  X1's supply.
- **Stop S2 page** (removed 2026-12-13) (scratchpad `sensors/choices_s2.py`): 1 names at P3 (a: the
  table's names on every P3 net), 2 the 206 dies' SPI lands 8-11 (a: CAM_nSS / MISO / MOSI / SCLK), 3 die lands under
  the die (a: GND: S304_Nano_27FPS 18 / 20, S304_9FPS's pad, S206_8FPS 15), 4 S206_8FPS X1's supply (a: V006 -> V034 inner),
  5 S304_9FPS X1.4 / C11.1 under the wire (a: draw the design, joined to X1.1), 6 TH1 / TH2 swapped on four boards to
  match Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D (a), 7 S304_18FPS SPI pins on GND (a: as read), 8 the layer count (a: 4 on all five).

### Stop S2: the user's answers (2026-12-02, answered page, removed 2026-12-13)

"1: a, 2: b, 3: a, 4: b, 5: a, 6: a, 7: a, 8: a". Applied by the orchestrator (scratchpad `sensors/swap_th.py`,
`sensors/apply_s2_names.py`, then `sensors/write_nets.py` per board; builds `--work s2`: readback 0 on all five):

- **1a names at P3**: the table's names on every net that reaches P3: FLAG- / FLAG+ (were SHUTTER_B / SHUTTER_A, all
  five), VIN (was VIN_LDO; the four boards with Mosaic_PCB604_REV_B), ARESET_N and MCLK on S206_32FPS / ARESET_N on S206_8FPS (were
  CAM_*). Kept: S304_Nano_27FPS's P3.22 = +2V8 (Nano_PCB5070_REV_8's rail), S304_18FPS's grounded SPI pins = GND (7a). Compact_PN_297_REV_2's / Compact_Pro_PN_714_REV_D's CAM_* names
  behind the filters and resistors. No name is provisional now.
- **2b**: the 206 dies' lands 8-11 keep Compact_PN_297_REV_2's names (CAM_FRAME / CAM_DATA0 / CAM_DATA1 / CAM_PCLK); the P3 side of R3 is
  nSS / MISO / MOSI / SCLK.
- **3a ground under the die (inferred)**: S304_Nano_27FPS U3.18 / U3.20 and S206_8FPS U5.15 join GND; S304_9FPS's die
  pad (lands 1 / 18 / 20, V009, V054) was already GND. G3 draws the copper under the die.
- **4b**: S206_8FPS's X1 (X1.1 / X1.4 / C11.1, via V006) joins **CAM_VCC2** (die land 2's supply, as S304_9FPS), not
  the flash supply the X-ray band suggested: an inner join V006 -> V031 / V039 (CAM_VCC2's vias), drawn in G3.
- **5a**: S304_9FPS's X1.4 and C11.1 join CAM_VCC2 (X1.1) by copper as designed (as S206_8FPS); the hand-made wire is
  in the notes only.
- **6a**: TH1 / TH2 swapped on S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS: TH1 = FLAG-'s terminal near die land 1, as
  Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D and S304_Nano_27FPS. Every mention of the board's TH1 / TH2 in its yaml files (decisions, netlist readings, names)
  and README was swapped with it, so each note still describes the same hole; the reports keep the old names.
- **8a**: `copper_layers: 4` on all five (one stack: F.Cu, In1 a ground plane / pour with a few joins as islands in
  channels, In2 the routes, B.Cu).
- In `nets.yaml` a join of two or more connected sets made by these answers is marked "INFERRED JOIN"
  (`names_sc*.yaml` field `joins`). With 4 layers, `netcheck.py` now prints "In1.Cu / In2.Cu: file missing" for
  every reading: expected, because the inner layers have no photo readings (the numbers stand in for them).

### G3 method: the user's answers (2026-12-02, answered page, removed 2026-12-13)

"1: b -- skip internal layers, do less review; 2: a -- measure on all then discuss; 3: a; 4: a; 5: a; 6: a; 7: a; 8: a"
(surveys `pcb/sensors_common/reviews/g3_method_survey_g3m206.md`, `_g3m304.md`):

1. **b, leaner** -- one drafter per board per stop (all its layers), one reviewer per board, fixers as needed (~45
   agents, not ~90). The user's note: "skip internal layers, do less review". Read with 4a (left as recommended) it
   is open whether G3 draws In1 / In2 at all (4a, drafted without a review of their own) or leaves the inner joins
   out of G3; the question goes on the width discussion page, before S3b.
2. **a, with the user's note "measure on all then discuss"** -- width surveys on all five boards (sister pairs S206_32FPS
   + S304_18FPS, S206_8FPS + S304_9FPS, S304_Nano_27FPS alone), both outer faces, per-photo offsets calibrated on like
   features; with them the pour rules (pull-back, gaps, reliefs) and the necks. The classes and rules per board (shared
   where two boards agree) go to the user on a discussion page **before** the S3a drafters start.
3. **a** -- the constant `canvas_B` on all five; the B.Cu reviewers are told that offsets up to ~0.9 mil on S206_8FPS
   are registration.
4. **a** -- In1 = the X-ray's GND plane (anti-pads at the cleared vias), joins on In1 only as islands in the X-ray's
   channels or where In2 has no room (S206_8FPS's X1 route V006 -> V039), the rest on In2 as plain traces, no pour;
   S304_18FPS's join 4 off x03 to In2; In1's unexplained splits filled by the rules; S304_9FPS In1 whole, its second
   pour not drawn (listed). Subject to the open point under 1.
5. **a** -- the minimal hidden copper the sister / Compact_Pro_PN_714_REV_D shows, marked supposed (S304_Nano_27FPS's F pour under the die +
   tracks from lands 18 / 20; S304_9FPS's die-pad zone with lands 1 / 18 / 20 and the V009 / V054 stubs, X1's
   C11.1 -> X1.1 mirror of C11.2 -> X1.2 and X1.1 -> X1.4 straight; S206_8FPS the screenshot's traces in the potting
   window).
6. **a** -- S206_8FPS land 15: no copper; the join is through the die; one DRC exclusion ("unconnected U5.15").
7. **a** -- the copper-free windows as keep-out rule areas (as Compact_PN_297_REV_2's J6).
8. **a** -- straight 0 / 45 / 90 segments, as Compact_Pro_PN_714_REV_D and Compact_PN_297_REV_2.

Settled with the page (no objection): teardrops per board in S3c before the pours; copper by rules from the first
draft; only plain constant-width traces are tracks; S304_18FPS's comb as thin tracks; S304_Nano_27FPS's no-net islands as
they are; S304_Nano_27FPS's masked side read on its highlights; S206_8FPS lands 13 / 15 as stubs; the S2 names and the
trial sketches as S3b's start; a review page per stop.

**G3 plan (orchestrator, after the answers):** 5a width surveyors `ws1` (S206_32FPS + S304_18FPS), `ws2` (S206_8FPS +
S304_9FPS), `ws3` (S304_Nano_27FPS), report only, into `pcb/sensors_common/reviews/g3_width_survey_ws*.md`; the orchestrator
proposes classes and rules per board on a discussion page (with the inner-layer question); then S3a: one outer drafter
per board, one reviewer per board, fixers ~5 findings each.

### G3 step 5a: the width surveys (2026-12-02; to the user on the answered page, removed 2026-12-13)

Surveyors ws1 (S206_32FPS + S304_18FPS), ws2 (S206_8FPS + S304_9FPS), ws3 (S304_Nano_27FPS), Opus, report only
(`pcb/sensors_common/reviews/g3_width_survey_ws1.md` / `_ws2.md` / `_ws3.md`, crops `work/sensors/views/g3w/`). Three
sets, none the main boards': the full pair 0.07 / 0.22 mm (spokes 0.11 mm), the halves 3 / 7 / 9 mil (S206_8FPS read
with the sister's calibration), S304_Nano_27FPS 0.09 / 0.11 / 0.14 mm (closest to Nano_PCB5070_REV_8). The "~1 mil wider through the
mask" is the mask's rim: each masked photo has its own reading rule (section 1 of each report). Pull-backs per side;
the full pair clears by drill size (two via types). The page's proposal table and six questions (the inner layers
from the user's note on 1, the three width sets, pour edges / clearances, necks) wait for the user.

### G3 widths: the user's answers (2026-12-02, answered page, removed 2026-12-13)

"1: a, 2: a, 3: a, 4: a, 5: a, 6: a" (all as recommended). Applied by the orchestrator (scratchpad
`sensors/apply_g3w.py`): docs/DRAFTING.md "Width classes, sensor boards" (reading rules per photo, the classes, own widths,
areas, track clearances), each `board.yaml` (`rules`: min hole / via / track, the drafters' clearance; `netclass_default`),
S206_8FPS's via ring 17.4 -> 17.9.

1. **a** -- the inner layers drawn as 4a, cheaply: one drafter per board, no reviewer of their own, checked by
   `trackcheck.py` (every numbered join joined, no extra join) and DRC; shown once on the S3c review page with the X-ray.
2. **a** -- S206_32FPS / S304_18FPS: 0.07 mm thin, 0.22 mm wide, 0.11 mm spokes; own widths S304_18FPS B41 0.17 mm, both
   U2 strips 0.25 mm tracks.
3. **a** -- S206_8FPS / S304_9FPS: 3 / 7 / 9 mil (S206_8FPS read with the sister's calibration: its via ring 17.9);
   own widths S206_8FPS's F supplies 0.1 mm, S304_9FPS's CAM_VCC2 0.12 mm; S206_8FPS's R2.8 run mid.
4. **a** -- S304_Nano_27FPS: 0.09 / 0.11 / 0.14 mm; the +2V8 link 0.19 mm.
5. **a** -- pour edges per side and layer as measured, corners one arc as the photo; pour clearances one rule per layer
   and object type (one value where the types agree); on the full pair per via type too (a KiCad rule by drill).
6. **a** -- necks, strips and stubs at the photo width (widening decided in step 8); S206_32FPS's no-net fleck dropped
   as residue.

Settled with the page: the reading rules per photo; no neck-down at the dies; the areas (S304_Nano_27FPS's +2V8 comb and
GND piece, the halves' land bars and P3 T-bars, the full pair's GND strips) as zones; reliefs as each board shows them;
S304_Nano_27FPS land 1's tail joins the supposed pour like lands 18 / 20; the track clearances; S3a with one outer drafter
per board, one reviewer per board, fixers ~5 findings each.

## G3 S3a / S3b results: routing on all five boards (2026-12-02, stop S3a / S3b)

Lean method (the user's 1b): one outer drafter per board (both faces), one reviewer per board, fixers ~5 findings
each; inner layers one drafter per board without a review (the user's widths 1a), checked with `tools/innercheck.py`
(new: the drawn inner copper vs the user's numbers) and DRC. Reports: `pcb/<board>/reviews/step5_outer_review1_*.md`;
builds `--work s3b`; review pages `output/<board folder>/pcb review/index.html` (every layer; In1 / In2 over the X-ray).

| Board | Outer tracks F / B | Review: wrong (fixed) | Inner In1 / In2 | innercheck |
|---|---|---|---|---|
| S206_32FPS | 13 / 41 | 2 (f3a206) | 4 / 12 | 11 joined, 0 open / extra |
| S206_8FPS | 15 / 55 | 1 (f3a206) | 4 / 11 | 13 joined incl. the S2 4b join V006 -> V039 |
| S304_18FPS | 21 / 83 | 2 (f3a304f) | 4 / 10 | 12 joined |
| S304_9FPS | 22 / 75 | 10 (f3a304h1 / f3a304h2) | 3 / 17 | 18 joined |
| S304_Nano_27FPS | 19 / 42 | 2 (f3a27) | 3 / 7 | 10 joined |

- **Tools**: `trackcheck.py` read the shared readback instead of the `--work` build (fixed, dbdd841); `innercheck.py`
  (new, c3d72da; plated holes count through their barrel, 20d2874). `board.yaml`: `via_unconnected_layers:
  remove_except_start_end` (inner via pads only where joined, as Compact_PN_297_REV_2).
- **Orchestrator decisions**: S304_18FPS U3.4 + V057 named `U3_4` (Compact_Pro_PN_714_REV_D's name) so its F.Cu trace could be drawn;
  S206_32FPS R2's +2V8 comb (hourglass necks) an area for step 6, like S304_Nano_27FPS's; S304_Nano_27FPS's FLAG+ moved to In1
  (the X-ray shows its strip in the plane: the user's 4a); **S304_Nano_27FPS's via rings are 15.8 round but trimmed on the
  side facing other-net copper (r 5-7) -- the fab's CAM clearance shaving, not the design: drawn round (draw the
  design, not the damage); its ~40 DRC clearance spots go to step 8** (the photo shows no gap under 4.1 there).
- **Against an earlier answer**: S206_8FPS's F.Cu V031 - U5.2 (CAM_VCC2) is thin, not 0.1 mm: the survey's 3.44 was a
  cut across a diagonal; straight across it reads like the signals (review r3a206h W1). V011 - U5.16 / V012 - U5.14 keep
  0.1 mm. S206_32FPS's V010 - U3.16 (CAM_VCC16) reads 0.7 wider than the fan: own 0.09 mm.
- **Land shapes (step 8)**: the filter arrays' (L1-L3, U1 / U2) and P3's / C4's land corners are rounded on the photos
  and the ends 1-2.6 shorter than the drawn land types: 5 DRC items on S304_9FPS and part of S304_Nano_27FPS's come from
  that, not from the tracks. S304_9FPS's DATA3 vs L3.4 / L3.5 is the original's own tight gap (3.7-4.5).
- **TH1 / TH2** have no inner pad; the inner FLAG tracks join them through the plated barrel (KiCad joins them): an
  inner-pad variant as Compact_Pro_PN_714_REV_D's `TH_PTH_41_61_IN2` in step 8.
- **Inner, for the user to look at on the pages** (all supposed):
  - S206_32FPS: the bus at x+y 895 / 910 / 925 as the X-ray shows, its SW-end hookups forced by the numbers (differ from
    the X-ray); the descents x 490 / 503 and +2V8 unseen; step 6 keeps H1 cleared on In1.
  - S206_8FPS: E1 passes V019 / V014 at 18.3 (the plane is lost in that gap); FPA_EN's stripe through the F window runs
    on past both ends (a plane split line?); a second stripe below V006 toward V034 = the X-ray band the S2 4b answer set
    aside: not drawn.
  - S304_18FPS: #7 (CAM_VCC2) an In1 island across a plane area the X-ray shows without a channel (the In2 alternative a
    265-mil detour); #8 / #5 past the X-ray's lost points supposed; #14 unseen.
  - S304_9FPS: In1 3 islands (FLAG+, ARESET_N, FPA_EN), 263 mil outside the X-ray's blind areas (the trial 1194; 3 is the
    minimum); the X-ray's second inner pour not drawn (4 layers cannot match it).
  - S304_Nano_27FPS: x01 / x02 followed further than the X-ray reader (x02 down x 586.8); FLAG+'s tail past the visible
    strip is a guess (5.6-6.6 from the P3 right column's holes).
- **For step 6 (S3c)**: every board's pours / planes, the areas named above (combs, GND pieces, strips, die pads / strips,
  islands), the keep-outs, teardrops per board first; S206_32FPS U3.1's F tail ends ~1.9 inside the masked pour edge
  (the outline must cover x 270.5-272); S304_18FPS's legs into V042 / V045 19.6 apart (a plane sliver); S304_Nano_27FPS's
  middle and right P3 via columns one cleared area on In1.

## G3 S3c results: pours, planes, teardrops on all five boards (2026-12-02, stop S3c)

The user's S3b page comment (S304_Nano_27FPS B.Cu (554.6, 541) "should be 45 degree") was applied first: the L3 -> P3 bus
TB030-TB033 turns chamfered 45 deg on all four (the photo shows all four). Lean method (1b): one drafter per board (all
layers: teardrops first, then the pour rules, the outer pours and areas, the keep-outs, the supposed In1 plane), one
reviewer per board, fixers ~5 findings each (split by file where two ran at once). Reports
`pcb/<board>/reviews/step6_draft_*.md`, `step6_review1_*.md`; builds `--work s3c`; review pages
`output/<board folder>/pcb review/index.html`; the questions page (removed 2026-12-13).

| Board | Teardrops via / lands | Pour rules | Review wrong (fixed) | DRC (step 8 items) |
|---|---|---|---|---|
| S206_32FPS | 8 x 11 / 4 x 9 | 19 | 4 (3; 2 gap spots to the user) | 0 unconnected; 4 via_dangling |
| S206_8FPS | 8.5 x 13 / 4 x 11 | 10 | 14 (11; 3 known differences) | 0 unconnected (U5.15 excluded); H1 annular, 2 stubs |
| S304_18FPS | 6.5 x 10.5 / 4 x 7.5 | 11 + U2 / H2 | 8 (8) | 0 unconnected; V057 via_dangling |
| S304_9FPS | 8 x 12 / 6 x 11 | 17 + H2 | 5 (3; U2.5's bar known, V009 kept) | 0 unconnected; H1 annular, 6 land clearances |
| S304_Nano_27FPS | 3 x 9 / 2.5 x 7 | 13 | 2 (2; the In1 band not: raw X-ray) | 0 unconnected; 71 clearance, 3 isolated islands |

- **Files per board**: `rules.yaml` (zone-only pour rules, one per layer and object type, land-type rules U2 / H2 /
  mounting holes), `zones/fcu.yaml` / `bcu.yaml` / `in1.yaml` (+ S304_18FPS `bcu_links.yaml`), `joins/*.yaml`,
  `teardrops/main.yaml`, `board.yaml teardrops:`; S206_8FPS `exclusions.yaml` (EX01 U5.15, the user's 6a).
- **Tools**: `draw.py` / `decisions.py` exclude KiCad's `unconnected_items` markers (the pair from the fill run's report;
  a pad item takes the track segments ending on its centre); `innercheck.py` lists unnumbered same-net vias / pads in
  a piece as `same-net` (the GND plane on the vias the user did not number), not EXTRA JOIN.
- **Found on the way**: the X-ray images (`XRay.jpg`) are contrast-equalised per tile: in copper-dense areas a single
  thin layer reads black, so dark is not "no copper" (S206_8FPS's fixer; S304_Nano_27FPS's fixer read the raw frames:
  the P3-left via column is not one cleared band). Bars / links joining GND lands to the pour are drawn at the photo
  width as spokes or small zones. Junctions without a flare (bond lands, L1-L3, P3 on S304_Nano_27FPS) have per-pad
  `teardrop: false`: step 8 moves them into the shared land types.
- **Known differences** (one rule per layer and type, as Compact_Pro_PN_714_REV_D): S206_32FPS C3.2 / V008 (photo 2.4-3.6 tighter) and J1.14
  (~3.3 tighter), S304_9FPS U2.5's bar (not drawn; U2.5 joined through U2.2), S304_Nano_27FPS under C5.2 (~2 tighter),
  S206_8FPS P3 (0.6-1.0 wider) and two thin necks without a join; S304_18FPS's U2 band kept at the photo width by its own
  rule (provisional) -- **the user's S3c question 1**. S304_9FPS V009 joined on In1 (the user's number 1) against the
  X-ray's full ring; S206_32FPS P3.2 / P3.24 pocket bumps (2 mil, zoom only).
- **Netlist doubt (the user's S3c question 2)**: S206_8FPS U4.2 -- the agreed reading has GND; the photo at 50x shows a
  thin strip from U4.2 into R6.1's corner (CAM_FRAME), as the sister S304_9FPS's U4.2 (input B with R6 pull-up).
- **For step 8**: the DRC items in the table (exclusions or fixes), the land types' teardrops, S304_Nano_27FPS's trimmed
  rings and land corners, S206_8FPS's H1 annular ring.

### Stop S3c: the user's answers (2026-12-03, answered page, removed 2026-12-13)

"1: a, 2: a" (both as recommended):

1. **a, as Compact_Pro_PN_714_REV_D** -- one pour rule per layer and object type plus the land-type rules (U2, H2, mounting holes); a local rule
   only where a join or a bar / band would be lost or halved: **S304_18FPS's U2 band (ZB04, own rule 7.07) stays**; the
   other spots stay as drawn and are **known differences** (S206_32FPS C3.2 / V008 2.4-3.6 tighter on the photo and
   J1.14 ~3.3; S304_9FPS U2.5's bar, not drawn, U2.5 joined through U2.2; S304_Nano_27FPS under C5.2 ~2; S206_8FPS P3 0.6-1.0
   wider and its two thin GND necks that join nothing). No file changed.
2. **a, S206_8FPS U4.2 on CAM_FRAME** (as the sister S304_9FPS's U4.2 = nSS with R6's pull-up), not GND. Applied by the
   orchestrator (scratchpad `sensors/apply_s3c_q2.py`, then `netcheck.py --all` -> `work/sensors/n4/S206_8FPS_nets.txt`
   and `write_nets.py`): `netlist/agreed/B.Cu.yaml` U4.2 from B1 (GND) to B12 (R3.2, V021, R6.1, U4.2), each with a note;
   `netlist/names_sc206.yaml` and `decisions/nets.yaml` (GND without U4.2, CAM_FRAME with it; a header line). The drawing
   by fixer `f3c206h4`: the strip a thin CAM_FRAME track R6.1 -> U4.2, U4.2's GND join and the pour's strip removed,
   region E's GND band a free pour edge.

### G4 method surveys (2026-12-03; to the user on the answered page, removed 2026-12-13)

Survey agents g4m206 (S206_32FPS + S206_8FPS), g4m304 (S304_18FPS + S304_9FPS), g4m27 (S304_Nano_27FPS), Opus, report only
(`pcb/sensors_common/reviews/g4_method_survey_g4m206.md` / `_g4m304.md` / `_g4m27.md`, crops `work/sensors/views/g4m/`):

- **Mask photos**: they already sit on the drawing (B.Mask within ~0.1-0.3 mil; F.Mask is the F.Cu photo): no
  registration step. The fab's mask shift per board, measured, not drawn: S206_32FPS B (-0.6, -0.1); S206_8FPS B (-0.25,
  -0.25); S304_18FPS B (-0.26, -2.09), F (~0, -1.6); S304_9FPS B (+0.4, +1.1), F (-0.24, +0.42); S304_Nano_27FPS B (+0.50,
  +0.65). Silk has no reference: as printed. `maskcheck` needs its own colour classes for the sensor sides' bare laminate
  (smax ~120).
- **Mask openings**: per land, the expansion differs per board (0402 ~2.9 on the 206 pair, ~3.0 S304_18FPS, ~1.8
  S304_9FPS, 2.2-2.5 S304_Nano_27FPS; P3 1.0-2.6): per-board part values, not in the shared land types. Sensor sides
  mostly bare: S206_32FPS one gold window to the edge, S206_8FPS gold bands + a die window with mask islands, S304_18FPS one
  window, S304_9FPS an open area with mask islands (openings with holes: a tool change), S304_Nano_27FPS one bond-land
  window (die on). B windows: S206_8FPS R2 / R3 / U2, S304_9FPS U2 + the potting circle. Vias tented except those in the
  F windows (7 / 5 / 6 / 6 + 3 / 0). S206_8FPS's mask stops 1.5-5 short of the edge.
- **Silk** (component side only): designators printed on S206_8FPS 22, S304_18FPS 16, S304_9FPS 19, S304_Nano_27FPS 12;
  **S206_32FPS none** (as Compact_PN_297_REV_2). Board texts: **S206_32FPS "PCB2433 REV3"** (not PCB2435: corrected above) and a bar beside
  P3; S206_8FPS "PCB1830 REV2", "206"; S304_18FPS "PCB2436 REV 3"; S304_9FPS "PCB1887 REV 3", "QVGA", a pin-1 dot at U3;
  S304_Nano_27FPS "PCB5103 REV1", "QVGA". Fab marks on the component side (-> B.Fab): UL, JK1, triangle, 94V-0, date codes;
  S304_Nano_27FPS "XY-M4" (the fab of Nano_PCB5070_REV_8).
- **DRC now** (frozen s3c): S206_32FPS 4 dangling vias; S206_8FPS H1 ring 2.6, 2 stubs (lands 13 / 15); S304_18FPS V057
  dangling; S304_9FPS H1 ring 2.45, 6 clearance at the L arrays (4.28 = the photo's own); S304_Nano_27FPS 71 clearance
  (64 at the trimmed via rings: photo gaps 3.8-6.6, a 4.4 rule per face fits the flats, sd 0.55; Nano_PCB5070_REV_8's ring-flats method)
  + 3 no-net islands; its bond lands 3.82 apart. Drawn minimums: clearance 5.05 / 4.92 / 4.90 / 4.28; edge 21.5 / 14.4 /
  19.6 / 9.6 / ~7.8; hole clearance 5.6-6.8 only from supposed In2 tracks.
- **3D models**: the user's shutter fits all five; Compact_Pro_PN_714_REV_D's 23-wire sensor model fits S304_Nano_27FPS and (stitches ~6.5-7 mil
  die-side, on the lands) the 304 pair; the 0.233 mm model fits S206_8FPS; S206_32FPS waits for Compact_PN_297_REV_2's variant. **P3
  (DF40C-24DP plug) has no model** here (Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 carry the receptacle).

### G4 method: the user's answers (2026-12-03, answered page, removed 2026-12-13)

"1: a, 2: a, 3: a, 4: a, 5: b, 6: a -- plated hole 58.9 should be connected to front and back planes at least, 7: b --
you download":

1. **a, lean as G3** -- S4a (step 7): one drafter per board for both faces' mask and silk (S206_8FPS two: mask / silk),
   one reviewer per board, fixers ~5 findings each, a review page per board, then the stop. S4b (step 8): the rules and
   exclusions by the orchestrator, one small drafter per board, one 3D-model drafter for all five, one reviewer per
   board, fixers; DRC 0 / 0 and the user's review in KiCad. No mask registration step; the fab mask shifts are measured,
   not drawn.
2. **a, vias tented on both faces**; the vias inside a sensor-side window open with it.
3. **a, designators as printed** on S206_8FPS / S304_18FPS / S304_9FPS / S304_Nano_27FPS (the unprinted ones hidden);
   **S206_32FPS's added as on Compact_PN_297_REV_2** (one class, next to each part, on mask, clear of the openings).
4. **a, S206_8FPS's potting circle: land openings only** (each land its own opening, the rest masked).
5. **b, S304_Nano_27FPS's ring flats exactly as Nano_PCB5070_REV_8**: each via layer at its own photo gap (Nano_PCB5070_REV_8's `dia_layers` + a pad zone whose
   clearance makes the flat), not one clearance per face. Drawn in S4b.
6. **a, the step-8 bundle**: clearance 0.1 mm on all five + a die-only rule 3.8 on S304_Nano_27FPS; edge and hole-to-hole
   at each board's drawn minimum; hole clearance 7.5 with the supposed In2 tracks moved; an H1-only ring rule on the half
   boards; exclusions for the dangling vias and S304_Nano_27FPS's no-net islands; S206_8FPS's lands 13 / 15 drawn at their
   photo length in its die land type (the stubs go). **The user's note: "plated hole 58.9 should be connected to front
   and back planes at least"** = S206_8FPS's H1 (`MH_PTH_59_64`, GND): it joined F.Cu and In1 already; its B.Cu join
   (JB40, a closed clearance ring: the copper under the scorch blob cannot be read) becomes **solid**, as on F.Cu.
   The sister S304_9FPS's H1 (59.1) joins GND on both faces already (B.Cu JB11 solid, F.Cu F1; its README's step-2
   "no net" was stale: corrected).
7. **b, the orchestrator downloads Hirose's DF40C-24DP-0.4V(51) STEP** (the user's OK in this answer; kept local, not in
   git) and P3 gets it on all five; the rest as Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D.

**Applied before S4a (orchestrator, 2026-12-03):**
- S206_8FPS `joins/bcu.yaml` JB40 (H1) `join: solid` (6a's note); build `--work g4`: DRC the same 3 (H1's ring, the
  two stubs), H1 in solid B.Cu copper.
- Each board's `frame.yaml`: `fab_shift` (mask as the surveys, silk 0 = as printed) and `maskcheck` classes (206 pair
  smax 60 / hlam 90, S206_8FPS F also the dark class for its olive window: h <= 45, S <= 130, V <= 150, sampled on the
  photo; 304 pair smax 120; S304_Nano_27FPS smax 95, laminate rule off). Each `board.yaml`: `via_tent: both`,
  `mask_min_web: 0`.
- Tools: graphics `poly` with `holes:` (a window with masked islands; KiCad stores it fractured; selftest M3, readback
  0); `maskcheck.py` optional dark-laminate class (`dark: {hmax, smax, vmax}` / `--dark`, off by default).
- P3's model: Hirose's own STEP (CL0684-4011-1-51, zip 189351 bytes, the "Read me" terms as Mosaic_PCB604_REV_B's DF40C(2.0)-24DS:
  personal, non-commercial, no redistribution or modification without Hirose's permission) in
  `pcb/sensors_common/models/Hirose_DF40C-24DP-0.4V.step` (not in git; `pcb/sensors_common/models/INDEX.md`). Placed in S4b.
- Baselines `--work g4` on all five: readback 0; DRC as at S3c (S206_32FPS 4 dangling vias, S206_8FPS 3, S304_18FPS 1,
  S304_9FPS 7, S304_Nano_27FPS 74).

## G4 S4a results: mask and silk on all five boards (2026-12-03, stop S4a)

Lean method (the user's 1a): six drafters (S206_8FPS split mask / silk), one reviewer per board, fixers; all Opus.
Reports `pcb/<board>/reviews/step7_draft_*.md`, `step7_review1_*.md`, `step7_fix_*.md`; builds `--work s4a`; review pages
`output/<board folder>/pcb review/index.html` (the layers "F.Mask + F.SilkS", "B.Mask + B.SilkS", "B side"; drawn openings / silk moved
by the fab's shift in the outline view).

**The opening's edge**: every board's openings carry a thin light rim (the mask's sloped edge, mask-coloured on its
inner part); the drafters took the edge at the rim's inner side (S304_Nano_27FPS: the 50 % saturation point, Nano_PCB5070_REV_8's rule), so
the expansions came out 0.3-0.5 smaller than the G4 surveys' (which counted the rim as open); the reviewers confirmed it
(S206_8FPS: inner side 2.43, outer 3.03). **Land expansions** (board default `mask_expansion` + part values):

| Board | Default | Own values | Windows (mask graphics) | Silk (Compact_PN_297_REV_2) | Review wrong (fixed) | DRC s4a |
|---|---|---|---|---|---|---|
| S206_32FPS | 2.6 | P3 [1.45, 3.25], J1 [3.0, 1.6] (tabs 2.8), U2 -1.6 / pad -2.1, TH 2.9, U3 / H 0 | F one window to the outline (7 vias open); no B window | 14 designators ADDED (3a; Compact_PN_297_REV_2's class 13.0 / 12.5 / 3.1), "PCB2433", "REV" + "3", the bar, U2 dot | 1 + 3 doubtful (4) | 231: 199 bridge, 14 + 14 text, 4 dangling |
| S206_8FPS | 2.4 | P3 [1.45, 2.8], TP1 3.15, R2 / R3 / U2 / U5 0 | F one window with 5 masked islands (holes), 5 band vias open; B R3 / R2 / U2; the potting: land openings only (4a) | 22 designators (15.5 / 3.85), "PCB1830", "REV 2", "206", U3 / U4 dots | 2 (2) | 224: 199 bridge, 22 text, H1 annular, 2 stubs |
| S304_18FPS | 3.1 | P3 2.6, U2 0.7, TP18 / H1 / H3 / U3 0; H3 its own printed opening (circle d 87.9, pad -1.0) | F one window to the outline (6 vias, H1-H3, the die inside); no B window | 16 designators (12.08 / 3.02), "PCB2436", "REV" + "3", U2 dot | 2 (2; TP18 moved to its design place) | 232: 199 bridge, 16 + 16 text, V057 |
| S304_9FPS | 1.9 | P3 [1.0, 2.3], TP1 2.4, U2 / X1 / C11 / R1 0 | F one window (its islands join edge blocks: no holes), 6 vias open; B U2, the potting circle (r 115.5) | 20 designators (16.75 / 16.0 / 4.0; TP1 a doubtful blob), "PCB1887", "REV 3", "QVGA", U3 dot | 2 (2) | 226: 199 bridge, 20 text, H1 annular, 6 L-array clearance |
| S304_Nano_27FPS | 1.82 (arrays) | 0402 2.28, R1 2.19, P3 1.44, TH 2.35, H3-H5 / U3 0; `mask_via_trim` B 7.56 (as Nano_PCB5070_REV_8) | F the bond-land window (die on); no B window; all vias tented | 12 designators (21.0 / 5.25; C4 its own 18.9 / 4.72), "PCB5103", "REV1", "QVGA" | 2 (2) | 287: 71 clearance + 3 islands, 199 bridge, 14 text |

Fab marks on B.Fab on every board (UL -- S206_8FPS's traced on B.Mask@Parts, hidden by the scorch on B.Mask --, JK1, the
triangle, 94V-0, the date codes; S304_Nano_27FPS "XY-M4"). The 199 solder_mask_bridge items are KiCad's cap (all from the
windows, step 8 as Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D); the text items are the designators under KiCad's default minimums (step 8).

**Orchestrator's decisions** (no user question): S304_Nano_27FPS's openings trimmed round tented vias as Nano_PCB5070_REV_8 (the same fab;
the user's choice on Nano_PCB5070_REV_8), radius measured 7.56 (Nano_PCB5070_REV_8's 8.7 would cut lands the photo does not); S206_32FPS's R2 comb as four
openings (the photo's webs; the survey's strip was a proposal, not an answer); S206_32FPS's F mask ~1.9 left at TH1 /
TH2 not recorded as a fab shift (as S206_8FPS, whose TH openings sit ~1 off while its window edges sit on the copper;
not at 1x); maskcheck dark classes for bare olive laminate set per photo only where they leave masked areas alone
(S206_8FPS F, S206_32FPS B, S304_18FPS F, S304_9FPS F; rejected on S206_8FPS B: +9300 mil^2 WHITE); the shared land types
keep no mask value (each board: its default + part values).

**Known differences** (on the review pages; not changed): S304_18FPS L1-L3's openings sit ~1 inward of their lands (one
value per type leaves the trace ends ~2.6 long; perhaps the shared land type's length at the trace end, step 3), U2's and
P3's openings printed 0.9-1.9 lower than the board's shift (the fab's artwork), the F window's two chamfers 1.2; S304_9FPS
P3's openings off-centre in x (left row ~0.9: ends ~0.6 short / long), the potting circle's lower-left spread, U2's
window corner rounded off at a via; S206_32FPS J1's openings off-centre 1.1-1.7, R2 / R3's ends 0.5-0.75 short;
S206_8FPS the MP tabs' outer sides ~1.2 wider, TH1 / TH2's F openings ~1 off, square window corners (photo r 1-3);
S304_Nano_27FPS the original clips its silk round tented vias (a step-9 fab note); KiCad's stroke font vs the original's
bolder glyphs everywhere.

**Tools (2026-12-03)**: graphics `poly` with `holes:`; `maskcheck.py` dark class (`dark: {hmax, smax, vmax}`); parts'
`mask` / `mask_pads` `[x, y]` along the pad's own axes (drawn as mask polygons `mask xy REF.NUM`); `mask_via_trim`'s
library copy matches a trimmed pad by number and place (P3's four MP tabs share a number; Nano_PCB5070_REV_8 rebuilt unchanged); selftest
M3 / R2 / R3.

## G4 S4b, step 8a: rules, exclusions, teardrop flags (orchestrator, 2026-12-03)

The user's 6a bundle, from the drawn minimums measured on copies of the s4a builds (scratchpad `sensors/drc_min.py`:
kicad-cli DRC with wide test limits; `edge_min.py`: copper to the outline from the readback, as KiCad measures it, to the
edge line's centre); values rounded down (edge 0.1, hole-to-hole 0.5, text 0.5 / 0.1). `board.yaml rules`:

| Board | Clearance | Edge (drawn) | Hole-to-hole (drawn) | Hole clearance | Text h / t (drawn) | Own rules, exclusions |
|---|---|---|---|---|---|---|
| S206_32FPS | 3.94 (net class too) | 21.4 (21.44 pour corners) | 13.5 (13.91) | 7.5 (In2 CAM_VCC2 past V024 5.62: 8b) | 12.5 / 3.0 (13.0 / 3.10) | EXF01-04 the dangling vias V023 / V044 / V054 / V056 |
| S206_8FPS | 3.94 | 14.2 (14.27) | 17.5 (17.84) | 7.5 (3 In2 tracks 6.55-7.25: 8b) | 15.0 / 3.4 (15.5 / 3.40) | `rules/step8.yaml ring_H1` 2.5 (2.60); EX01 kept |
| S304_18FPS | 3.94 | 19.5 (19.55) | 14.5 (14.63) | 7.5 (3 In2 tracks 6.77-7.12: 8b) | 12.0 / 2.8 (12.08 / 2.85) | EXF01 V057 (U3_4's dead end) |
| S304_9FPS | 3.94 | 9.6 (9.63) | 15.5 (15.68) | 7.5 (2 In2 tracks 6.00 / 6.60: 8b) | 16.5 / 3.9 (16.75 / 4.0) | `ring_H1` 2.4 (2.45) |
| S304_Nano_27FPS | 3.94 + `clear_U3_lands` 3.8 (U3's lands and fan traces, not zones) | 7.8 (7.87: KiCad's default had clipped one pour corner) | 12.0 (12.18) | **6.3 provisional**: the faithful outer copper itself comes to 6.38-7.47 from holes (F.Cu CAM_DATA5 past V011, the fan's vias, P3.MP, ARESET_N); the In1 FLAG+ run (5.60-6.60, supposed) moves in 8b; the rule = the outer minimum after 8b | 18.5 / 4.2 (18.9 / 4.23) | EXF01-03 the no-net islands ZB06-ZB08 |

- `mask_windows_allow_bridges: true` on all five (as Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D): the 199 solder_mask_bridge items (KiCad's cap) gone; the land
  openings and the `mask xy` polygons stay checked. Left: 5 at P3.9's trimmed opening on S304_Nano_27FPS (all DATA0 items:
  the trim radius 7.56 is inside the round ring 7.9; the ring flats of 8b should clear it).
- **Teardrop flags into the land types** (`teardrops: false`, the per-pad entries removed): `SENSOR_18P_P0.229_S206_32FPS`
  (13), `SENSOR_18P_P0.233_S206_8FPS` (13), `SENSOR_23P_P0.24_S304_18FPS` (20), `SENSOR_23P_P0.24_S304_9FPS` (23), `ARRAY0804_8P_L23`
  (48, both 304 boards), S304_18FPS's `MH_PTH_43_61` (2). Stay per pad: the 0402 / cap-link classes, TP2 / TP17
  (`TP_D18.3` also carries flared TPs), S304_Nano_27FPS's U3 (funnel class with 1 / 18 / 20 false) and P3 (9 of its lands:
  8b checks the rest).
- **Result** (builds `--work o8a`): readback 0 on all five; pours unchanged (S304_Nano_27FPS's two corners +3.9 mil^2 at the
  7.8 edge); the teardrops follow the new clearance in four spots (8b checks each on the photo: S206_8FPS one via
  teardrop now drawn at (238.7, 363.8); S304_Nano_27FPS one B.Cu via teardrop gone at (320.6, 231.5) and U3's eight funnel
  teardrops 5.4 mil^2 narrower each; S206_32FPS In2 +3.4). DRC: S206_32FPS 1 (hole clearance), S206_8FPS 5 (3 hole
  clearance, the 2 stubs), S304_18FPS 3, S304_9FPS 2 (hole clearance), S304_Nano_27FPS 97 (90 clearance: 75 at 30 vias'
  rings, 15 track-land; 2 hole clearance: In1 FLAG+; 5 mask bridges at P3.9); 0 unconnected; the exclusions listed as
  decided.
- **8b plan** (the user's 1a, lean): one small drafter per board (S206_32FPS `d8s206f`, S206_8FPS `d8s206h`, S304_18FPS
  `d8s304f`, S304_9FPS `d8s304h`: the supposed inner tracks moved for 7.5, TH1 / TH2 inner pads where an inner FLAG track
  leaves (Compact_Pro_PN_714_REV_D's `TH_PTH_41_61_IN2`), S206_8FPS lands 13 / 15, the teardrop changes); S304_Nano_27FPS two (west `d8w27` x < 450:
  the die fan's ring flats, L3 / C4 / U1, U3's funnels; east `d8e27`: the P3 field's ring flats, P3's lands, the In1
  FLAG+ run, the inner pads of V035 / V037 / V047 / V049, P3.9's mask items): ring flats exactly as Nano_PCB5070_REV_8 (the user's 5b);
  one 3D-model drafter `m8s` for all five; then one reviewer per board, fixers.

## G4 S4b results: DRC to zero, 3D models on all five boards (2026-12-03, stop S4b)

Lean method (the user's 1a): 8a by the orchestrator ("G4 S4b, step 8a"), then one small drafter per board (S304_Nano_27FPS
two, split at x 450) and one 3D-model drafter for all five, one reviewer per board, fixers; all Opus. Reports
`pcb/<board>/reviews/step8_draft_*.md`, `step8_review1_*.md`, `step8_fix_*.md`, `pcb/S304_9FPS/reviews/step8_review2_rr8.md`
(re-review of two fixes), `pcb/sensors_common/reviews/step8_3d_models_draft_m8s.md`. **Every board: DRC 0 violations, 0
unconnected**, only the decided exclusions (shared builds `output/<board folder>/`, 2026-12-03).

| Board | 8b (drafter) | Review (wrong / doubtful -> done) | Excluded |
|---|---|---|---|
| S206_32FPS | d8s206f: the supposed In2 CAM_VCC2 and CAM_VCC14 runs re-routed (the old corridor 0.14 too narrow; hole clearance now >= 8.21); TH1 / TH2 In1 pads | r8s206f 1 / 0: W1 the In2 CAM_VCC16 run V010 -> V027 on the vias' centres (its teardrops were detached), applied | EXF01-04 dangling vias |
| S206_8FPS | d8s206h: In2 FLAG+ / CAM_DATA0 moved (8.01-8.57); **lands 13 / 15 at their photo length** in the die type (x 311.4 / 310.6), the stubs gone (EX01 wording updated); TH In2 pads; V026 `teardrop: false` | r8s206h 0 / 0 | EX01 (U5.15) |
| S304_18FPS | d8s304f: In2 DATA1 / DATA2 either side of V030 (8.17), the +2V8 bus x 55 -> 56 (8.12); TH1 In1 / TH2 In2 pads (a variant type) | r8s304f 0 / 0 | EXF01 V057 |
| S304_9FPS | d8s304h: In2 DATA1 / +2V8 moved (8.46 / 8.60); TH inner pads | r8s304h 0 / 1: D1 the supposed FLAG- run contradicted the X-ray -> fixer f8s304h re-traced it on the **raw X-ray** as In1 TJ004 (TH1 due east along the plane's channel at y ~551.5); re-review rr8: the exit confirmed, the rest supposed (notes say so) | -- |
| S304_Nano_27FPS | d8w27 / d8e27: **ring flats exactly as Nano_PCB5070_REV_8** (the user's 5b) on 49 via layers (`dia_layers` + pad zones `zones/rings_w|e.yaml` + their rules `rules/rings_w|e.yaml`); the array lands at their photo size (10.0 x 21.55; mask expansion 1.82 -> 2.0 so the openings stay); P3-field B.Cu tracks onto the photo (<= 0.65); the In1 FLAG+ run moved (>= 7.6 from holes); smaller supposed inner pads (V029 / V030 / V035 / V037 In2, V047 / V049 In1); TH In1 pads; P3.9's mask items gone | r8s27 1 / 2: W1 the 0402 caps C1 / C2 / C5-C7 as C4 (21.9 across) -> rr8 W1: square corners for those five (`SMD0402_P36_N`; round ones pulled the pour off the photo), C4 keeps its roundrect type; D2 F flats within the mask's noise (kept); D1 the die model (a question) | EXF01-03 the no-net islands |

- **Orchestrator's decisions** (no user question): S304_Nano_27FPS's **hole clearance 6.3, not 7.5**: the original's own
  outer copper comes to 6.38 (F.Cu CAM_DATA5 past V011's hole, as the photo shows); all inner copper >= 7.6;
  `clear_P3MP_ARESET_N` 3.8 (P3's bottom-left tab vs the ARESET_N run: the photo 3.68-4.00, mean 3.80: the original's
  own, as Compact_PN_297_REV_2's VCW005); min via 9.9 / annular 1.9 (V011's F.Cu flat d 10.0, the original's); S206_8FPS V026 `teardrop:
  false` (KiCad fitted an F.Cu flare the photo does not show once the clearance was 0.1 mm; one setting per via, so its
  B.Cu flare went too: a known difference; a zone-type rule does not reach KiCad's teardrop fill, tested).
- **3D models** (m8s; reviews: every body on its lands, the right side, pin 1 right): the dies the user's own models --
  S206_32FPS the 18-wire 0.233 mm die placed as on Compact_PN_297_REV_2 (stitch drift +-1.26: Compact_PN_297_REV_2's planned variant fits this board too),
  S206_8FPS the same model as is, the three 304 boards Compact_Pro_PN_714_REV_D's 23-wire 0.24 mm die (stitches on the lands; S304_Nano_27FPS's
  die sits ~8 mil left of the photo's: the user's question); the user's shutter on TH1 (pin 1 FLAG-) on all five; P3
  **Hirose's DF40C-24DP STEP unchanged** (its internal part name says "30DP"; 24 contacts, the catalog size; one grey
  solid: a coloured copy as Mosaic_PCB604_REV_B's needs the user's say, Hirose's terms); the arrays Mosaic_PCB604_REV_B's Taiyo Yuden BK20104 (Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8's part
  in the same role) or KiCad's scaled array, the rest KiCad's exact / closest. Copies in `pcb/sensors_common/models/`
  (not in git; `INDEX.md`).
- **Inputs, the user's request (2026-12-03)**: the X-ray's **raw detector frame** (`X/<id>_origin.raw`, not the
  scanner's processed PNG) as a photo layer `XRayRaw` on every board (`tools/sensor_inputs.py <board> raw`: one global
  linear stretch over the board, no CLAHE; warped with the X-ray's registration); `inputs.yaml kicad_layer_photo`
  maps In1.Cu / In2.Cu to it, so KiCad shows "Photo In1.Cu (XRayRaw)" / "Photo In2.Cu (XRayRaw)" (User.2 / User.3,
  presets "Photo In1.Cu" / "Photo In2.Cu") and the review pages show it on In1 / In2; `view.py` overlays the inner
  layers on it. Tools: `kicad_photos.py` and `review_html.py` take an inner layer's photo from that mapping (the camera boards
  unchanged: they have inner photos).
- **Tool finding** (d8s304h, for G5): KiCad 10 saves plated pads on every copper layer with "remove unused layers", so an
  outer-only TH pad already had an inner pad in the saved board and the Gerbers wherever an inner track ended in it;
  the readback is taken before kicad-cli saves, so `view.py` / `innercheck.py` did not see those pads. The explicit
  inner pads of 8b make the decisions match; G5 checks the other boards' PTH pads (and the camera boards') against their Gerbers.
- **Known differences** (zoom-level, not changed): S206_8FPS V026's B.Cu flare; S304_Nano_27FPS U3's funnels ~0.5 mil^2
  narrower at 0.1 mm, V009's B.Cu via teardrop not placed by KiCad, DATA6 0.5 short of the photo gap to P3.23, P3's
  lands square (the photo's corners read like the other square lands), C1 ~0.3 per side narrower than 21.9; S304_9FPS's
  X-ray is slightly oblique (component-side gaps ~5-6 mil right: x read from it may be 3-4 off).

### Your review in KiCad (the five sensor boards, stop S4b)

- **Opening**: `output/<board folder>/<board>.kicad_pro` in KiCad 10 (S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS, S304_Nano_27FPS).
  Close KiCad before the agent rebuilds (`output/` is regenerated; an open KiCad writes its old project settings over the
  new ones). Tell the agent what to change, or which edits you made in KiCad, so they move into the decision files. The
  review pages `output/<board folder>/pcb review/index.html` take comments at points ("Copy all comments (JSON)").
- **Photos**: locked images on user layers, in board coordinates: "Photo F.Cu" (User.1), "Photo In1.Cu (XRayRaw)" /
  "Photo In2.Cu (XRayRaw)" (User.2 / 3: the raw X-ray, the same image on both), "Photo B.Cu" (User.6), "Photo F.Mask" /
  "Photo B.Mask" (User.7 / 8), "Photo F.Silk" (User.11). Appearance -> Presets (Ctrl+Tab): "Layer <layer>" alone, "Photo
  <layer>" with its photo, "Board, no photos". View -> Flip Board for the component side (B: the parts are on Compact_PN_297_REV_2).
- **Inspect -> Design Rules Checker** (tick "Refill all zones" and "Report all errors for each track"): 0 errors, 0
  warnings, 0 unconnected; "Show exclusions" lists the decided ones (S206_32FPS 4 dangling vias, S206_8FPS EX01,
  S304_18FPS V057, S304_Nano_27FPS its 3 islands).
- **Board Setup -> Design Rules**: clearance 0.1 mm, edge / hole-to-hole / hole clearance / text as "G4 S4b, step 8a";
  custom rules: the pour / plane rules (step 6), `ring_H1` (half boards), `clear_U3_lands` / `clear_P3MP_ARESET_N` and
  the ring-flat rules (S304_Nano_27FPS).
- **Worth a look**: each copper layer alone with its photo (In1 / In2 over the raw X-ray: the supposed inner routes);
  S304_Nano_27FPS's B.Cu / F.Cu ring flats (the pad zones `PZB_*` / `PZF_*`) in the die fan and the P3 field; S206_8FPS's
  lands 13 / 15; F.Mask / B.Mask and the silk (step 7); View -> 3D Viewer (the dies, the shutter, P3).

### G5 method surveys (2026-12-03; to the user on the answered page, removed 2026-12-13)

The user said "continue" after stop S4b (no KiCad comments; the two S4b questions carried to the G5 page as 7 and 8).
The fabs' 4-layer limits were read 2026-12-03 (`jlcpcb.com/capabilities/pcb-capabilities`,
`pcbway.com/capabilities.html`; the table in each probe file's `source`): as Compact_Pro_PN_714_REV_D's 6-layer reading except JLCPCB's HASL is
allowed on 4 layers, JLCPCB's 0.1 / 0.2 mm via only on boards <= 1.0 mm with ENIG / OSP, PCBWay's inner hole-to-copper
7 mil on 4 layers (8 on 6), PCBWay 4-layer boards >= 0.6 mm normal. Survey / probe agents g5m206 (S206_32FPS + S206_8FPS),
g5m304 (S304_18FPS + S304_9FPS), g5m27 (S304_Nano_27FPS), Opus: reports `pcb/sensors_common/reviews/g5_method_survey_*.md`,
probe variant files `pcb/<board>/decisions/variants/jlcpcb.yaml` / `pcbway.yaml` (global entries with the earlier answers
applied; no per-item fixes), crops `work/<board>/views/g5m/`.

- **Materials**: the S206 pair green mask both faces, the three 304 boards blue; white silk on the component side only;
  ENIG (the bond lands pale gold; the part lands silver = solder from the removed parts, as Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8); copper weights not
  readable. Title blocks "PCB2433 REV3", "PCB1830 REV2", "PCB2436 REV 3", "PCB1887 REV 3", "PCB5103 REV1".
- **Thickness**: not measurable from the inputs (no edge view; the X-ray parallax needs the unknown beam angle:
  S304_Nano_27FPS's poses give 1.05-3.84 mm). The via holes (0.152 mm on S206_32FPS / S304_Nano_27FPS, 0.155 S304_9FPS, 0.175 /
  0.218 S304_18FPS, 0.201 S206_8FPS) are 10.5 / 10.3 / 9.1 / 8.0 : 1 at 1.6 mm (PCBWay high / high / medium / normal);
  at <= 1.2 mm all normal. Nano_PCB5070_REV_8 (S304_Nano_27FPS's fab) is 0.8 mm. The user's question 2.
- **Probe DRC at 4 / 4** (faithful builds 0 / 0 on all five): S206_32FPS JLCPCB 23 / PCBWay 21, S206_8FPS 16 / 13,
  S304_18FPS 26 / 22, S304_9FPS 9 / 6, S304_Nano_27FPS 175 / 180 (its 0.09 mm fan tracks widened to 4: 37 nudges of
  0.03-0.53; 17 outer pairs 6.15-7.85 from a via hole under JLCPCB's 0.2 mm; 30 via layers' rings at the flats 2.0-3.95
  under PCBWay's 4; the bond lands 3.82 apart). Pour lost at the 4-mil zone minimum ~3,900-4,700 mil^2 per board (most
  restorable by 2a); S304_Nano_27FPS's In1 band 6,465 mil^2 on a 2.2-mil web. Plated-hole inner pads: the inner Gerbers
  equal the design at every plated hole on all five (the S4b tool finding; the camera boards' step-9 gerbchecks had found them
  equal too).
- **Tool finding (g5m27), fixed by the orchestrator (commit f3dff0d)**: KiCad 10 keeps an unplated pad's copper on
  every copper layer (saved "*.Cu"; "remove unused layers" is saved for plated pads only; a custom-padstack NPTH pad
  is not plotted at all, tested in `work/sensors/g5m/orch/npth_test.py`), so S304_Nano_27FPS's H3-H5 lands were also
  discs on In1 / In2 up to the hole wall (Gerbers only; the pre-save readback could not see them). Now drawn as KiCad's
  library does (`MountingHole_*_Pad_TopOnly`): the hole an unplated pad of the drill's size, the lands SMD pads of the
  same number on F.Cu / B.Cu; rules `own_hole_H345` and `plane_H3/H4/H5_hole_In1` (In1's plane keeps its edge at the
  land radius); `kicad_build.py` refuses an unplated pad with copper on some layers only; draw.py's readback counts
  KiCad's unnumbered NPTH pad with its lands. Build o5h: readback 0, DRC 0 / 0, all four copper Gerbers = the design.
  No other board has unplated copper lands.
- **Also fixed**: S304_9FPS's TH land types `teardrops: false` as S304_18FPS's (KiCad had fitted ~199 mil^2 In1
  teardrops at TH1 / TH2 on the supposed tracks).
- **New kinds for the user** (the rest takes the earlier answers: Compact_Pro_PN_714_REV_D's 1a-14c, Compact_PN_297_REV_2's q1a-q5a, Nano_PCB5070_REV_8's nudges / trims / webs):
  the 206 dies' bond lands below 4 (3.84 / 3.46), PCBWay's ring at S304_Nano_27FPS's flats, mask slivers where the original
  has one opening, the unidentified U4 / X1 in the BOM; plus the thickness, the method and the two S4b questions.
  Settled on the page without a question: S304_Nano_27FPS's JLCPCB via-hole distances nudged (Nano_PCB5070_REV_8's "nudge all"), S304_18FPS
  H2's plated ring grown in the PCBWay set and the half boards' H1 rings in both (S1a 2a / Compact_Pro_PN_714_REV_D's 10a), S304_Nano_27FPS's bond
  lands narrowed 5.63 -> 5.43 and P3's tab trimmed (Compact_PN_297_REV_2's q1a).
- Notes: KiCad applies the LAST matching custom rule: a fab rule that also matches zones replaces a larger faithful
  zone rule (g5m304's first JLCPCB plated-hole rule grew In1 to 11.81 round TH1 / TH2 / H2; it now leaves zones out);
  `gerber.py` needs `fab.yaml`'s origin (the surveys used a wrapper with KiCad's page origin); S304_18FPS's V067 has no
  net (IPC-D-356 lists it so).

### G5 method: the user's answers (2026-12-03, answered page, removed 2026-12-13)

"1: a, 2: b, 3: a, 4: a, 5: a, 6: a -- u4 74AHC1G32GW. for s206 lets use same parts as s304 for now, 7: b, 8: a --
place current model(sensor) as on real photos":

1. **a, as Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D**: faithful + JLCPCB + PCBWay at 4 / 4 mil, four finishes each (ENIG / leaded HASL / lead-free HASL /
   OSP); variant drafters on their own part files (both fabs at once), no reviewer agents; `fab.yaml` per board,
   `fab.py`, `gerbcheck.py`, three review pages per board; stop S5.
2. **b, 1.0 mm on all five** (applied: each `board.yaml` `thickness` 1.0mm + a nominal symmetric 4-layer stack
   0.035 / 0.21 / 0.0175 / 0.475 / 0.0175 / 0.21 / 0.035 mm, mask green (S206 pair) / blue (304 boards), white silk,
   ENIG). Every via of the five boards is then in PCBWay's normal class (thickness : hole <= 6.6); JLCPCB unchanged.
3. **a, as Compact_PN_297_REV_2**: bond lands kept where they meet the fabs' minimum; only S206_8FPS's (3.46 = 0.088 mm) widened to 4 in
   the fab sets.
4. **a**: S304_Nano_27FPS's ring flats grown to a 4-mil via ring in the PCBWay set (Compact_Pro_PN_714_REV_D's 9a medium class): the neighbours
   nudged, P3's lands trimmed where needed.
5. **a**: the mask slivers where the original has one opening (S304_18FPS R5.2 | TP1.1; S304_9FPS the potting circle |
   L1.3 / L1.4, C4.1 | R2.6) merged into one opening in the fab sets.
6. **a** with the user's note: **U4 = 74AHC1G32GW** (the "AG" SC-70-5) on S206_8FPS and S304_9FPS (applied in
   `parts/bottom.yaml`); "for s206 lets use same parts as s304 for now": S206_8FPS's parts take S304_9FPS's entries (X1
   the same "oscillator 2.5 x 2.0 mm, 4 pads (to be supplied: frequency not read)" on both); in the BOM by package and
   marking where no part number is known.
7. **b**: a coloured local copy of Hirose's DF40C-24DP STEP for P3 (as Mosaic_PCB604_REV_B's J3: black housing, gold contacts; not in
   git), on all five boards.
8. **a** with the user's note "place current model (sensor) as on real photos": the user's die model kept, its die body
   placed where the photo's die is (S304_Nano_27FPS: ~8 mil right of the stitch-centred placement); the same rule for the
   other boards' die models where a photo shows the die or its outline.

## G5 results: fab outputs on all five boards (2026-12-03, stop S5)

The user's method 1a (as Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D): three sets per board, **faithful** (the design as decided, spec sheet), **JLCPCB** and
**PCBWay** at 4 / 4 mil (`decisions/variants/<fab>.yaml` + part files `<fab>.<part>.yaml`), each in four finishes
(ENIG / leaded HASL / lead-free HASL / OSP): 12 zips per board (Gerber X2 + job file, Excellon PTH / NPTH + drill map,
IPC-D-356, fab notes, drawing PDF), assembly files (position + BOM; JLCPCB's CPL / BOM in its set) and a STEP per set
in `output/<board folder>/fab/<set>/`. Stack-up 1.0 mm (the user's 2b) on all five. Eleven variant drafters (Opus, own part
files, both fabs each, no reviewer agents), the 3D agent m9s, the fab.yaml writer f9s; reports
`pcb/<board>/reviews/step9_variants_*.md`, `pcb/sensors_common/reviews/step9_3d_models_m9s.md`, `step9_fab_yaml_f9s.md`.

| Board | Drafters | The fab sets' main changes | Builds (shared) | Fab files |
|---|---|---|---|---|
| S206_32FPS | v9sft (tracks / mask), v9sfz (pours) | 3 fan nudges 0.05-0.23; JLCPCB TK007 (In2) 7.90 from two via holes with a 0.8-mil jog; V023 - P3.14 joint 4.0; R2.5's opening (JLCPCB 13a); 7 of 8 cut-off pour pieces back (lost 4,018 -> 767 mil^2), 9 same-net loop necks 3.7 by documented rules; V002's F.Cu spoke lost at the 4-mil minimum (V002 joined on B / In1) | faithful / JLCPCB / PCBWay: readback 0, DRC 0 / 0 (4 excluded) | 13 placements, 7 BOM lines; gerbcheck equal (65 drills) |
| S206_8FPS | v9sht, v9shz | U5's 18 bond lands 3.46 -> 4.0 (the user's 3a); 4 fan nudges; JLCPCB In2 TK001 / TK009 / TK010 7.91; H1 pad d 78.9 (opening kept 68.9); 48 JLCPCB openings (one value per land type); pours: lost 4,288 -> 415 mil^2 (1,599 mil^2 new B.Cu where neighbours were eased) | readback 0, DRC 0 / 0 (EX01) | 22 placements, 11 BOM lines (U4 74AHC1G32GW, X1 to be supplied); gerbcheck equal (53 drills) |
| S304_18FPS | v9pt (tracks, both 304), v9pzf, v9pm (mask, both 304) | 13 gaps nudged to 4.03; JLCPCB In2 TK001 / TK007 / TK008 off H1 / V021 / V030; PCBWay H2 land 81.87 (ring 8.03, opening kept); pours: lost 4,743 -> 546 mil^2, the three pours' right side 1.75 out (the pieces beside V011 back); P3 webs 3.30 -> 4.06 / 4.56, 21 JLCPCB openings; **5a** R5.2 / TP1.1 merged (GMBV1 / GMBV2) | readback 0, DRC 0 / 0 (EXF01) | 16 placements, 8 BOM lines; gerbcheck equal (72 drills) |
| S304_9FPS | v9pt, v9pzh, v9pm | 5 gap nudges; JLCPCB TK004 11.84 from TH2, TK014 7.90 from V043; H1 ring d 70.97 / 75.16 (opening kept 67.8); pours: lost 3,882 -> 442 mil^2 (the In1 piece kept by the raw X-ray's bridge); 12 JLCPCB openings; **5a** potting circle / L1.3-L1.4 and C4.1 / R2.6 merged (GMBV1-GMBV4) | faithful / JLCPCB / PCBWay: readback 0, DRC 0 / 0 | 21 placements, 11 BOM lines (U4 74AHC1G32GW, X1 to be supplied); gerbcheck equal (72 drills) |
| S304_Nano_27FPS | v9zw (west tracks / flats), v9ze (east), v9zz (pours / mask) | U3's 23 bond lands 5.63 -> 5.43 (gaps 4.02; `clear_U3_lands` dropped); 25 + east nudges, the F.Cu fan with 22.5-degree chamfers where 45 cannot keep 4; JLCPCB via-hole distances 7.89+ (TF004 1.75); **PCBWay 4a**: 30 via layers grown to a 4-mil ring (pads 14.0-14.05), neighbours nudged, P3.12 cut back, chamfers on P3.7 / 9 / 16 / 19 (P3's MP tabs cannot be trimmed: the `pads` field takes the first pad of a number; tracks nudged instead); ring-flat rules raised to 4 one by one; In1 band (6,465 mil^2) kept; P3 webs 4.55 (PCBWay, blue), 39 JLCPCB openings | readback 0, DRC 0 / 0 (3 islands) | 12 placements, 7 BOM lines; gerbcheck equal (67 drills) |

- **gerbcheck** (gerbonara): on every finished set every copper layer, both masks / silks and the outline equal their
  design (0.0 mil^2 after edge slivers < 0.75), every drill hit matches (largest offset 0.027 mil), no paste on the
  bond / test / bare lands. Review pages `output/<board folder>/pcb review/`, `output/<board folder>/jlcpcb/pcb review/`,
  `output/<board folder>/pcbway/pcb review/` (comments kept per page).
- **3D (m9s; the user's 7b / 8a)**: P3 = `Hirose_DF40C-24DP-0.4V_coloured.step` (colours only, local, not in git) on
  all five; the die models placed on the photos' dies: S304_Nano_27FPS +6.0 / +0.7 mil and 1.17 deg (its model's wires
  then end on the neighbouring land: the user's choice; a model variant with the pads shifted would fix it), S304_18FPS
  -2.41 mil; S206_32FPS / S304_9FPS within 0.35 mil and S206_8FPS 1.6-1.8 (under the 2-mil rule): kept.
- **Tool changes**: unplated holes with outer lands as hole pad + SMD lands (f3dff0d); `variants.py` adds a NEW board
  graphic for a `graphics` entry with a new id + layer / kind (the 5a merges), and a variant pad's moved `at`
  refreshes the pad positions; `gerbcheck.py` uses the board's own copper layers; `gerber.drills` reads routed slots
  (S206_32FPS's oval TH hole).
- **Found, for the user's review (faithful design, not changed)**: a neighbour's relief keep-out pinches a pour spoke
  the photo shows wider: S206_32FPS V002's F.Cu spoke 1.6 (photo ~7), S304_18FPS C6.2's S spoke 3.2 (photo ~6; C1.2's N
  similar). `board.yaml relief_spokes_cross` (Compact_PN_297_REV_2's option) was tested on the S206 pair and not adopted (it adds more
  copper off the photo than it restores). **Fixed 2026-12-10** (the user: "fix it"; agent sp1, report
  `pcb/sensors_common/reviews/spokes_fix_sp1.md`): a per-join `cross` field (listed spokes, with their rounded roots, are
  exempt from the other reliefs' keep-outs on that layer): V002 E 3.4 -> 5.5, C6.2 S 3.2 -> 5.3, C1.2 N 3.4 -> 5.6
  (the "1.6" was the piece the fab sets had lost; there the joints are back at full width, S304_18FPS's jlc_cw_C62 /
  pw_cw_C62 exceptions retired). Round 2 after the user's crop review ("vias cut in half", "pad has to be
  symmetrical"): view.py `--fill` painted pour / pads in different colours and never filled via pads (the rings were
  whole in the Gerbers); now one colour for all copper; the real difference was the cap column's pocket corners and
  spoke roots, round (r ~3) on the photo and drawn square: `round: 3` on S304_18FPS JB14-JB19, `cross` on the three
  hourglass links. Review spr: `pcb/sensors_common/reviews/spokes_review_spr.md`.
- **Known**: S304_18FPS V067 has no net (the IPC-D-356 lists it so); the drafters' fab-set judgement calls are in their
  reports (S206_8FPS's per-type 13a shrink, S304_18FPS's right-side move, S206_8FPS's eased pours).

## After S5: X-ray renders and the user's inner tracks (2026-12-03)

The user: "i want to adjust inner traces so i want to draw them to you somehow" and "vias area where there is no
copper (but there is a trace) are very dark on raw renderers, how can we render raws so that no info is lost". Then
"research and discuss", and the answers: all four renders, drawing "maybe a" (KiCad tracks).

- **Why the via areas were dark** (measured on all five raw frames): XRayRaw's stretch takes its black point from
  0.5 % of an Otsu "bright" mask, which leaves out the board's darkest real pixels (via holes, anti-pad halos,
  copper-free areas): 2.5-3.6 % of each board's pixels (S304_18FPS 12.4 %) were crushed to black, up to ~5,500 counts
  (36-65 x the pixel noise) below the black point. Its white point is 65535, which only the frame's corners outside
  the board reach (the board tops out at ~60,000-64,500), so 112-165 of the 255 grey levels were used. The data fits
  8 bits: the board spans ~12,000 counts and the pixel noise is 91-155 counts.
- **Renders** (`tools/sensor_inputs.py raw`, all kept; photo layers in inputs.yaml):
  1 XRayRaw (as before, JPEG); 2 **XRayEq**: black / white from the pixels inside the board's outline, ONE global
  curve from the board's histogram, noise-limited (every 25-count bin keeps >= one grey level per 0.9 x noise; no
  step coarser than the noise: 24-108 counts per level), lossless PNG; 3 **XRayEqDetail**: 2 + the local detail
  (raw - a 6 px blur); 4 **XRayDetail**: the local detail alone (traces as lines whatever the level around them; no
  absolute level). In KiCad: render 1 on the In1 / In2 photo layers as before, 2-4 on User.12-14 (inputs.yaml
  `kicad_extra_photos`), presets "Photo In1.Cu, X-ray 2 global" etc. The review pages still show render 1.
- **Drawing (option A)**: `output/user/<B> draw/` = a copy of the shared project for the user's drawing (draw.py never
  writes there). The user routes In1 / In2 tracks in KiCad and saves; `tools/kicad_import.py <board>` compares the
  copy's inner tracks with the decisions (chains between via / pad centres; unchanged, re-routed with the same ends =
  same id, removed, new = TU001 ...) and `--write` puts them in `decisions/tracks/<layer>/user.yaml` (the user's
  decisions: docs/DRAFTING.md "Drafting tracks"). Vias, zones and outer layers are not taken from the copy (differences
  reported). Tested: the untouched copies of all five give "no track changes"; a synthetic re-route + split + new
  track on S304_9FPS gave exactly the re-route and the new track, and the written files rebuilt with readback 0.
  After an import: rebuild, innercheck, DRC; step 9 (the fab sets) is redone for that board.

### The user's inner tracks, imported (drawn 2026-12-03, imported 2026-12-04)

The user drew In1 / In2 on all five (S304_9FPS in the shared `output/sensor/S304 9FPS`, "i updated 2 s304 half accidentally so use
only those i specify"; the others in `output/user/<B> draw`): "thin wires are placed correctly IMHO. power wires/planes are
not placed (wired with previous thin wiring) since it is hard to see them on xray"; the GND planes were removed in the
copies to see the X-ray ("pls get gnd planes back"). Then, being no KiCad expert: "i believe you need to place those
wires correctly"; power nets **a** (kept thin: placeholders that join the right vias; the schematic needs only the
joins); "do".

- **Kept**: the drawings in `work/<board>/user_drawing_2026-12-03/` (the board, project, local settings); the used copies
  renamed (removed 2026-12-13); fresh `output/user/<B> draw/` made from the rebuilt boards (images at 100 %
  opacity: the user found the X-ray dark at KiCad's 60 %).
- **Imported** (`kicad_import.py --write`): S206_32FPS 5 + 6, S206_8FPS 5 + 5, S304_18FPS 3 + 1, S304_9FPS 5 + 8,
  S304_Nano_27FPS 3 + 7 entries in `tracks/In1.Cu|In2.Cu/user.yaml` (re-routed tracks keep their ids; new ones TU001 ...;
  every segment 0 / 45 / 90 as drawn). Tidied: three router leftovers of routes moved to the other layer (a 2.9 / 3.1 /
  7.8 piece left inside V044 / V054 (S206_32FPS) and V011 (S206_8FPS) on the old layer, the moved track ending off the
  via's centre; KiCad counted V011's as not joined) -> the pieces dropped, the ends taken onto the via centres (new
  importer step `tidy`). The planes were not taken from the copies: the rebuild restored them (In1 GND on all five,
  S206_32FPS's F / B GND pours too). S206_32FPS EXF04 (V056 joined on In1 only) taken out: the user's tracks join V056 on
  both inner layers; EXF02 / EXF03 notes updated.
- **Checks**: the five rebuilt: readback 0, DRC 0 / 0 (as decided); innercheck: every number joined, 0 open, 0 EXTRA
  JOIN (S206_8FPS's inferred V006 join as before).
- **Fab sets** (redone): five old JLCPCB `track_paths` entries named tracks the user re-routed (S206_8FPS TK001 / TK009
  / TK010, S304_9FPS TK014, S304_Nano_27FPS TJ003): a track_paths entry replaces the whole path, so they put the agent's old
  routes back in that fab set (a FLAG+ / CAM_VCC16 crossing and a DATA2 / DATA3 short in the first variant DRC) ->
  taken out. The importer's warning for this never fired (a patch wrote backspace bytes for `\b` in its regex): fixed.
  New nudges of the user's routes (fab copies only, the user's 1a): S206_32FPS FPA_EN TK008 / FLAG- TK010 on In2 (both
  fabs: 3.42 / 3.57 -> 4.03 at 4 mil wide); S304_9FPS MOSI TK009 (both: U3_VCC via pad 3.44 -> 4.04) and FLAG+ TJ001
  (JLCPCB: hole 7.76 -> 7.91); S304_Nano_27FPS FLAG+ TJ003 (In1, w 6, between FLAG- via V042 and the via column at x 563:
  a 45-degree jog west at y 382 / 381, holes 6.30 -> 7.92 JLCPCB / 7.05 PCBWay, V042's pad 3.94 -> 4.03). Ten variant
  builds DRC 0 / 0; fab.py 12 zips per board; gerbcheck all 15 sets equal (0.0 after edge pixels; drills match; no
  paste on the bare lands); review pages regenerated.

## Status

| Group | Steps | State |
|---|---|---|
| G1 | 1-3: inputs and frame, outline and holes, parts | method decided (pairs, 1a, 3a); steps 1-2 done (stop S1a); **step 3 done on all five (stop S1b, 2026-12-02)**: shared land types, placed, reviewed, fixed ("G1 wave 2 results"); the user's S1b answers 1a / 2a ("Stop S1b: the user's answers"); fx3c done (S206_8FPS under the potting) |
| G2 | 4: netlist (photos, the user's numbers, X-ray; layer count) | method decided (1a, 2a, 3a with notes); **step 4 done on all five (stop S2, 2026-12-02)**: vias, readings, X-ray, sense checks, nets.yaml, layer trials ("G2 results"); **the user's S2 answers applied** ("Stop S2: the user's answers") |
| G3 | 5-6: routing (outer faithful, inner supposed), pours | surveys g3m206 / g3m304 done (`pcb/sensors_common/reviews/g3_method_survey_*.md`); **method decided** ("G3 method: the user's answers": 1b leaner, 2a measure on all then discuss, 3a-8a); 5a width surveys ws1-ws3 done (`pcb/sensors_common/reviews/g3_width_survey_ws*.md`); the user's widths answers applied ("G3 widths: the user's answers"); **S3a / S3b reached 2026-12-02**; **S3c reached 2026-12-02** ("G3 S3c results": pours, planes, teardrops drafted, reviewed, fixed; DRC unconnected 0 on all five); the user's S3c answers 1a / 2a applied 2026-12-03 ("Stop S3c: the user's answers") |
| G4 | 7-8: silkscreen and mask, DRC to zero, the user's review | surveys g4m206 / g4m304 / g4m27 done (`pcb/sensors_common/reviews/g4_method_survey_*.md`, "G4 method surveys"); **method decided 2026-12-03** ("G4 method: the user's answers": 1a-4a, 5b, 6a + H1 joined on B.Cu, 7b P3 model downloaded); setup applied (fab shifts, maskcheck classes, via_tent, mask polygons with holes); **S4a reached 2026-12-03** (step 7 on all five: drafted, reviewed, fixed; "G4 S4a results"); **S4b reached 2026-12-03** (step 8: 8a rules, 8b drafts, reviews, fixes; DRC 0 / 0 on all five; 3D models; "G4 S4b results"); the user's review in KiCad |
| G5 | 9: Gerbers, drill, assembly files | surveys g5m206 / g5m304 / g5m27 ("G5 method surveys"); method decided 2026-12-03 ("G5 method: the user's answers"); **S5 reached 2026-12-03** ("G5 results": three sets x four finishes on all five boards, DRC 0 / 0, gerbcheck equal, review pages) |

## Compaction checkpoints (the user's rule; planned 2026-12-01 after the user: "we still should plan compactions etc")

Five boards run together, so one stop per group would carry five boards' agent reports in one context. Planned
instead: a stop at every step, and the big steps split (Compact_PN_297_REV_2 needed 9 stops for one board; here 9 for five
smaller ones). A stop is taken only when no agent is running.

| Stop | Group | When | For the user |
|---|---|---|---|
| S1a | G1 | Steps 1-2 done for all five: inputs registered (the numbers photos onto the sanded layer, the X-rays onto both sides; the values photos are read by eye), scale checked, frames, outlines, holes; reviewed, fixed, committed | crops of the registrations -- **reached 2026-12-02** |
| S1b | G1 | Step 3 done: parts identified and placed, reviewed, fixed, committed | review page per board (the drawing over the photos, located comments) -- **reached 2026-12-02** |
| S2 | G2 | Step 4 done: vias, outer readings, the numbered groups, nets named (Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D as the reference); the layer count proposed | the netlist questions and the layer count, with crops -- **reached 2026-12-02** |
| S3a | G3 | Step 5, outer layers: F.Cu and B.Cu routed faithfully, reviewed, fixed | review page -- **reached 2026-12-02** (S3b without a review: the user's widths 1a) |
| S3b | G3 | Step 5, inner layers: the supposed layers join every numbered group (the X-ray followed where it shows a path), reviewed | review page incl. the X-ray overlay -- **reached 2026-12-02** (S3b without a review: the user's widths 1a) |
| S3c | G3 | Step 6: teardrops, pours, planes; every net joined, DRC unconnected 0 | review page -- **reached 2026-12-02** |
| S4a | G4 | Step 7: silkscreen and mask | review page -- **reached 2026-12-03** |
| S4b | G4 | Step 8: DRC 0 / 0, 3D models | your review in KiCad -- **reached 2026-12-03** |
| S5 | G5 | Step 9: fab files per board, gerbcheck | the fab sets' review pages -- **reached 2026-12-03** |

At each stop: agent reports saved in `pcb/<board>/reviews/`, commit, this file current ("Resume here"; the status
table), each board's README current, memory note, then stop and ask the user to compact. Method pages come before
G1, G2, G3, G4 and G5 (the user's 2a); a stop inside a group needs no new method page unless something new turns
up.

## Next steps

**Resume here (2026-12-03): stop S5 reached -- the five sensor boards are done (steps 1-9)** ("G5 results": faithful / JLCPCB / PCBWay x 4 finishes per board in `output/<board folder>/fab/`, DRC 0 / 0, gerbcheck equal; review pages `output/<board folder>/[jlcpcb/|pcbway/]pcb review/`). Open for the user: the review pages / fab files; the faithful-design spokes pinched by neighbouring reliefs (S206_32FPS V002, S304_18FPS C6.2 / C1.2: "G5 results"); S304_Nano_27FPS's die model on the photo's die (wires on the neighbouring land: a model variant would fix it); Compact_PN_297_REV_2's U3 variant. **After S5 (2026-12-03 / 04)**: X-ray renders 2-4 in KiCad; **the user's inner tracks imported on all five** ("The user's inner tracks, imported": power nets kept thin, the user's a), rebuilt with the planes, innercheck clean, DRC 0 / 0, fab sets redone (gerbcheck equal); fresh `output/user/<B> draw/` copies for any further drawing. **Next**: the schematic for all nine boards (Mosaic_PCB604_REV_B, Compact_PN_297_REV_2, Compact_Pro_PN_714_REV_D, Nano_PCB5070_REV_8 + the five sensor boards; sensor + Mosaic_PCB604_REV_B / Nano_PCB5070_REV_8 = split Compact_PN_297_REV_2 / Compact_Pro_PN_714_REV_D): method page first.
