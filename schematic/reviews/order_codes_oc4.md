# Order code for S206_full J1, the not-fitted 12-contact FPC land (agent oc4, 2026-12-04)

The user's request: "order codes on the schematic for all parts". oc3 left J1 without a code. Its answer was "no code";
the user replied "fpc connector??". Brief: search the makers' own drawings, not only KiCad's library, for a current
12-way 0.5 mm FPC connector whose recommended land matches FPC12_P0.5_TABS within ~0.1 mm.

**Result: Amphenol FCI 59453-121110EDHLF** (SFVL series: 12 contacts, bottom contact, 0.9 mm high, back flip, long
solder tail, tape and reel of 5000). This is the 12-way member of the family the boards already use: A, B and C's
J2 is 59453-051110ECHLF. Status: Active at Digi-Key, 8,282 in stock (2026-12-04).

Written: `schematic/rename/catalogue_oc4.yaml` (1 line, refs ["S206_full:J1"], value kept "FPC 12P 0.5mm"). No decision file
changed. J1 stays DNP: the code says what the land is for, not that it is fitted.

Why oc3 missed it: KiCad 10's Connector_FFC-FPC library has no Amphenol 59453 / SFVL footprint, so `fpc_scan.py`
never compared it.

## 1. The land against the maker's recommended layout (mm)

Sources:
- Ours: FPC12_P0.5_TABS (sensors_common/footprints), photo accuracy about +-0.03.
- Maker: the 59453 customer drawing Rev G (2024-04-22), sheet 5 "Recommended PCB layout (component side)" and the
  sheet 2 table for n = 12 (A 5.5, B 7.0, C 7.5, D 6.5, E 5.8). Local copy:
  `datasheets/59453-051110ECHLF/59453_drawing_RevG.pdf` of https://cdn.amphenol-cs.com/media/wysiwyg/files/drawing/59453.pdf.
- For reference: B's and C's J2, the same family fitted (59453-051110ECHLF, 5 ways), as measured in their own land types.

"Far end" is the contact end away from the tabs. "Near end" is the end facing the tabs.

| Feature | J1 (ours) | 59453 recommended, n = 12 | Δ | B J2 (meas.) | C J2 (meas.) |
|---|---|---|---|---|---|
| contact pitch | 0.500 (fit 0.4997) | 0.5 | 0 | 0.5 | 0.5 |
| contact land width | 0.272 | 0.30 | -0.03 | 0.283 | 0.293 |
| contact land length | 0.975 | 1.40 | **-0.43** | 0.923 | 0.926 |
| tab land width (across the row) | 0.493 | 0.52 | -0.03 | 0.457 | 0.50 |
| tab land length (along the insertion axis) | 0.961 | 1.00 | -0.04 | 0.948 | 1.00 |
| tab centre beyond the last contact | 0.80 | 0.74 | +0.06 | 0.745 | 0.742 |
| tabs' outer spacing (C) | 7.58 | 7.50 | +0.08 | 3.95 (C 4.0) | 3.99 (C 4.0) |
| tabs' inner spacing | 6.60 | 6.46 | +0.14 | | |
| contacts' far end to the tabs' far edge (depth) | 2.55 | 2.65 | -0.10 | 2.12 | 2.14 |
| gap, contacts' near end to the tabs' near edge | 0.61 | 0.25 | **+0.36** | 0.25 | 0.21 |
| tab centre to the contacts' far end | 2.07 | 2.15 | -0.08 | 1.65 | 1.64 |
| tab centre to the contacts' near end | 1.09 | 0.75 | +0.34 | 0.72 | 0.72 |

The tabs agree with the maker's layout within 0.04 in size. Their position along the insertion axis agrees within 0.08,
and their spacing within 0.06 per side. The contact row's far end agrees within 0.10.

The contact land is not the maker's full 1.4 land. It is a trimmed copy that lies wholly inside it: 0.33 shorter at the
near end and 0.10 shorter at the far end. B's and C's J2 trim the same recommended land too, by 0.47-0.53 at the far end
and 0.0-0.05 at the near end. So shortened contact lands are this board maker's style for the 59453.

**Why the long tail (D), not the short tail (C).** The drawing gives the tail length on sheet 2, Fig. 1: the tail
reaches 0.4 beyond the housing's rear face on 59453-xx111**C**HLF (F 3.6) and 0.8 on 59453-xx111**D**HLF (F 4.0). The
same tail starts at the housing, so the long tail's tip lies 0.4 farther from the tabs.
- Sheet 5 draws the tail inside the land with its tip about 0.30 inside the land's far end (scaled from the drawing).
  That puts the tip about 1.85 from the tab centre, which is the long tail's position.
- B's and C's J2 (short tail, fitted) end their land 1.64-1.65 from the tab centre, about 0.2 beyond the short tail's
  tip (about 1.45).
- J1's land is B's land moved 0.39-0.40 away from the tabs: far end 2.07 instead of 1.65, near end 1.09 instead of
  0.72, length +0.05. That is exactly the 0.4 extra tail length. It keeps the same ~0.2 margin beyond the long tail's
  tip (2.07 - 1.85 = 0.22).
- A short-tail ECHLF on J1 would still solder. Its foot (about 1.02-1.45 from the tab centre) would sit on the land's
  first 0.36, with 0.07 hanging off the near end and a 0.6 toe of bare land beyond it. It is the fallback (section 3).

The hold-down foot of the 5-way model (C/models, Amphenol's STEP) sits on the tab land's centre: 0.75 beyond the last
contact. For 12 ways that is +-3.50. J1's tab land spans +-3.30 .. +-3.79, so the foot sits inside it with margins of
0.12 inside and 0.21 outside.

## 2. Orientation, contact side, and what it means on the board

- **Contact side.** The 12-way SFVL exists only as bottom contact (59453-12**1**110...). The top-contact
  59453-xx2110 is made in 4 / 5 / 6 / 8 ways only. In bottom contact, the FPC's conductive side faces the PCB.
- **Lead exit and FPC entry.** The solder tails leave the housing's rear. The fixing tabs sit just in front of the
  tails, and the housing's front (the FPC entry) lies 1.65 beyond the tabs' far edge. On J1 that means:
  - the tails go to the contact lands at board x 492-530, on the left;
  - the FPC enters from +x (the P3 side);
  - the housing (B = 7.0 wide, about 3.5 deep) would span about x 520-657, y 181-456 mil.
- **Traces.** The board's traces leave each contact land at its near end, under the housing, toward the tabs. B's and
  C's J2 are routed the same way.
- **J1 cannot be fitted together with P3.** The J1 housing would cover P3's left row (x 572-610) and half of P3's body
  (P3 centre x 638). J1 is therefore an assembly option instead of P3, carrying P3's even-row signals as its traces
  show. It fits the photo: P3 is fitted, J1's lands were only paste-printed.
- **Pin 1.** In the drawing's component-side view, No. 1 is on the left (contacts above, tabs below). On J1 it
  depends on the board's bottom-side mirror convention, which I did not check. If the photo frame is the camera's view
  of the bottom face, No. 1 falls on the land at y 426.6, which is J1.1 already (fp3b's convention). Step 4 / the nets
  decide; the order code does not depend on it.

## 3. The code and its status

| | |
|---|---|
| order code | **59453-121110EDHLF** (12 contacts, 1 = bottom contact, 1 = standard, 1 = gold, 0E, D = long solder tail, HLF = halogen and lead free; 5000 pcs per reel) |
| maker | Amphenol FCI (Amphenol ICC); series SFVL |
| datasheet | https://cdn.amphenol-cs.com/media/wysiwyg/files/drawing/59453.pdf (customer drawing Rev G, local copy above). The series datasheet is https://cdn.amphenol-cs.com/media/wysiwyg/files/documentation/datasheet/flex/flexconnectors_050mm_sfvl.pdf (read via Digi-Key's copy). |
| description | FPC connector 12 contacts 0.5 mm + 2 fixing tabs, bottom contact, 0.9 mm high, back flip, long solder tail |
| rating | 0.4 A, 50 V, FPC 0.2 mm thick (SFVL datasheet) |
| status | Active: Digi-Key 609-5796-1-ND (cut tape) / -2-ND (reel), "12 Position FPC Connector Contacts, Bottom 0.50 mm Surface Mount, Right Angle", series SFVL, height 0.88 mm, Flip Lock, 8,282 in stock, 14 weeks (https://www.digikey.com/en/products/result?keywords=59453-121110EDHLF, read 2026-12-04). On the drawing's sheet 1 (Rev G) it is not EOL; only the top-contact D types are struck out as EOL. It is not marked "Preferred"; the ECHLF types are. |
| fallback | 59453-121110ECHLF (short tail, "Preferred"). Same recommended layout; Digi-Key Active, 14,026 in stock, 14 weeks (read 2026-12-04). It fits the land less well (section 1). |

The SFVL datasheet says: "0.5MM PITCH ZIF RIGHT ANGLE", "a back side flip actuator", 0.9 mm height, 4 to 13
contacts, and part number 59453-XX 1 1 1 0E C/D HLF (1 bottom contact, C short / D long solder tail).

## 4. The other makers' 12-way patterns (none matches)

Four reader agents went through the makers' drawings, and I checked FH34SRJ myself. All numbers are for 12 ways, in
mm. Δ is theirs minus ours.

| Part | Contact W x L | Tab W x L | Tab centre behind the contact centre (ours 1.58) | Tab centre beyond the last contact (ours 0.80) | Depth (ours 2.55) |
|---|---|---|---|---|---|
| Hirose FH33-12S-0.5SH(10) (1.2 high, front flip) | 0.30 x 0.65 | 0.55 x 0.80 | 2.08 (+0.50) | 0.93 (+0.13) | 2.80 (+0.25) |
| I-PEX MINIFLEX 5-BFN II 20542-012E-01 (1.0 high, back flip) | 0.30 x 0.80 | 0.40 x 1.00 | 2.30 (+0.72) | 0.825 (+0.03) | 3.20 (+0.65) |
| Omron XF2L-1225-1A (1.2 high, slide; discontinued) | 0.25 x 1.0 | 1.0 x 1.34 | ~1.72 (+0.14) | 2.39 (+1.59) | ~2.89 (+0.34) |

These are the three closest after the 59453. Each fails by 0.5 mm or more somewhere.

Also not matching:
- **Hirose:**
  - FH19C/FH19SC: depth 3.30, behind 2.50.
  - FH34SRJ: contacts 0.3 x 0.8, nails 3.3 behind.
  - FH52, FH12, FH28, FH63/FH63S, FH65, FH40: depth 3.8-7.4 or no 12-way.
  - FH41: no 12-way.
  - FH35, FH43B, FH58: not 0.5 mm pitch.
- **Molex:**
  - 503480: tabs 0.79 beyond, but depth 3.50 and contacts 0.70.
  - 505110 / 505278, 51296, 54548, 52745 / 52746, 51281, 52892: depth 3.05-5.9 and/or tabs 1.3-2.6 long.
  - 502244: no 12-way.
  - 503566 / 501912: not 0.5 mm pitch.
- **JAE:** FA10 / FA5: no 12-way. FF08: 0.4 mm. FF05 / FF14 / FF18 are Fujikura/DDK series: FF14 depth 4.3, FF18 0.4 mm.
- **Omron:** XF2M, XF3M: depth 5.0-5.2.
- **Kyocera:** 6809: the common 0.30 x 0.80 / 0.40 x 0.80 / depth 3.30 back-flip land. 6811, 6298, 6284: no match.
  6807 / 6813 / 6816 are not in Kyocera's current 0.5 mm list.
- **Panasonic:** Y5B / Y5BW AYF531235: depth 3.30, behind 2.50. Y3B: 0.3 mm. No YF FPC series found.
- **JST:** FHSY: depth 3.26. FLZ, FHHS (40-way only) and the other 0.5 mm series: no match.
- **Amphenol:** F32R / F32J, SFV, F31G, F331: no match. F32Q: checked by oc3.
- **TE:** 1-2495219-2, 2328702, 1-1734592-2, 1-2492111-2: no match.
- **Würth:** 687112182122 and other 6871xx: no match.
- **GCT:** FFC2B10 / FFC2B28 / FFC2B20-35: no match. These include the widespread 0.30 x 0.80 contacts, 0.40 x 0.80
  tabs, depth 3.30 back-flip land, which is 0.75 deeper than ours.

**Hot-bar FPC tail.** This is no longer needed as an explanation. The tabs have the 59453's own tab size and position
(within 0.04 / 0.08), and the land follows the same board maker's 59453 rule as B's and C's J2. A connector fits the
land better than a soldered tail.

## 5. Notes for the merge

- Supersedes oc3 section 3's J1 row and its question Q2. Also supersedes the comment in `schematic/rename/order_codes.yaml`
  line 51 ("S206_full J1: lands only, no connector fitted (any 12-contact ... would fit)").
- **Value.** The value stays "FPC 12P 0.5mm" (brief). A, B and C's J2 carry the code as their value
  (59453-051110ECHLF); with the code merged, the one-form rule may want J1's value to be 59453-121110EDHLF too. That
  is an orchestrator / user decision; not done here.
- **Model and datasheet.** The family's 3D model and datasheet are already local, from board A's J2. A 12-way
  long-tail model would be Amphenol's own STEP for 59453-121110EDHLF; not fetched (no downloads).
- **Footprint.** FPC12_P0.5_TABS stays as measured. It is not the maker's layout, but it is the board's: contacts
  trimmed, tabs at +-3.55 instead of the drawing's +-3.49.
- **Sources read 2026-12-04.** The local drawing (sheets 1, 2, 5, rendered at 400 dpi). Digi-Key's search pages for
  59453-121110EDHLF and 59453-121110ECHLF. The SFVL datasheet (Digi-Key's copy). The other families: makers' or
  distributors' PDFs, read by four agents (Hirose: rs-online / chipdip / octopart copies; Molex: datasheetarchive /
  octopart copies; Kyocera ele.kyocera.com; I-PEX i-pex.com; Panasonic, chipdip copy; JST jst-mfg.com; Omron
  omronfs.omron.com; GCT gct.co; Würth we-online.com; TE te.com; Amphenol, JLCPCB copies). hirose.com, molex.com
  and amphenol-cs.com refuse automated reads.
- **Files.** No downloads by hand and no sign-ins. WebFetch kept its own copies of the PDFs it read in the session's
  tool-results folder.
