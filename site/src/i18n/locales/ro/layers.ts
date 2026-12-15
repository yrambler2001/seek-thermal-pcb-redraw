/**
 * Namespace `layers`, Romanian (ro). Translated from ../../locales/en/layers.ts (its comments kept): the Layers tab and
 * its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and photo names
 * (F.Cu, In1.Cu, X-ray 1 … 4), Boardview, and what arrives as params. The groups' names are those of
 * board:photos.text (Fotografii, Raze X).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, its name on its collapsed strip, its form inside the tooltip
   * "afișați panoul {name}" (common:panel.*Title). */
  "panel.label": "Straturi și afișare",
  "panel.layers": "Straturi",
  "panel.layersInSentence": "de straturi",
  /* The panel's groups of layers (legends). */
  "group.copper": "Cupru",
  "group.mask": "Mască de lipit",
  "group.silk": "Serigrafie",
  "group.xray": "Raze X",
  "group.photos": "Fotografii",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Doar desen",
  /* After a layer's name: one letter each for what the entry has, F a photo (fotografie), D KiCad's drawing (desen);
   * screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "D",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers. */
  "what.photo": "fotografie",
  "what.drawing": "desen KiCad",
  "what.photoPlusDrawing": "fotografie + desen KiCad",
  "what.photoAndDrawing": "fotografie și desen KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "afișați și {layer}",
  "extra.title": "afișați și acest strat",

  /* What the view shows (three buttons); the swipe line's two sides say "fotografie" and "KiCad" with the same keys. */
  "mode.photo": "fotografie",
  "mode.both": "ambele",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "opacitate KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "linie de comparare (fotografie | KiCad)",
  "swipe.handle": "Linie de comparare: trageți",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "contururile componentelor",
  "outlines.title":
    "corpul fiecărei componente (desenul ei Fab, altfel gabaritul (courtyard), altfel dreptunghiul pad-urilor: ca în Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "componentă, MPN, rețea; Enter",
  "search.miss": "Nimic de pe {board} nu corespunde cu „{query}”.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "via · {net}",
  "tip.track": "traseu {width} mm · {net} · {layer}",
  "tip.zone": "zonă · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 este radiografia brută a întregii plăci (toate straturile deodată; cuprul și via-urile apar întunecate), fotografia straturilor interioare; 2-4 sunt prelucrările ei (2 contrast global, cuprul întunecat; 3 + detaliul local; 4 doar detaliul local, cuprul mai deschis).",
  "help.inner":
    "Fotografiile straturilor interioare: desenul cuprului se aliniază; găurile forate sunt deplasate cu ~2-3 mil față de via-urile desenate (decalajul straturilor interioare de la fabricarea originalului).",
  keys:
    "Cursor deasupra: ce se află sub indicator; clic pe un pad / traseu / via / zonă: rețeaua lui pe fiecare strat de cupru; clic pe o componentă: pinii ei. Taste: săgeți, + / -, 0, Space fața, r / R, h / v, [ ], / căutare, Esc, F ecran complet.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Faceți clic pe un pad, traseu, via sau zonă pentru rețeaua lui, ori pe o componentă pentru pinii ei. Căutați după componentă, MPN sau rețea.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "în schemă se numește: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; cupru pe {layers}.",
  /* Real Romanian forms (English writes the plural for one too). */
  "count.pads": { one: "{count} pad", few: "{count} pad-uri", other: "{count} de pad-uri" },
  "count.vias": { one: "{count} via", few: "{count} via-uri", other: "{count} de via-uri" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "rotire la stânga (R)",
  "fallback.rotateRight": "rotire la dreapta (r)",
  "fallback.help.xray":
    "Straturile interioare ale plăcilor de senzor nu au putut fi fotografiate: fotografia lor este o radiografie a întregii plăci (toate straturile deodată). X-ray 1 este imaginea brută (fotografia straturilor interioare; cuprul și via-urile apar întunecate), 2-4 sunt prelucrările ei (2: o singură curbă de contrast globală, cuprul întunecat; 3: cu detaliul local adăugat; 4: doar detaliul local, cuprul mai deschis decât ce îl înconjoară). Cuprul interior a fost citit din ele.",
  "fallback.help.photos":
    "O singură fotografie a originalului, aliniată la placă (fără desen KiCad). Fotografiile sunt stocate în vedere de sus: fotografiile feței inferioare apar în oglindă; folosiți „{bottom}” pentru a le vedea ca de dedesubt.",
  "fallback.help.inner":
    "Straturile interioare au fost fotografiate după șlefuirea plăcii. Desenul cuprului se aliniază; pe aceste fotografii, găurile forate sunt deplasate cu ~2-3 mil față de via-urile desenate (decalajul straturilor interioare de la fabricarea plăcii originale).",
  "fallback.help.bottom":
    "Toate fotografiile sunt stocate în vedere de sus: un strat de pe fața inferioară apare în oglindă. Folosiți „{bottom}” pentru a-l vedea ca de dedesubt.",
  "fallback.keys":
    "Tragere = deplasare, rotiță / ciupire = zoom, taste: săgeți, + / -, 0 încadrare, Space fața, r / R rotire, h / v oglindire, [ ] strat, F ecran complet.",
} satisfies Translation<"layers", "ro">;
