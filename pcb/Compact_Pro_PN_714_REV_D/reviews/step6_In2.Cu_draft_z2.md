# Board C step 6c batch 1: In2.Cu pours, drafter z2 -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, ~430k tokens, 115 tool calls, ~36 min. Brief: the common part
for the inner-pour drafters + the In2 part (scratchpad briefs `C_z_common.md`, `C_z2.md`). Build `--work z2`.

The In2.Cu GND pours are drafted and the private build is clean: no PROBLEM line and no unfilled zone from my files,
every In2 group joined, and no DRC error involving my zones. No local rule was needed, so `C/decisions/rules/in2.yaml`
was not written.

**Files**
- `C/decisions/zones/in2.yaml`: 3 zones, `min_width` 2.5 on all.
  - **Z201** is the main pour (i2g01, 25 vias, priority 0). It fills as a single piece, so every neck holds.
  - **Z202** is island Q (i2g10: VCE002, VCE016), priority 1.
  - **Z203** is VW025's island, priority 1.
- `C/decisions/joins/in2.yaml`: 28 entries, J2001-J2028.
- Helper scripts, specs, outputs and crops are in `work/C/views/z2/`. `gen.py` with `notes_part.py` writes the zones
  file, and `genj.py` writes the joins file.

**Outline (pull-back as survey raw -> my raw -> drawn design)**
- **Top:** 25.77 -> 25.76 (7 pieces, 25.52-26.03) -> y 26.01.
- **Right:** 17.30 -> 17.26 -> x 1354.33.
- **Bottom:** 18.4 -> 18.41 -> y 453.35. I don't see the survey's 18.8-19.7 at x 200-330; that piece reads 18.6, so I
  drew one straight line.
- **Left:** 17.0 / 16.6 -> 16.77 -> x 17.02.
- **Top-left:** the copper's own arc, centre (154.01, 163.03), R 136.99, tangent to both side lines (21 ray points, rms
  0.50). It is about 1.3 larger than In1 / In4, as the survey said.
- **Bottom-left:** traced through 17 ray points along the chipped cut (pull-back 18.7 down to 6.25, in line with the
  survey's rays). It then runs inside H5's knockout. Above H5 I traced where the left copper ends (y ~357), because the
  rule alone left a strip the photo doesn't have.
- **Right corners:** the rule knockout plus the pull-back lines left a corner piece the photo doesn't have. I traced
  chords inside H2's and H3's knockouts from the copper tips: (1276.5, 26.01) to (1348.9, 101.4), and (1354.33, 378.65)
  to (1277.2, 453.35).

**Holes and pockets in Z201**
- **U2 field + Q's area:** runs along the L / A3 / T_d / T_e centrelines and through the field's via knockouts. Free
  edges traced: the light pocket under VCW035; the cusp north of VCW020 / VCW021; the field's north-west corner around
  VCW006 / VCW007, up to VCW003.
- **VW025's island:** runs through rule-made edges only.
- **Six traced pockets** where the photo is dark but the rules leave copper: P_LOBE (VCE033 / VCE034), P_BAR (VE019 /
  VE020), P_C08 (VW008 / VW011), P_C28 (south of VE028), P_C20 (T2002 / VW020), P_1213 (VE012 / VE013 south).

**Joins**
- Every via's spoke set matches the agreed reading.
- Spokes were cut at r 12 / 13.5 and read 6.8-8.0 raw, so I drew the standard gap 9.5 / spoke 6.8 except:
  - **VW009:** east spoke 8.6 (reads 8.9-9.2 raw at every radius).
  - **VE020:** gap 6.2 (its relief blobs end at r 13.8-14.8 raw), spokes N 4.9 / E 8.7 / S 4.2.
  - **VE012:** gap 7.8.
  - **VE013:** gap 8.4. Both of these reliefs are smaller toward the copper bridge to VE009; the standard gap cut that
    bridge away.
- The survey's VW014 W 4.17 and VE010 S 3.24 are scratches; both spokes measure standard.
- No solid vias.
- No `join: none` entries. The five unjoined GND vias (VCW022, VCW028, VCW035, VCE006, VCE026) sit inside the field
  hole, at least 16 mil from any fill.

**Known differences (rule kept)**
- Neck at (688, 56): about 4.2 in the fill (photo 6.0). Kept and joined.
- T_e strip: 3.9-4.0 (photo 4.5). Kept and joined.
- VIN west channel, L's east channel and A3's south channel: thin slivers, about 1.5.
- C320 / C311 and VCE002 / DBGEN: below zonecheck's tolerance, nothing to act on.
- H2's anti-pad reads about 1.4 larger at its south-east than the rule.
- The VCE010 / VCE012 cusp beside T_d in Q (37 + 18 mil^2) and a few cusps of 29-33 mil^2 (south of VE029, VCE029 /
  VCE035, VE005 north-east).

**Checks**
- **zonecheck:** MISSING 1231 mil^2 (87 blobs), EXTRA 4392 mil^2 (416 blobs); it started at 16,677 EXTRA before joins and
  pockets. What remains:
  - The pale see-through patch at about (792, 358): about 280 mil^2 MISSING, correctly not drawn.
  - Trace A's flare into TH2's pad. It is a teardrop KiCad adds later; it shows as about 165 mil^2 MISSING plus its
    clearance as about 183 mil^2 EXTRA.
  - The flecky chipped rim at the bottom-left: 83 mil^2 EXTRA. I kept my edge at the mid level (165); zonecheck's
    threshold (173.5) counts the rim as dark.
  - A stain beside H4 (73 mil^2) and scratches near H1 (97 mil^2).
  - Many thin scratch streaks across the left half.
- **trackcheck:** 13 groups joined, 0 open, 0 extra joins, 0 loose.
- **DRC:** 55 clearances, H5's edge, and VE012 / VE013's In1 annular and via-diameter items, all known. The rest belong
  to z3 or other layers: 2 isolated_copper warnings (z3's no-net zones Z304 / Z305 on In3), and dangling tracks / vias,
  none on In2.

**What a reviewer should look at first**
1. VE020, VE012 and VE013's smaller relief gaps, and VW009's wider east spoke.
2. The six traced pockets, P_BAR and P_C08 especially.
3. The right-corner chords and the left copper's end above H5.
4. The ragged bottom-left edge, (38-65, 405-430).
5. The (688, 56) neck and the T_e strip, which are thinner than on the photo but still joined.
6. The free edges round VCW035, VCW006 and VCW020 / VCW021.
