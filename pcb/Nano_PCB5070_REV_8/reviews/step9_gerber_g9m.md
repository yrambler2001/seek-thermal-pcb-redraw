# Step 9 review g9m: board D faithful fab files (masks, silks, outline, drill map, paste)

Independent reviewer g9m (2026-11-25). Saved by the orchestrator; the orchestrator's decisions are at the end.

**Result:** the outline, the drill files and drill map, the silkscreen and almost every mask opening match the photos. There are three mask findings: two local ones (J1's two GND lands, U3.1/U3.8) and one systematic. There is one cosmetic silk finding and one paste question for you to decide.

Crops are in `work\D\views\g9m\`. Helper scripts are in the session scratchpad `g9m\`. I read no decision notes, reviews or READMEs, wrote nothing in `D\`, and did not run draw.py, fab.py or gerbcheck.py.

Angles below are 0 = +x, 90 = +y (down), 180 = −x, 270 = up. Positions are in board mil.

## What I checked

| Layer | How |
|---|---|
| F.Mask / B.Mask (219 / 128 opening shapes) | maskcheck `--gerber` with full lists. Every land opening's edges walked against the photo. Opening edges where copper leaves a land measured on both photos (mask photo colour, and the finish extent on the 4TopNoMask / 3BottomNoMask photos). All 153 vias classified on both sides. Webs, cut-backs round vias, the 5 open vias. |
| F.SilkS / B.SilkS | All 25 top and 28 bottom designators, the U2 outline, the pin-1 marks of U2/U7 (top) and U5/U6 (bottom), the line near U3 and the board text, at the measured fab shift. Fab marks. Silk over vias. |
| Edge.Cuts | Gerber read with gerbonara. Where the photo's black cut-out starts along the outward normal, every 12 mil on 5 photos. Tongue, dents, notches and shoulders checked on crops. |
| Drill map / drill files | The drawing's page 2 rendered (153 marks found). Excellon files. Drill hits matched to holes found on the F.Cu and B.Cu photos. |
| F.Paste / B.Paste | Paste against each land, per part. |

## Findings

**W1. J1.6 and J1.8 (GND lands inside the GND pour): openings 2.2 mil too large per side. Verdict: real.**
- **File:** opening d 41.44 (expansion 3.16).
- **Original, two independent photos:**
  - Mask photo opening: d 37.0 (J1.6) and 36.8 (J1.8).
  - Gold-finished disc on the copper photo (4TopNoMask): d 36.2 and 37.2.
  - On the same mask-photo measure the other J1 lands read 39.5–40.0, about 1 mil smaller than their file openings, which is the normal offset. Only J1.6/J1.8 are smaller.
- **Effect:** these are the two largest OPEN+ blobs on the top side (168 and 115 mil²). The file exposes a ring of pour copper about 2.2 mil wider than the original.
- **Fix:** mask expansion of about 0.9 for J1.6/J1.8 (opening d ≈ 37).
- Crops: `M_J1.png`, `M_J1cu.png`, `F_J1all.png`.

**W2. U3.1 and U3.8 openings run over the trace necks on their left side. Verdict: real.**
- **U3.1 (VBUS neck):**
  - File opening left edge: x 264.25 in photo coordinates (fab shift included), at y 580–588.
  - Photo mask edge: x 269.0–269.5 at y 584–588, and 267.6 at y 580.
  - About 5 mil excess (OPEN+ 28 mil², 5.0 mil wide).
- **U3.8 (GND neck):**
  - File opening left edge: x 264.25 at y 544–556.
  - Photo mask edge: x 268.8 / 265.5 / 267.5 / 267.3 at y 544 / 548 / 552 / 556.
  - 1.3–4.6 mil excess (OPEN+ 19 mil², 4.1 mil wide).
- **Fix (design coordinates):**
  - U3.1: put the opening's left edge at about 268.6 over the neck (y 579–590).
  - U3.8: put it at about 266.7–267.0 (the land edge) over y 540–557.
- Crop: `M_U3.png`.

**W3. Systematic, both sides: where copper continues from a land, the file opens the full expansion over that copper. Verdict: real but small (typically 2–3 mil); fixing it is optional.**
- This covers necks, wide traces and pours leaving a land. On the original, the mask stops about 0.5 mil from the land edge there. On free sides the expansion matches (file − photo median +0.5 top, 0.0 bottom).

| Side | Neck sides | File opening beyond land edge | Original mask edge beyond land edge (mask photo / copper photo) | Excess median (IQR) | &gt; 1.5 mil on both photos |
|---|---|---|---|---|---|
| Top | 106 | 2.10 | 0.64 / 0.50 | 1.5 / 2.0 (1.1–2.9) | 37 |
| Bottom | 65 | 2.3 | 0.43 / 0.68 | 1.75 / 1.38 (0.75–2.25) | 25 |

- **Sides over 1.5 mil, top:** C1.2 (90 and 270, 2.8–4.1), C4.1, C4.2, C10.2 (90/180), C13.1, C21.2 (180), C22.1 (180), C22.2 (90), C9.2 (180), FB2.2 (90/270), FB5.1 (180), L2.3, L2.7, L5.2, L5.6, U7.8/9/10, U2.A2.
- **Sides over 1.5 mil, bottom:** C12.2, C23.2, C24.1, C5.1, C5.2, J3.4/6/17/22, R19.1/R19.2 (90, 2.4–3.4), R22.1, R3.3/5/6, R7.1, U4.4/5/6, U5.4, U5.8.
- **Fix:** opening shapes that stop about 0.5 beyond the land edge across the neck, the same mechanism as the existing "mask trim" openings. Or accept it as standard land-plus-expansion behaviour. Under the no-over-polishing rule I'd fix only W1 and W2.
- Lists: `necks_F.txt`, `necks_F_cu.txt`, `necks_B.txt`, `necks_B_cu.txt`. Crops: `M_openplus.png`, `M_pos1.png`, `M_neckB2.png`.

**W4. Top silk runs across 14 vias where the original's ink is missing. Verdict: real, cosmetic.**
- The 14 vias: VU003, VU012, VU016, VU055, VU056, VL020, VL027, VL028, VL046, VL054, VL058, VL062, VL068, VL069.
- On their discs (r &lt; 8) the photo's ink share is 0.00–0.13. Normal tented vias under silk read 0.2–0.72.
- It shows at 1x as round gaps in "PCB5070" (the C, at VL046), "REV8" (the R, at VL058), C1, FB1, FB5, U3, L5, C21/C27, C22 and R2.
- **These vias are tented on the original; the files' tenting is right.** They belong to 54 top vias whose ring looks bare copper with a lighter halo on the mask photo. On the copper photo their rings have the bare-copper colour of the 97 normally tented vias (R−B 17.1 vs 16.4), while finished lands read about −11 (J1). So they were under mask during finishing.
- **Fix (optional):** clip the silk around these 14 via discs (d ≈ 16–17).
- Crops: `M_cream.png`, `M_teal.png`, `M_viacol.png`, `F_btext_fill.png`. Data: `via_class.txt`, `silkvia_F.txt`.

**W5. No paste on P1's 28 lands. Verdict: doubtful; this is your decision.**
- The photo shows P1's fingers silver-white like the soldered lands (mask photo H 93, R−B −39; other soldered lands H 88, R−B −9). They are not gold like J1's never-soldered lands (H 35, R−B +13).
- Fab note 8 calls them solder lands for the plug.
- **Options:** add paste to P1 on both sides if the plug is reflowed, or say in the fab notes that it is hand-soldered.
- Crops: `P1_F.png`, `P1_B.png`.

## Minor (zoom-only or artefacts)

- **U2 silk outline, bottom side:** printed about 7.3 wide (y 437.5–445), drawn 5. The centre matches within 0.3, so about 1.15 per edge. The other three sides are printed 5.5–6 wide, centred within 0.3–0.5. (`F_U2bot2.png`)
- **Board text:** glyph shapes differ (font). For example, the first "0" of 5070 has a wider counter on the original, and the B's counters are filled by ink spread (WHITE 38 + 29 mil²). (`F_0.png`, `F_btext_fill.png`)
- **FB5 web (3.44):** missing on the photo (S 95; FB1/FB2 read 154–162). It is a mask defect; keep the web. (`M_FBwebs.png`)
- **U2 webs C5-C4, B2-B1, A10-A9, C4-B4:** they read like laminate because of the whitish halos round VU059, VL010 and VU013. Artefact.
- **VL041:** its via opening (r 5.6) may be 1–2 mil smaller on the original's right side (copper photo reads copper from r 3.6). Noisy.
- **Convex outline corners** (top-left 45° chamfer, bottom-left corner near (11, 734)): the photos disagree with each other by −7 to +4.6. This is the pipeline's black cut-out; no change.
- **Fab note 9** names U7 and J3 for the thin webs. The thinnest are P1's finger webs (top 1.71 mil = 0.043 mm, bottom 2.41), then U7 at 2.01 (0.051 mm). J3's are 3.2 mil (0.081 mm).

## What I found right

**Mask**
- Land openings on free sides fit: file − photo median +0.5 (IQR 0 to 0.75) on top, 0.0 (−0.75 to 0.5) on the bottom. This includes U2 (2.57), J3 (2.5), the U4 exposed pad and U1's mask-defined diamond.
- P1's finger openings and their webs are present on the photo.
- U7 webs (2.0–4.9) and J3 webs (3.2) are present on the photo.
- The cut-backs round tented vias are right: the U2 and J1 trims, and L2.5/VL023, R2.1/VL037, L8.2/VL045, where the copper photo shows those ring parts as copper (R−B 8–20).
- The 5 open vias are consistent with the copper photo: finished on the land side, copper on the outer ring.
- All 152 bottom vias are tented on the photo, as in the file. VU016 sits inside U5.5's land opening.

**Silk**
- All 25 top and 28 bottom designators sit on the printed ink, with strokes slightly thinner as intended.
- Pin-1 marks are printed: ink share 0.72–0.94 inside the drawn mark against 0.12–0.48 just outside.
- The fab marks on the bottom (UL / 94V-0 style mark and maker/date code, x 450–640, y 520–620) are correctly absent from B.SilkS (0 mil² of silk in that box). The top has no fab marks.

**Outline**
- 30 segments, closed to 0.08 µm, 16.218 × 24.361 mm.
- Straight edges are within −1.1 to +0.6 mil of the board end on the F.Mask photo.
- Tongue sides, dents, notches and shoulders sit on the edge. (`M_edgeF.png`, `M_tongue.png`, `M_Fedgewhite.png`)

**Drills and drill map**
- One tool, 0.147 mm, 153 plated hits; the NPTH file is empty.
- The drill map's 153 marks are all within 1.1 mil of the hits.
- Photo holes:
  - Top copper photo: 148 holes, all on drills, at its known hole offset (+0.60, +1.02); rms 0.36, max 1.65.
  - Bottom copper photo: 147 holes, all on drills, at its offset (−0.69, +0.30); rms 0.41.
  - No hole on either photo lacks a drill; the 2 extra blobs found on the bottom copper photo are laminate gaps, not holes. (`drawing_p2.png`, `M_bholes.png`)

**Paste**
- 176 top and 98 bottom apertures, each equal to its land, none outside the copper.
- None on J1 or P1.

## Orchestrator's decisions (2026-11-25)
- **W1 adopted**: J1.6 / J1.8 mask expansion 0.75 (parts/top.yaml J1 mask_pads; opening d ~36.7: 1Top finished
  disc d 36.28 / 36.30 by measure.py circle, the other J1 land discs 35.2-35.6; 4TopNoMask gold disc 36.2 / 37.2).
- **W2 adopted**: U3.1 / U3.8 open through graphics (GMT16 / GMT17, U3 mask_pads 1 / 8: null): the land body + 2.8,
  the left edge over the foot at the photo's mask edge (U3.1 268.1, U3.8 267.0).
- W3 (openings over necks / wide traces leaving a land, median 1.4-2 mil): **accepted** as the standard land +
  expansion opening (zoom-only; trimming 60+ neck sides would be over-polishing).
- W4 (14 top vias without ink on their disc): **not changed**: those vias belong to the 54 copper-coloured top rings
  the user decided in step 7 are mask defects of this sample (tented by design); the silk is drawn continuous.
- W5 (no paste on P1): **kept** as decided (P1 straddles the tongue; it is soldered after reflow); the fab notes now
  say so ("No solder paste on them ...: P1 is soldered by hand or hot bar after reflow").
- Minor, fab note 9: corrected with re-measured webs (shortest distance between openings on the faithful Gerbers:
  P1 end pad to finger 1.5 / 1.71 (g9m), U7 1.8 / 2.01, P1 fingers 2.6, J3 3.0 / 3.2): "0.043 mm between P1's end
  pads and the next finger, 0.051 mm at U7, 0.066 mm between P1's fingers, 0.081 mm at J3".
