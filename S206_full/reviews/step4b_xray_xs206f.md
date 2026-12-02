# Step 4b X-ray reader xs206f, S206_full (2026-12-02)

Brief: the orchestrator's `S_x_common.md` + `S_x_xs206f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). File `S206_full\netlist\xray\Inner.yaml` (19 entries: 9 paths, 4 inner-copper findings, 6 blind areas);
crops `work\S206_full\views\xs206f\`. Blind to the user's numbers; scripts only crop, measure at chosen points and read
levels.

**Nine inner paths, none traced via to via with full confidence** (no far-end via sure, so none high).

**What the X-ray shows**: calibrated on holes, the bare edge and the outer copper; brighter = more copper. An inner trace
in an inner copper fill shows as two dark lines (its clearance gaps) round a thin light centre; the unclipped
`_origin.raw` dips there too (real gaps). Proven: at least one inner layer has copper over the whole interior, with
traces ~3 mil wide and 5-6 mil gaps routed through it. Not readable: the number of inner layers and each fill's net (all
layers end at the same place ~20 mil in from the edge; the raw image blurred ~10 mil). Every listed path runs where both
F.Cu and B.Cu are plain fill (the sensor side's gold areas are copper too): inner only; lines matching outer gaps set
aside.

**Paths (6 medium, 3 low)**
- x01, medium: V054 -> east along y ~541 to ~(335, 545); east end V055 or one of the bus traces (x06). V054 has no outer
  trace (an inner exit expected).
- x02, medium: straight at y ~585.5 from x ~165 to ~335; west end TH2 or V054; the east end fades below-left of V055.
- x03, low: a faint diagonal from TH1's ring up to the west side of H2; passes V010 without touching it.
- x04, medium: east-west at y ~176 from below-right of H2 to x ~480, then down into the top of the J1 contact column,
  lost there.
- x05, low: a diagonal from x04's bend up to V007.
- x06, medium: a bus of 3-4 parallel traces, diagonal from just above-left of V055 to the bottom of the J1 column; the
  far-end vias (among V029-V042) hidden.
- x07, medium: a J-shaped trace from the bottom of the J1 column down x ~505, curving into V056. V056 / V057 are joined
  only to each other on both outer layers (an inner exit expected).
- x08, low: thin lines from the lower U3 fan, down-right then east along y ~470 under the die, joining x06; one
  measurement shows a level step, not a clean dip (part may be a fill edge).
- x09, low: north-south at x ~370; crosses x08 (another layer); neither end near a via.

**Inner copper and the vias (p01, medium)**: joined (no clearance ring): V001, V013, V032, V038, V039, V047, V053, V059,
V060. Cleared on every layer (signal vias): V003, V007, V008, V010, V012, V014-V016, V018, V021-V027, V029-V031, V033,
V034, V036, V037, V040, V043, V044, V046, V048, V054-V057. Not decided: the vias tied to the outer copper by thermal
spokes (V002, V004-V006, V009, V011, V017, V019, V020, V028, V035, V041, V042, V045, V049-V052, V058); level between
joined and cleared; V051, V052, V058 lean "cleared inside, tied only on the outer faces" (low).

**Other inner features (low)**: p02 a single 10-mil line at y ~512 from x 110 to 345 over V051 / V052 (a split in the
inner copper, not a trace); p03 a darker rectangle right of the die (x 445-490, y 210-345); p04 TH1 / TH2: no outer
connection, but inner copper reaches into their outer clearance rings (joined to the inner copper, or large inner pads:
cannot tell); faint rings round H1 / H2 (inner clearances?).

**Blind areas**: n01 [270, 200, 480, 410] the die, its glue, the bond-finger area; n02 [180, 180, 280, 400] the U3 fan
(via clearances merge into one black patch; x08's start lost); n03 [480, 200, 715, 445] the J1 / P3 contacts and the
V011-V042 cluster (the far ends of x04, x06, x07 lost); n04 [20, 280, 200, 520] the left cap column and R2 (no inner exit
visible from V026, V027, V040, V046, V048); n05 [560, 20, 715, 180] the U2 corner; n06 the 20-mil bare border (no copper:
empty, not hidden).

**Second angle**: both X-rays registered at the mid-plane, the outer faces only ~2.4 mil apart in them; every line at
the same place on both within ~1 mil: they cannot separate inner layers. XRay@2 independently confirms every path;
averaging halves the noise.

**For 4c**: likely joins V054 / V055 to the J1 / P3 side through x01 / x06, V056 to the J1 column through x07;
unresolved shutter pins (TH1 -> x03 -> H2 area -> x04 possible, not shown); the far ends of every path the most
uncertain: check against the numbered groups.

Crops (`work\S206_full\views\xs206f\`): `x01_V054_east.png`, `x02_y585_trace.png`, `x03_TH1_diag.png`,
`x04_y176_trace.png`, `x05_to_V007.png`, `x06_bus_SW_NE.png`, `x07_Jcurve_V056.png`, `x08_x09_octagon.png`,
`p01_plane_vias.png`, `n_blind_overview.png`; support `z_mid.png`, `z_bl_h.png`, `t_right.png`, `z_j1.png`, `z_h2.png`,
`vias_a..c.png` (each via on F, B and both X-rays).

## The orchestrator (2026-12-02)
For 4c: compare the paths with the numbered groups; the joined list (V001, V013, V032, V038, V039, V047, V053, V059,
V060) is exactly the 9 vias the user left unnumbered (solid in the component-side pour): one inner copper area on their
net (the pour's, probably ground).
