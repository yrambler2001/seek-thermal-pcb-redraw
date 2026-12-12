# Step 8: 3D models of the parts (drafter m3, 2026-11-23)

The user's request: parts shown in KiCad's 3D view. The user's rule: KiCad's own library model where it matches the
part's package exactly; the manufacturer's model where KiCad has none, or where KiCad's differs much (body size,
height, shape); downloads only from the manufacturer's own website. No model for the parts that are not components:
J1 (2 x 5 test / programming pads), TP7 (test pad), H1 (mounting hole).

Written: a `model:` line in 13 footprint files (one per land type that carries a component) and a part-own `model`
for the 13 resistors / inductors / beads on the shared 0402 land type (`parts.yaml`); nothing else changed in those
files. Model files in `A/models/` (listed in `A/models/INDEX.md`): Hirose's model for J3 (downloaded; used in a
copy coloured at the user's request), the user's downloads for J2 and L3 (a coloured copy for J2) and the user's
Taiyo Yuden model for L5 / L2. The two follow-ups of the same day (the user's downloads, connector colours, L2 / L5)
are in the table and in "Follow-up: colours and L2 / L5" below.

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
| L3 | ST ECMF02-4CMX8, QFN-8L 2.5 x 1.2 x 0.5 mm, 0.5 pitch, leads 0.2 x 0.4 (p.7) | ECMF02-4CMX8 from the user's download LIB_ECMF02-4CMX8.zip (SamacSys), rotate [-90, 0, 0], offset z +0.02 mm | the user's download | the part's own package (body + 8 leads, pin 1's corner foot longer); replaces KiCad's scaled DFN-8 stand-in, which was 0.5 mm short | 2.500 x 1.200 x 0.50 mm, the 8 leads on the 8 lands, pin 1's foot at the bottom-left land (the user's dot) |
| J2 | Amphenol FCI 59453-051110ECHLF, 0.5 mm FPC / FFC, side entry, ZIF, bottom contact, 5 pos., 0.90 mm high; black LCP housing, gold-flash contacts (Amphenol product page) | Amphenol's model from the user's download LIB_59453-051110ECHLF.zip (SamacSys), **coloured copy**, rotate [-90, 0, 180], offset y -3.35 mm | the user's download, colours added | KiCad has no model for it; the file has no colours (see below) | 4.000 x 3.600 x 0.900 mm, x centred, the 5 contact tails on the 5 signal lands and both hold-down feet on the side lands (1.20 mm in front of the tails, as ours), cable entry towards the board edge (+y); pin 1 at -x as the footprint's convention (as SamacSys's footprint) |
| L5, L2 | Taiyo Yuden BK20104M121-T, 2.0 x 1.0 x 0.45 mm, 0.5 pitch (spec sheet p.1); black ferrite body, silver terminal bands (TY's photo) | the user's model BK20104M121-T (ferrite body + 8 electrodes, coloured dark / silver), rotate z 90 | the user's download | the part itself, already coloured like it; replaces KiCad's recoloured concave resistor array (see below) | 1.000 x 2.000 x 0.450 mm, the 4 electrodes per side along our land rows and on the lands (L5 rot 0, L2 rot 90) |
| R3 | Panasonic EXB-18V103JX, 1.40 x 0.60 x 0.35 mm, 0.40 pitch, flat terminals (Panasonic catalog "Chip Resistors Array EXB type", 1-Mar-20) | R_Array_Convex_4x0402, scaled 0.6 / 0.7 / 1 | KiCad (closest), scaled | no 0201 x 4 model in KiCad; Panasonic's product / CAD pages in maintenance (2 days) | 0.600 x 1.400 x 0.350 mm; terminal pitch 0.35 instead of 0.40 and convex instead of flat, still on the 8 lands |
| J3 | Hirose DF40C(2.0)-24DS-0.4V(51), 24 contacts at 0.4 mm (drawing EDC3-315166-02); black LCP housing, gold-plated contacts (DF40 catalog) | Hirose's STEP in a **coloured copy** (the user's request, see below), rotate [-90, 0, 90], offset x 0.053 mm, z -0.3575 mm | Hirose product page (`A/models/INDEX.md`), colours changed | KiCad's own footprint for it names a model KiCad 10 does not ship | 7.400 x 3.380 x 1.950 mm, each of the 24 contact tails on its land, tails on the board surface; the model is symmetric both ways (Hirose: no polarity) |

## Parts without a model

- **J1, TP7, H1**: not components (the user's rule).
- (J2 had none in the first round: KiCad has no 5-position 0.5 mm FPC model and Amphenol's file server asks scripts
  for a browser check. The user then downloaded the model package; J2 now has it.)

## Follow-up: colours and L2 / L5 (2026-11-23)

KiCad shows a STEP file's own colours and has no colour setting per model, so a colour can only change in the file.
The real colours were taken from the makers' own data and photos.

- **J3** (the wide 24-pin Hirose board-to-board receptacle, bottom side): the real part has a **black** LCP housing and
  **gold**-plated phosphor-bronze contacts (Hirose DF40 catalog, "Materials / Finish"; Hirose's series photo on the
  product page); no other metal parts (the standard, non-shielded type). Hirose's model is one grey solid (0.41 0.41
  0.41), housing and contacts merged, and Hirose's terms (the zip's Read-me) forbid modifying it without Hirose's
  written permission. First round: not recoloured. **Second round: the user, knowing these terms, decided to have it
  coloured for their own local use**, so J3 now uses a coloured copy (the original stays unchanged in `A/models/`): the
  solid's grey changed to black, and the faces lying within +-0.065 mm (along the row) of one contact centre coloured
  gold (576 faces = 24 contacts x 24 faces; 55 housing faces stay black); the geometry is unchanged; the copy must not
  be redistributed (not in git; noted in the file's header, the model note and `A/models/INDEX.md`). Checked on the
  angled bottom render: black housing, gold contact fingers in the slot and gold tails on the lands, nothing grey left.
  The user's further download `LIB_DF40C-24DS-0.4V_51_.zip` (SamacSys) was checked and **not used**: it is
  DF40C-24DS-0.4V(51), the receptacle for 1.5 mm stacking height, 1.45 mm high, while J3 is DF40C(2.0)-24DS-0.4V(51)
  (parts list), the 2.0 mm stacking receptacle, 1.95 mm high (Hirose's model; DF40 catalog: separate drawings per
  stacking height). Its outline (7.4 x 3.38 mm) and lands are the same, and it is also one grey solid (a TraceParts
  conversion), so it would be 0.5 mm too low and no better in colour. (If the board actually carries the 1.5 mm
  receptacle, that model is the right one: the user can tell by the part's height, ~1.45 vs ~1.95 mm.)
- **J2** (Amphenol 59453): the real part has a **black** housing (glass-filled LCP; slider PPS, black on Amphenol's
  photo), **gold**-flash contacts and tin-coloured metal hold-down tabs (Amphenol product page: "Color - Housing:
  Black", contact and tail plating gold flash over nickel). The user's file has no colours (KiCad showed it light
  grey); its terms (SamacSys `license.txt`) forbid only redistribution as a library part, so a **coloured copy** is
  used: faces lying within +-0.09 mm of a contact centre gold (277 faces), faces of the two hold-down tabs tin (95),
  the rest black (KiCad's own library colours). Checked on the angled render: black housing and slider, gold contact
  fingers in the cable slot and gold tails, tin tabs; the geometry and placement are unchanged.
- **L3**: the user's model carries its own colours (dark grey body, light leads), close to the part; unchanged.
- **L5 / L2** (Taiyo Yuden BK20104M121-T): Taiyo Yuden's product photo shows a **black** ferrite body with rounded
  edges and 4 **silver** terminal bands on each long side, flush with the side and wrapping onto the top and bottom
  with rounded ends (no notches, no bumps); 2.0 x 1.0 x 0.45 mm, 0.5 mm pitch (spec sheet). Taiyo Yuden offers no 3D
  model, KiCad has no ferrite-array model, and KiCad's two 4 x 0402 arrays are resistor arrays (white body, black top
  coat): the concave one (terminals in shallow notches of a full-width body) is nearer to the flush bands than the
  convex one (terminals sticking out of a narrower body, also 0.1 mm too low; compared on a render). First round: KiCad's
  concave array in a copy with a black body. **Second round: the user supplied a model of the part itself**
  (`BK20104M121-T.stp`; Open CASCADE 7.8 export of 2026-11-23, no author or terms stated): a ferrite body 2.00 x 0.97 x
  0.42 mm (dark) and 8 electrode blocks 0.25 x 0.25 x 0.45 mm (silver) at -0.75 / -0.25 / +0.25 / +0.75 mm on both long
  sides, already coloured like the part, used unchanged. Its long axis is the model's x, our land rows run along y:
  rotate z 90 (symmetric, so the sense does not matter). Checked: body 1.000 x 2.000 x 0.450 mm centred on L5 and L2,
  the electrodes along our land rows, each on its land (9.8-19.7 mil from the centre line; lands 11.7-31.7), seated on
  the surface (GLB export and renders). The recoloured KiCad array copy was deleted.

## Could not get (manufacturer models)

Murata (X1: SnapEDA plugin only), TI (U1: Ultra Librarian only), Panasonic (R3: site in maintenance), TDK (L1 / L4:
none offered on the product page). (Taiyo Yuden offers none either; the user supplied L5 / L2's model.) If the user
wants any of these, the same placement check takes a few minutes per part once the STEP file is in `A/models/`.

## Doubtful / for the user

- **Scaled KiCad models** (X1, L1 / L4 heights; R3 body size): they show the datasheet's size, but they are stretched
  copies of another package's model.
- **J3's colour**: a coloured copy of Hirose's model, made at the user's request despite Hirose's terms (local use
  only, must not be redistributed).
- **J3's variant**: DF40C(2.0) (1.95 mm high) as the parts list says; the user's SamacSys download is the 1.5 mm
  variant (1.45 mm), not used.
- **J2's pin 1**: the model's 5 contacts are symmetric in position; its orientation is fixed by the hold-down side, and
  pin 1 at -x follows our footprint's convention (the user did not mark J2's pin 1) and SamacSys's footprint.
- **Terms**: Hirose's model is for personal, non-commercial use only, no redistribution, no modification without
  permission (the coloured copy exists at the user's request); the SamacSys models (J2, L3) must not be redistributed
  as library parts; the user's Taiyo Yuden file states no terms. All stay out of git.
- U2's KiCad model sits its balls 0.01 mm into the board (KiCad's model design), invisible at any zoom.
