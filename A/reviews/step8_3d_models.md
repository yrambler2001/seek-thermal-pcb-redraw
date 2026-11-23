# Step 8: 3D models of the parts (drafter m3, 2026-11-23)

The user's request: parts shown in KiCad's 3D view. The user's rule: KiCad's own library model where it matches the
part's package exactly; the manufacturer's model where KiCad has none, or where KiCad's differs much (body size,
height, shape); downloads only from the manufacturer's own website. No model for the parts that are not components:
J1 (2 x 5 test / programming pads), TP7 (test pad), H1 (mounting hole).

Written: a `model:` line in 12 footprint files (one per land type that carries a component) and a part-own `model`
for the 13 resistors / inductors / beads on the shared 0402 land type (`parts.yaml`); nothing else changed in those
files. One manufacturer model downloaded (Hirose, J3), listed in `A/models/INDEX.md`.

## How the models were chosen and checked

- Package and body size from the datasheets in `datasheets/` (page numbers in each decision note) or the
  manufacturer's product page; KiCad's model size from the STEP file itself (its vertices) and from KiCad's footprint
  of the same package (which pads the model was made for). "Exact" = same package, body size and pitch, height within
  ~10 %.
- Where the manufacturer's model could not be had (third-party portals, site down, none offered), KiCad's closest
  model is used. Where that model's size differs from the datasheet, it is **scaled** to the datasheet's body (the
  decision's `scale`), so the 3D view shows the right size; each case is listed below.
- Placement: KiCad's own GLB export of the private build (every model in board coordinates), converted to each
  footprint's own coordinates: body extent and centre, the plane the model sits on, which lands its terminals touch,
  and the pin-1 mark of KiCad's generated IC models. Then kicad-cli renders top, bottom and angled (-35, 0, 30), and
  close-up crops of every non-chip part. The build: 0 PROBLEM lines, `readback check: 0 differences` (it also compares
  each part's model with the decision).
- KiCad conventions found on the way (for whoever touches these again): KiCad applies a model's `rotate` with the
  opposite sign (z +90 turns the model clockwise seen from the top; x -90 stands a y-up model upright); a bottom part
  is flipped top-to-bottom (its footprint's local y is mirrored), model included.

## The models

All bodies are centred on their footprint origin within 0.01 mil and sit on the board surface (top parts on F.Cu's
side, bottom parts on B.Cu's side); "lands" = the terminals touch every land of the part.

| Part(s) | Package (datasheet) | Model | Source | Why | Placement check |
|---|---|---|---|---|---|
| 19 capacitors (C1 C2 C3 C6 C8 C9 C10 C12 C13 C14 C19 C20 C21 C22 C23 C24 C25 C26 C27) | 0402, 1.0 x 0.5 x 0.5 mm (C2 / C14 Murata GRM155: thickness code 5 = 0.5 mm; the rest: standard 0402 MLCC) | C_0402_1005Metric (the land type's model) | KiCad | exact | 1.000 x 0.500 x 0.500 mm, lands |
| 10 resistors (R1 R2 R4 R8 R9 R19 R22 R24 R25 R26) | 0402, 1.0 x 0.5 x 0.35 mm (standard thick-film resistor; no MPN) | R_0402_1005Metric (part's own model) | KiCad | exact | 1.000 x 0.500 x 0.350 mm, lands |
| L7, L6 | Samsung CIM05U601NC, 0402 bead 1.0 x 0.5 x 0.5 mm (series size; Samsung's page for the obsolete part is gone) | L_0402_1005Metric (part's own) | KiCad | matches | 1.000 x 0.500 x 0.500 mm, lands |
| L27 | TDK MLF1005G2R2JT000, 1.0 x 0.5 x 0.5 mm (catalog p.5) | L_0402_1005Metric (part's own) | KiCad | exact | 1.000 x 0.500 x 0.500 mm, lands (bottom) |
| L1, L4 | TDK MPZ1608S121ATAH0, 1.6 x 0.8 x **0.6** mm (TDK product page) | L_0603_1608Metric, height scaled 0.75 | KiCad, scaled | KiCad's is 0.8 mm high (33 % taller); TDK offers no 3D model | 1.600 x 0.800 x 0.600 mm, terminals on the inner parts of the larger lands |
| L8 | TDK MLZ2012M2R2HT000, 2.0 x 1.25 x 1.25 mm (catalog p.1 / p.11) | L_0805_2012Metric | KiCad | exact | 2.000 x 1.250 x 1.250 mm, lands |
| U2 | NXP LPC4330FET100, TFBGA100 SOT926-1, 9 x 9 mm, 0.8 mm pitch, max 1.2 mm (p.143) | TFBGA-100_9.0x9.0mm_Layout10x10_P0.8mm | KiCad | same package (1.11 mm high; its ball / body split differs from NXP's nominal, hidden under the body) | 9.000 x 9.000 mm, each of the 100 balls on its land, A1 mark at ball A1 = board bottom-left (the user's red 1) |
| X1 | Murata XRCGB24M000F0L00R0, 2.0 x 1.6 x **0.65** mm (spec p.3) | Crystal_SMD_2016-4Pin_2.0x1.6mm, height scaled 0.7 | KiCad, scaled | KiCad's is 0.93 mm high (43 % taller); Murata's 3D data only via SnapEDA (not used) | 2.000 x 1.600 x 0.651 mm, 4 terminals on the 4 lands (model has no pin-1 mark) |
| U5 | Winbond W25Q32JVZPIQ, WSON 6x5 (ZP), 0.75 mm, 1.27 pitch, EP 3.4 x 4.3 (p.69) | WSON-8-1EP_6x5mm_P1.27mm_EP3.4x4.3mm | KiCad | exact | 6.000 x 4.980 x 0.750 mm, 8 lands, pin-1 dimple at pin 1 (the user's mark, bottom-left seen from the top) |
| U4 | TI TPS62590DRV, WSON-6 DRV0006D 2 x 2 mm, 0.65 pitch, 0.7-0.8 mm, EP 1.0 x 1.6 (p.24) | WSON-6-1EP_2x2mm_P0.65mm_EP1x1.6mm, rotate z -90 | KiCad | same package (0.82 mm incl. its pin-1 mark) | 1.98 x 2.00 mm, terminals at x -25.6 / 0 / +25.6 mil on both rows, pin-1 dimple at pin 1 (the user's mark, top-left seen from the top) |
| U1 | TI LP5907SNX, X2SON-4 DQN0004A 1 x 1 mm, 0.65 pitch, max 0.4 mm, diamond thermal pad (p.49) | OnSemi_XDFN4-1EP_1.0x1.0mm_EP0.52x0.52mm, rotate z -90 | KiCad (closest) | KiCad's own X2SON-4 footprint names a model KiCad 10 does not ship; TI's model only via Ultra Librarian (not used). The OnSemi XDFN4 has the same outline (1 x 1 mm, 0.65 pitch, diamond pad, 0.385 mm) | 1.000 x 1.002 x 0.385 mm, terminals on the land columns, pin-1 dimple at pin 1 (the user's mark) |
| L3 | ST ECMF02-4CMX8, QFN-8L **2.5** x 1.2 x 0.5 mm, 0.5 pitch (p.7) | DFN-8_2x2mm_P0.5mm, rotate z -90, scaled 0.6 across / 1 along / 0.5435 high | KiCad (closest), scaled | no 2.5 x 1.2 mm 8-lead model in KiCad; ST's model only via UltraLibrarian / SamacSys (not used) | 1.98 x 1.20 x 0.50 mm: **0.25 mm short at each end** (scaling it to 2.5 mm would move the leads off the 0.5 mm lands), leads on the 8 lands, pin-1 dimple on the pin-1 side (the user's dot) |
| L5, L2 | Taiyo Yuden BK20104M121-T, 2.0 x 1.0 x 0.45 mm, 0.5 pitch (spec sheet p.1) | R_Array_Concave_4x0402 | KiCad (closest) | no ferrite-array model in KiCad, none from Taiyo Yuden; this 4 x 0402 array has the same size, height and pitch (terminal shape not compared: TY's drawing is an image) | 1.000 x 2.000 x 0.450 mm, 8 lands (L5 rot 0, L2 rot 90) |
| R3 | Panasonic EXB-18V103JX, 1.40 x 0.60 x 0.35 mm, 0.40 pitch, flat terminals (Panasonic catalog "Chip Resistors Array EXB type", 1-Mar-20) | R_Array_Convex_4x0402, scaled 0.6 / 0.7 / 1 | KiCad (closest), scaled | no 0201 x 4 model in KiCad; Panasonic's product / CAD pages in maintenance (2 days) | 0.600 x 1.400 x 0.350 mm; terminal pitch 0.35 instead of 0.40 and convex instead of flat, still on the 8 lands |
| J3 | Hirose DF40C(2.0)-24DS-0.4V(51), 24 contacts at 0.4 mm (drawing EDC3-315166-02) | Hirose's STEP, rotate [-90, 0, 90], offset x 0.053 mm, z -0.3575 mm | Hirose product page (`A/models/INDEX.md`) | KiCad's own footprint for it names a model KiCad 10 does not ship | 7.400 x 3.380 x 1.950 mm, each of the 24 contact tails on its land, tails on the board surface; the model is symmetric both ways (Hirose: no polarity) |

## Parts without a model

- **J1, TP7, H1**: not components (the user's rule).
- **J2** (Amphenol FCI 59453-051110ECHLF, 0.5 mm FPC / FFC side-entry ZIF connector, 5 positions, bottom contact):
  KiCad has no model for it, and none for any 5-position 0.5 mm FPC connector (its only 0.5 mm FPC models are the
  Hirose FH12 series, 6 positions and up, much wider and deeper: mounting tabs at +-3.15 mm vs our +-1.74 mm), so a
  KiCad stand-in would show a clearly wrong connector. Amphenol's product page links its STEP model directly, but
  the file server answers scripts with a browser check (Cloudflare), which was not bypassed. **To add it:** open the
  product page (https://www.amphenol-cs.com/product/59453051110echlf.html), click "3D Model (STP)", put the `.stp`
  from the zip into `A/models/`, and its placement can then be set and checked the same way (about 10 minutes).

## Could not get (manufacturer models)

Murata (X1: SnapEDA plugin only), ST (L3: UltraLibrarian / SamacSys only), TI (U1: Ultra Librarian only), Panasonic
(R3: site in maintenance), Taiyo Yuden (L5 / L2: none offered), TDK (L1 / L4: none offered on the product page),
Amphenol (J2: browser check, see above). If the user wants any of these, the same placement check takes a few
minutes per part once the STEP file is in `A/models/`.

## Doubtful / for the user

- **Scaled KiCad models** (X1, L1 / L4 heights; L3, R3 body sizes): they show the datasheet's size, but they are
  stretched copies of another package's model; L3's body is still 0.5 mm shorter than the part.
- **Hirose's terms** for its model: personal, non-commercial use only, no redistribution (the file stays out of git).
- U2's KiCad model sits its balls 0.01 mm into the board (KiCad's model design), invisible at any zoom.
