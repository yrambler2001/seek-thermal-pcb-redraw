# Step 5 review: B.Cu, BGA east (reviewer rbd, 2026-11-27)

Area: B.Cu, box x 735-900, y 0-472 (U2 columns 5-1 with their dogbones and links, the top-edge pour's traces,
C24.2 - VCE030, C19.1 - VCE033, C19.2 - VCE034; the in-box parts of the traces that cross the box border).
Seen: the B.Cu photo and the shared build only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no decision
notes, no other reviews, no netlist readings. Units mil; widths are raw photo readings unless "design" is said
(design = raw - 0.1; gaps design = raw + 0.1).

## Result

| class | count |
|---|---|
| wrong | 0 |
| doubtful | 0 |
| ok (incl. the brief's questions, answered below) | all drawn tracks in the box |

No missing trace, no extra track, no misread connection, every class fits, every run within 0.3 mil of the photo's
centreline (most within 0.15). The brief's open questions are all answered "ok as drawn"; four are at a class or
rule limit, with the numbers below so the orchestrator can overrule if wanted.

## Method

- 12 overview tiles (88 x 82 mil, zoom 8, overlay auto) plus ~20 detail crops (zoom 12-30, with and without overlay)
  over the whole box; every U2 ball of columns 1-5, every via and land in the box looked at.
- About 850 `measure.py cut` profiles across the drawn tracks: perpendicular to every segment every 1-2.5 mil
  (`--len 5-10`; a small script only batched `measure.py cut` at points along the drawn segments and printed the
  plateau nearest the drawn line: its offset from the drawn centreline and its width), plus `width` (narrowest
  direction, `--len 10`), `--dark` gap cuts, `circle` on the vias' B.Cu rings / holes, `level`, `edgeline`.
- `trackcheck.py C B.Cu --box 735 0 900 472`.

## The brief's questions (all ok)

1. **D2-D1 trace beside VCE007 (851, 148)** (TBD015): a plain thin trace, no link to VCE007's ring (USB0_VSSA vs
   USB0_VDDA3V3; dark gap all along). Centreline y 152.69-152.93 at x 847-855 (7 cuts, mean 152.79; drawn 152.89),
   width 2.85-3.06. Gap to the ring (`cut --dark`, angle 90): 7.50 / 6.90 / 5.97 / **5.77** / 6.12 / 7.03 at x 845-855
   -> 5.87 design at its narrowest (drawn 6.46). The 0.6 difference is the ring, not the trace: VCE007's B.Cu ring
   reads centre (850.65, 137.19), d 16.64 (`circle`), i.e. 0.39 lower and 0.2 larger than the drawn via (850.8,
   136.8) (the via position is the F.Cu ring by the step-4a decision). Trace on its axis: ok.
2. **A4-A3-A2-A1 links at y ~59 and A3 -> B3 at x ~804** (TBD003-TBD006): plain thin traces, not pour. Middles read
   2.5-3.0 (A4-A3 2.66-3.02, A3-A2 2.67-3.02, A2-A1 2.51-3.16, A3-B3 2.47-2.96); centre y 58.98-59.10 (drawn 58.89,
   +0.1-0.2), x 803.80-804.11 (drawn 803.9). Flares at the balls only. ok.
3. **The four vertical spokes top pour -> U2.A5 / A4 / A3 / A2**: pour spokes, rightly not drawn. Centred on the
   ball columns (x 740.9 / 773.05 / 803.85 / 836.0), widths 6.5-7.3 at y 47-50 (narrowest at y 50: 6.64 / 6.51 /
   6.89 / 6.83), the same as the pours' via spokes measured below (6.9-7.4). Zones step.
4. **A1 -> VCE001 and VCE001 -> C20.1 at y ~38.2 with short stubs** (TBD007, TBD008): A1's trace is separated from
   the top pour by a continuous ~4-mil dark band (from the lobe at (857, 45) up the pour's diagonal edge to (872,
   27)): a trace, not pour. Vertical part x 867.07-867.11 at y 47-50 (drawn 866.9), width 2.77-3.24; diagonal
   offsets -0.10..+0.26; horizontals y 38.13-38.31 (W) and 38.10-38.32 (E), widths 2.33-2.96. VCE001's B.Cu ring
   reads centre (890.83, 38.20), d 15.89: both traces run on the ring's own photo axis; the drawn via (F.Cu ring)
   sits 0.5 lower, so the stubs (890.4, 38.2) -> centre -> (891.46, 38.14) inside the ring are right. ok.
5. **E4 branch of the VDD band (~765, 192)** (TBC016, w 9): narrowest 10.09-10.35 (`width`, free angle and 40 / 45 /
   50 deg) -> 10.0-10.2 design. The branch is all flare (E4's ball edge to the band's edge between two round
   relief lobes), so a 9-mil track plus teardrops; centre offsets -0.10..+0.16 (s 7-13). Wide, ok. The band itself
   (TBC015, E5 -> F4): 9.27-9.65 near E5, 9.73-10.0 near F4, centre within -0.26..+0.10 where the band has free edges;
   its SW edge (`edgeline`, 14 points x 746-761) lies at x - y 549.9-550.9, the drawn SW edge at 549.8-550.4 (<= 0.3
   mil). The 0.9-deg off-45 of the centre-to-centre trunk stays below noise. ok.
6. **Runs past U2.E1 (y ~171) and U2.J2 (x ~849.8)**: DM (TBE005/3) y 170.97-171.18 (12 cuts, drawn 170.95), width
   2.61-3.04; TDO (TBE009/5) x 849.47-849.83 (drawn 849.78), width 2.98-3.24; photo gap TDO to J2 4.73-4.87 (4.83-4.97
   design; drawn 5.04). ok.
7. **USB0_ID F1 -> x ~884.8 -> y ~281.5 -> VE021** (TBE021, in-box part): diagonal offsets -0.24..+0.02, vertical x
   884.71-885.06 (16 cuts, drawn 884.83), second diagonal -0.14..+0.04, horizontal y 281.51-281.52 at x 901-903;
   widths 2.36-2.83; corners within 0.3 of the photo bends. ok.
8. **GND neck C19.2 -> VCE034 (885.5, 414)** (TBA041, thin): **a thin link (track), not a pour spoke.** C19.2's land
   sits in its own clearance pocket and joins nothing but this neck; VCE034 joins the pour by its own spokes W (y
   424.3-424.5, 7.0-7.4) and S (x 885.7-885.9, 6.9-7.1), its E side is clearance. The neck is land-to-ring all flare
   (~5 mil), narrowest 7.01-7.06 at `--thr 130` (Otsu splits at y 413.5-414.5 on a mottled spot: 4.25-4.48 + specks;
   7.11-7.52 at y 415-415.5), centre x 885.57-885.67 (drawn 885.7). Same geometry and reading as the RESET_N neck
   C19.1 -> VCE033 beside it, which cannot be a GND spoke. Thin by the rule (all-flare link, ~6.6-6.9 design, wide
   links read >= ~8.7). ok, at the limit (with item 10).
9. **D5 / D4 - VCE006 dogbones** (TBD011, TBD012, w 9): narrowest 9.48 (D5) and 9.13 (D4) -> 9.4 / 9.0 design: wide,
   ok. **D5 neck ~0.8 SE**: confirmed, centre offsets +0.65 / +0.83 / +0.83 / +0.89 SE at s 8-14 (the neck); D4's neck
   +0.05..+0.29. The visible neck is ~6 mil (ball edge to ring edge), not a run; the measured axis passes ~0.8 from
   both centres, within the ~1 mil the Ends rule allows for aiming at named centres. ok as drawn (the drawn NW edge
   overhangs the photo's by ~0.55 along 6 mil: zoom-only). If the orchestrator still wants the measured axis: a
   parallel line 0.8 SE, (741.5, 153.4) -> (756.2, 137.6), both ends inside the ball / ring (not recommended: it
   gives up the named centres).
10. **C2 - VCE004 (843, 114)** (TBD010, w 9): narrowest 7.99-8.08 (5 cuts at 43.2 deg, 3 each at 40 / 45 deg) -> 7.9
    design: at the wide class's lower edge (~8), far from thin (necks 4.1-5.6). Wide, ok, at the limit. (Own width
    ~8 would be the only alternative; the class table puts 8-10 design in wide.)
    **C19.1 - VCE033 (846.5, 415)** (TBD030, thin): narrowest 6.73 (Otsu, y 415-415.5) -> 6.63 design; 6.98-7.30 at
    `--thr 130`; land-to-ring ~5 mil, all flare; centre 846.34-846.88 (mean ~846.6; drawn 846.53-846.56 there). Thin by
    the rule, ok, at the limit.
11. **K4 - VCE024 (764, 334)** (TBD025, 3.7 deg off 45): narrowest 4.63 -> thin. Neck centre 0.53-0.69 NE of the
    drawn line at s 7.5-12 (4 cuts), ~0 at s 13.5-16.5; the measured neck axis is x - y ~430.5, between a 45-deg line
    from K4 (431.0) and the drawn line (429.9 at mid-neck). The neck is ~7.7 mil ball edge to ring edge, all flare,
    and shows no clear angle; centre-to-centre per the Ends rule. ok.

## DRC item in the box (USB0_DM / USB0_DP, part x < 900)

- DM's run turns horizontal at (899.6, 190.0); the 4.78 drawn gap to DP's horizontal (y 197.78) exists in the box
  only for x 899.6-900. Photo gap (`cut --dark`, angle 90): 5.49 (x 898), 4.98 (x 899), **4.82 (x 900), 4.81 (x 901)**
  -> 4.91-5.08 design at x 899-901 (drawn 4.78); further east 4.73 / 4.58 / 4.43 at x 902 / 904 / 906 (the mid-east
  reviewer's part). The drawn gap is the photo's within 0.13: faithful (the original's tight spot).
- Centrelines: DM horizontal y 189.95-190.09 at x 901-906 (drawn 190.0); DM last diagonal x - y 709.05-709.62 at x
  894-899 (drawn 709.6; segcheck +0.28..+0.40 SW at x 893-897.5, below 0.5); DP horizontal y 197.68-197.82 at x
  896-906 (drawn 197.78); DP diagonal offsets -0.08..+0.11 (11 cuts), widths 2.91-3.31. DM's other segments: E2 stub
  photo y ~184.4 at x 843-845 (inside the ball flare; the stub aims at E2's centre per the Ends rule), diagonal
  -0.15..+0.30, horizontal (item 6). ok.

## trackcheck

`trackcheck.py C B.Cu --box 735 0 900 472`: 31 groups joined, 1 open, 0 not drawn yet, **0 EXTRA JOIN, 0 loose**.
The open group is the GND pour group (eastg29 + westg01, 7 pieces); its in-box pieces are [C19.2, VCE034] and VCE031
(no copper drawn): the photo joins both to the bottom pour only through spokes (below): zones step, as expected.

## Completeness

Every plain trace on the photo in the box is drawn; every drawn track has copper under it (every cut found its
plateau). Isolated on B.Cu as drawn: U2.B5, B4, C5, C3, H5, H4, H1, J2, J1, K2, K1 (no net), VCE005 (VDD), VCE018
(SPIFI_MOSI), VCE032 (SPIFI_SIO2, in the C24.2 pocket's clearance).

## Undrawn pours / areas in the box (for the zones step)

- **Top-edge pour (GND)**, y ~27-47, west of x ~875 (east end a diagonal edge ~(858, 47) -> (875, 27), ~4 mil from the
  A1 -> VCE001 trace): spokes into U2.A5 / A4 / A3 / A2 (item 3); no via in the box.
- **Bottom (west) GND pour**, x 735 to ~878, y ~340-448 in the box (edge pull-back below y ~448), top edge with teeth
  under K3-K1 (K2 / K1 not joined), NW diagonal edge along CLK0's diagonal:
  - VCE031 (800, 402.6): thermal relief, spokes N (x 799.8, 6.95), E (y 402.2, 7.13), S (x 799.6, 6.93); its W side
    opens into the C24.2 pocket.
  - Pocket x ~755-787, y ~392-440: C24.2 + VCE030 (VDD, joined by TBD029: land and ring touch, junction >= 12.85 ->
    wide, ok) and VCE032 (SPIFI_SIO2, isolated).
  - Pocket x ~836-862, y ~390-440: C19.1 + VCE033 (RESET_N, TBD030). The light-teal patch at (852-858, 416-432) is
    laminate in the clearance, not copper.
  - Pocket round C19.2's land (x ~870-900, y ~388-412); VCE034 (GND) in the pour with spokes W and S (item 8), its E
    side clearance; C19.2 joined only by the drawn neck TBA041.
- **East pour lobe**, x ~877-900, y ~199-222: the west end of the large pour round VCE014's clearance (continues east
  of the box); touches no pad / via inside the box.

## Checked and found right (tracks, cuts)

| tracks | what | cuts | result |
|---|---|---|---|
| TBD001 / TBD002 (A5 / A4 - VCE002) | dogbones, thin | 17 | narrowest 4.75 / 4.32; centre -0.35..+0.23 |
| TBD003-TBD006 | A-row links, A3-B3 | 53 | item 2 |
| TBD007 / TBD008 | A1 - VCE001 - C20.1 (in-box part) | 49 | item 4 |
| TBD009 (VCE003 - B2, VDDA) | horizontal + diagonal | 40 | y 105.97-106.14 on the free run (106.2-106.4 in VCE003's flare), diag -0.24..+0.23; 2.44-3.04 |
| TBD010 (C2 - VCE004) | wide link | 20 | item 10 |
| TBD011 / TBD012 | VCE006 dogbones | 19 | item 9 |
| TBD013 (C4 - VCE009, TMS) | stub, 45, vertical, 45, horizontal | 37 | 2.49-3.21; diag1 -0.17..+0.08 after the C4 flare, x 787.45-787.76, diag2 -0.08..+0.17, y 168.75-168.94; corners within 0.15 |
| TBD014 (VCE007 - D3) | horizontal + 45 | 24 | y 136.85-137.02, diag -0.21..+0.03; corner 0.1 |
| TBD015 / TBD016 | D2-D1, D1-VCE008 | 25 | item 1; D1-VCE008 narrowest 4.50, centre -0.05..+0.10 |
| TBD017-TBD023 | G4/G3/E3/F3/F2/G1/G2 dogbones | 53 | narrowest 5.28 / 4.42 / 4.02 / 4.53 / 4.61 / 4.53 / 4.85 (thin); centres within 0.5 at the narrowest |
| TBC014 / TBC015 / TBC016 (in-box) | VDD band | 45 | item 5; TBC014 9.73-10.13, -0.08..-0.51 |
| TBC017 / TBC019 (in-box) | F5 - VCW019, G5 - VCW022 | 20 | narrowest 4.77 / 4.84 (thin); G5 neck +0.42..+0.63 mostly at x < 735 (dogbone, Ends rule) |
| TBD024 / TBD025 / TBD026 | J5 / K4 / J4 dogbones | 21 | narrowest 4.61 / 4.63 / 4.87 (thin); item 11 |
| TBD027 (J3 - VCE026) / TBD028 (K5 - VCE028) | wide dogbones | 14 | narrowest 9.31 / 9.71 (wide); centre -0.43..+0.21 |
| TBD029 / TBD030 / TBA041 | C24.2, C19.1, C19.2 links | 60 | items 8, 10; pours list |
| TBB015/5-6 (CLK0, in-box) | horizontal + 45 to K3 | 32 | y 377.25-377.42, diag -0.34..+0.25, 2.51-2.93; corner 0.28 along |
| TBE001 / TBE003 (XTAL1 / XTAL2, in-box) | 0 / 45 / 90 | 42 | offsets <= 0.37 (XTAL2 horizontal +0.17), 2.22-3.36 |
| TBE005 / TBE006 (DM / DP, in-box) | the pair | 82 | DRC section |
| TBE021 (USB0_ID, in-box) | 45 / 90 / 45 | 40 | item 7 |
| TBE007 (TCK, in-box) | 45 / 0 / 45 / 90 / 45 | 50 | offsets -0.21..+0.16, 2.41-3.01 (3.22 in H2's flare) |
| TBE009 (TDO) | 10 segments | 80 | offsets -0.30..+0.31, 2.34-3.31 |

Ends: every track ends in the pad / via the photo shows it entering (trackcheck agrees); the stubs at C4 (TBD013, the
diagonal's axis 0.79 from C4's centre), VCE001 and the in-land start points (E4, H2, C19.2) are inside their lands /
rings. Off-45 segments in the box are all centre-to-centre dogbones / land links (TBD001, 002, 010-012, 016-028,
TBC014-019, TBD029-030), none on a free run except the VDD band's 0.9 deg (item 5).
