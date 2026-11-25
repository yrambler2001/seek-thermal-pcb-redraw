# Step 9 draft v9, round 2: the necks widened (the user's choice "Widen the necks to 4 mil")

Drafter v9 (2026-11-25). Saved by the orchestrator; the orchestrator's decisions are at the end.

Both variants are now at **DRC 0 violations, 0 unconnected**, with only the 12 decided exclusions (EXD01–EXD12) applied. Readback shows 0 differences on both final builds. Of the ~6,400 mil² of pour that had dropped out, ~6,230 mil² is back. Five small pieces (176 mil² in total) are not restored; their reasons are under "Left".

I wrote only the two variant files; the orchestrator's `mask:` and `graphics:` sections are unchanged and raised no DRC finding. All numbers are in mil.

## Final DRC

| | JLCPCB | PCBWay |
|---|---|---|
| Violations | 0 | 0 |
| Unconnected | 0 | 0 |
| Excluded | 12 (EXD01–EXD12) | 12 (EXD01–EXD12) |
| Variant `exclusions:` used | none | none |

Round 1's four leftovers are all gone:
- **C19.1's starved thermal:** its north spoke is back with its piece.
- **TGB014 and TGI3002 dangling ends:** their tip bulbs are back.
- **B.Cu sliver:** fixed by flattening ZB05's top edge.

## Necks widened (same entries in both files, added under `add_rules`)

Each rule eases the pour's clearance to the neighbour that pinches the neck. The figures are the variant neck before → after, and the piece restored.

**B.Cu (ZB01)**

| Piece restored | Neck | Rules (old → new) |
|---|---|---|
| Pour round C19 / C19.2 (2,533 mil²), with C19.1's north spoke | 2.73 → 4.25 | C19.2 pad 7.72 → 6.95; C19.1 thermal gap 9.0 → 8.25 |
| x 409–475, y 128–205 (1,318 mil²) | TBN010 / VU018: 2.69 → 4.23 | SPIFI_SCK tracks → 6.95; P1_16 vias → 8.05 |
| x 109–153, y 161–251 (817 mil²) | 3.24 → 5.28; the second neck 2.23 → 4.27 | VDD vias → 7.8; TMS_SWDIO tracks → 6.7 |
| C2 (154 mil²) | 2.73 → 4.25 | C2.2 → 6.95; C2.1 gap → 8.25 |
| C14 (163 mil², incl. a 17 mil² corner) | 2.73 → 4.25 | C14.1 → 6.95; C14.2 gap → 8.25; VIN_LDO tracks → 7.0 for the corner |
| 23 mil² piece | 3.40 → 4.84 | VSSA tracks → 7.3 |
| 22 mil² piece | 3.38 → 4.2 | U5.8 → 6.9 |
| C24 strips (2 × 21 mil²) | 2.73 → 4.2 | C24.2 → 6.25 |
| 19 mil² piece | 3.19 → 4.21 | J3_1 vias → 7.8 |
| 22 mil² piece | 3.46 → 4.28 | J3_8 tracks → 6.9 |
| TGB014's tip bulb (30 mil²) | – | R9 pads → 6.5 |

**F.Cu (ZF01)**

| Piece restored | Neck | Rules (old → new) |
|---|---|---|
| C6 / C8 / C26 / C27 strips: 191 mil² plus 4 strips of ~22 mil² | 2.61 / 2.73 → 5.55 / 4.2 | VDD pads 7.72 → 6.25 |
| C9 / C10: 191 mil² plus 2 × 21 mil² | 2.59 / 2.73 → 5.53 / 4.2 | VDD pads → 6.25 |
| C21 finger, upper part (35 mil²) | 2.73 → 4.2 | C21.1 → 6.25 |
| C1 bar with C1.2's spoke (137 mil²) | 2.78 → 4.3 | C1.1 → 6.9; C1.2 gap → 8.3 |
| 26 mil² piece | 3.02 → 4.26 | J1.5 / R2.1 → 7.1 |
| 21 mil² piece | 3.21 → 4.25 | L2.5 → 7.2; P2_9_P1_0 vias → 8.3 |
| 18 mil² piece | 2.59 → 4.23 | L5.5 → 6.9; TMS_SWDIO vias → 8.0 |

**In2 (ZI201):** four pieces (44 / 28 / 26 / 24 mil²), necks 3.43–3.82 → 4.27–4.66. Track and via-pad rules go to 6.75–7.2; the hole rules go to 9.3–9.5, still above the fabs' 7.874 / 8.

**In3 (ZI301):**
- the 230 mil² piece: VBUS / J3_21 tracks → 6.7, neck 3.47 → 4.71
- a 26 mil² piece: neck 3.33 → 4.37
- TGI3002's tip blob: J3_10 / P1_15 tracks → 6.8

**ZB04 / ZB05 fingers and the sliver (`zones:`):**
- Both outlines are widened to ≥ 4.3 where the traced outline was 3.2–4.0: the outline is united with its midline buffered by 2.15. ZB04 grows 342.7 → 372.7 mil², ZB05 234.9 → 245.7 mil²; the rest is as traced.
- Their own clearance rules RB01 5.0 → 4.8 and RB02 4.8 → 4.2 are dropped and re-added, because the widened outlines come 4.86 / 4.25 from their neighbours.
- ZB05's top edge at x 285–292 is now flat at y 205.0, which removes the 0.6° wedge that was the sliver.
- The B.Cu neck exception is removed: no B.Cu neck below 4 remains.

**Things to know:**
- **More than 1 mil:** the eight 6.25 rules (C24.2, C6/C8/C26/C27, C9/C10, C21.1; 1.47 eased) and R9's 6.5 (1.22). In each case the other side of the neck is a join relief, which the variant format can't move. VDD vias at 7.8 and TMS_SWDIO tracks at 6.7 (1.02) are just over.
- **Net-wide side effect:** KiCad rules can't name a single track or via, so the track and via rules apply to the whole net on that layer against that pour. This adds thin bands of pour along the eased items, beyond the faithful fill: ZB01 +1,358 mil², ZF01 +980, ZI201 +258, ZI301 +268 (largest band 233 mil², along the long tracks).
- **Exceptions still in place:** the documented loop necks In1 (3.40–3.74), In4 (3.76), In2 (3.84) and F.Cu ZF03 (3.30–3.76) stay. The F.Cu note now also lists two loops inside the restored strips, 3.83 at (110.5, 141.8) and 3.81 at (541.5, 356.5). Each of those strips is also joined through a second strip of ≥ 4.2.

## Left (not restored, both variants; lost copper, not DRC findings)

| Piece | Area | Why |
|---|---|---|
| F.Cu: C21 finger's tip blob, x 94–105, y 296–311 | 79 mil² | Tested with C21.1's clearance down to 5.9, still lost; the neck there is set by the zone outline, not a clearance |
| F.Cu: crescent under VU045's ring, inside its closed relief | 22 mil² | Mostly the via's own copper |
| B.Cu: U4.6 corner, x 38–45, y 738–744 | 16 mil² | Between JB002's relief and the board-edge pull-back |
| In1: x 17–21, y 538–551 | 31 mil² | Between JP029's relief and the board-edge pull-back |
| In4: x 526–537, y 315–318 | 29 mil² | Between JP052's relief and the ZP02 / ZP03 split edge |

The last three can only be restored by putting a local bulge into the board-edge pull-back or the split line. I left them because of the user's straight, symmetric edges.

**PCBWay only:** In2 and In3 also lose a 1.1-wide strip along the tongue's left side, x 164.5–165.6, y 915–948, 32 + 35 mil². That is the user's 0.25 mm edge rule clipping the pour (it was 8.77 from the edge), not a neck.

Crops are in `work\D\views\v9\`:
- faithful vs JLCPCB: `r2_C19_*`, `r2_U5top_*`, `r2_west_*`, `r2_F_C6_C8_strips_*`, `r2_F_C9_C10_*`, `r2_In3_230_*`, `r2_ZB04_*`, `r2_ZB05_*` (each `_faithful.png` / `_jlcpcb.png`)
- the sliver fix: `r2_sliver_fixed_jlcpcb.png`
- the PCBWay tongue strip: `r2_In2_tongue_{faithful,pcbway}.png`

The rule list is generated from `ease.py`, `fingers.py` and `round2.py` in the session scratchpad `v9\`.

## Orchestrator's decisions (2026-11-25)
- Adopted as drafted. The eased clearances stay >= 6.25 mil (the fabs' minimum 4); nine of them ease by 1.0-1.47 mil
  where the neck's other side is a pad's join relief; KiCad's rules are net-wide per layer, so thin pour bands
  (<= 1.47 mil wide) grow along those nets' items: reported to the user with the step-9 results.
- The five small pieces not restored (176 mil^2) and PCBWay's 1.1-mil strip along the tongue's left side on In2 /
  In3: accepted (they follow the user's straight edge pull-backs and the 0.25 mm edge rule).
