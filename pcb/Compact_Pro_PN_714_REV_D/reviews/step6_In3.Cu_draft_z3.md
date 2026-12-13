# Board C step 6c batch 1: In3.Cu pours, drafter z3 -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, ~500k tokens, 138 tool calls, ~43 min. Brief: the common part
for the inner-pour drafters + the In3 part (scratchpad briefs `C_z_common.md`, `C_z3.md`). Build `--work z3`.

I've drafted the In3.Cu pours in my three files and built them privately with `draw.py C --work z3 --drc --no-photos`;
the checks below come from that build. There are no PROBLEM lines, every zone fills, the readback shows 0 differences,
and trackcheck reports all 14 groups joined with 0 extra joins.

**Files**
- `C/decisions/zones/in3.yaml`: 5 zones, Z301-Z305.
- `C/decisions/joins/in3.yaml`: 26 joins, J3001-J3026.
- `C/decisions/rules/in3.yaml`: 2 local rules, R301 and R302.
- Crops and helper scripts are in `work/C/views/z3/`.

**Edge pull-back (survey raw -> my raw -> drawn)**
- **Top:** 25.79 -> 25.76 (8 pieces) -> y 26.11.
- **Bottom:** 18.0 -> 454.12 raw edge -> y 453.77 for x 475-1296. West of that the edge rises toward the bottom-left, as
  on the planes, so I drew it as one fitted line (0.15 deg) from x 446 to x 127.
- **Left:** 16.68 / 16.63 -> 17.07 / 16.69 / 16.77 -> x 17.05.
- **Right:** 17.23 -> 17.19 -> x 1354.30.
- **Top-left corner:** the copper's own arc, tangent to my side lines: centre (152.57, 161.63), R 135.52, fitted through
  24 rays with rms 0.32.
- **Bottom-left corner:** traced through 14 ray points along the chipped cut (9.1-16.5 inside the outline arc). It then
  runs into H5's knockout. Above H5 there is a flat free edge at y 350.25, which I measured.
- **Right corners:** H2's and H3's r 56 knockouts do *not* reach the corners. The dark corners are bare laminate, so I
  traced cuts through the knockouts. The right-hand sliver runs from y 100.95 to y 374.15, and the bottom band ends
  before H3 at about x 1275.

**Zones**
- **Z301 (main GND pour g01, priority 0):** one fill piece; the west and east halves join only through VCE001's W/E
  spokes.
  - It leaves out one region of laminate plus the islands, entered from the bottom edge between x 570.45 and x 800.8 (no
    pour below g11).
  - That region's boundary runs along the other-net track centrelines and through the other-net via centres, so the
    rules make the edges.
  - Where the photo has free edges I traced them: the notch sides, the BGA field's top edge at VCW003/VCW004/VCE002, the
    gap between VCW023 and VCW026 (x 622.5), the west edge of the strip west of g06 (R_w) at (859.6, 216), the tip of
    the pour north of the BGA field (y 103.85), and the end of the strip between g05 and g06.
- **Z302 (P_S, GND, priority 1):** holds VCW022. Its NW tip is a traced free edge (VCW016 sits in bare laminate there).
  It is kept out of VCW020's pad by staying inside VCW020's relief keep-out.
- **Z303 (P_33, GND, priority 1):** holds VCW033. It covers T3017's strip from y 301; the fill there is 3.16 wide, the
  photo 3.7. Its east edge is traced.
- **Z304 (P_E1, no net, island never):** rule-made except two traced spots: the west edge below y 222 (x 767.85) and the
  bottom between VCE017 and VCE018.
- **Z305 (netless run, no net, island never):** traced to the photo. The straight run's axis is y 73.58, 8.3 wide; the
  45 deg leg's axis is x+y 909.74, 5.8 wide. The west end is rounded and the east end square with a chamfered SE corner.
  - Its gaps to the I2C0 traces and to VE002's pad are 5.9-6.9 design, closer than the In3 rules.
  - So R301 sets clearance 5.6 and R302 sets hole clearance 9.5, both for Z305 only.

**Joins**
- Standard is gap 9.35, spokes 6.7, at N/E/S/W; VE018 is solid (no entry).
- Narrow spokes I drew at their measured width (narrow at two radii): VW014 S 3.2, VE027 W 3.9, VE036 S 4.2, VE037 N
  2.65. I checked on the readback that all of these fill, including the 2.65 one.
- **Where I differ from the reading:**
  - **VW025:** the reading says solid; I drew W/E spokes. It sits in a W-E band 7.4 raw tall, and solid would leave
    copper down to VW026's knockout where the photo is dark.
  - **VE029:** the reading lists N/W; I added an E spoke, which reads 6.9-7.8 raw on its axis.
  - **VE036:** the reading lists E only; I added a narrow S spoke.
- **Where I differ from the survey:** VCW001 E and VE012 W are standard. The survey's narrow readings fall on diagonal
  scratches; the zoom-10 crops show spokes about 7 raw.

**Checks**
- **trackcheck:** 14 groups joined, 0 open, 0 extra joins. VCW022 and VCW033 stay isolated from g01. T3017 is no longer
  loose. The only "loose" items are Z304 and Z305, which are meant to float.
- **DRC:** nothing new. The two zone items are isolated-copper warnings for Z304 and Z305, expected for floating copper.
  The rest are the known items: 55 clearances, H5's edge, and the annular and via-diameter items at VE012/VE013.
- **zonecheck:** MISSING 1834 mil^2 (179 blobs), EXTRA 5590 mil^2 (586 blobs). I fixed the five largest first-build
  blobs (H5 top 92, under H3 72, P_E1 west 50, g05/VE008 38, VCW001 E 28). Most of what's left is dark grinding
  scratches inside the copper.
- The larger leftovers are cases where a decided rule gives a different shape from the photo:
  - VE015's anti-pad is about 1.9 smaller on its east side (MISSING 85).
  - VCE011/VCE013/VCE020's knockouts on R_w's west side are 1-3 smaller (46 + 33).
  - g11 is asymmetric (MISSING 47 + 44, EXTRA 98 along x 517).
  - The sides of g06's wide channel read narrower (30 + 29).
  - VCW002, VE001, VE026 and VW007 have smaller anti-pads (20-31 each).
  - TH1's north-west anti-pad merges with the top pull-back about 2.5 wider than the circle (EXTRA 41).
  - Bulges at VE016 west (50) and VE023 west (51).
  - Cusps between VCE022/VCE023 (34) and in the VW021-VW024 band (37).
  - The known differences PS1/PS2, G06, G11 and PADS (P_E1/VCE018: 19) show where expected; VCW022 stays joined.

**What a reviewer should look at first**
1. The three join decisions that depart from the reading: VW025 (spokes W/E, not solid), VE029's E spoke and VE036's S
   spoke.
2. The right-corner cuts and the flat edge above H5. Both depart from "the knockouts make the corner".
3. The traced free edges at P_S's NW tip, the VCW023/VCW026 gap, P_E1's west edge, and the tip of the pour north of the
   BGA field.
4. Whether VE015's and the VCE011/VCE013/VCE020 knockouts should stay with the rule as known differences.
5. VE037 N (2.65) sits right at the 2.5 minimum width, and VW014 S's photo spoke is about 2.5 mil off-centre to the east
   (drawn centred).
