/** Namespace `layers`, Slovak (slovenčina). Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab (KiCad's fabrication layer), MPN, mil,
 * the key names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4),
 * and what arrives as params. "Boardview" is the tab's name. The group names "Fotografie" and "Röntgen" are the words
 * board:photos.text uses. A net is "spoj" (KiCad sk), a track "vodivá cesta". */
export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence (the
   * tooltip "zobraziť panel {name}", common:panel.*; a panel's name keeps its capital there). */
  "panel.label": "Vrstvy a zobrazenie",
  "panel.layers": "Vrstvy",
  "panel.layersInSentence": "Vrstvy",
  /* The panel's groups of layers (legends). */
  "group.copper": "Meď",
  "group.mask": "Spájkovacia maska",
  "group.silk": "Potlač",
  "group.xray": "Röntgen",
  "group.photos": "Fotografie",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Len výkres",
  /* After a layer's name: one letter each for what the entry has, F a photo (fotografia), V KiCad's drawing
   * (výkres); screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "V",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers, "{board} {layer}:
   * {what}" with {what} one of the "what.*" below. */
  "what.photo": "fotografia",
  "what.drawing": "výkres z KiCadu",
  "what.photoPlusDrawing": "fotografia + výkres z KiCadu",
  "what.photoAndDrawing": "fotografia a výkres z KiCadu",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "vykresliť aj {layer}",
  "extra.title": "vykresliť aj túto vrstvu",

  /* What the view shows (three buttons): the photo, both (KiCad's drawing over the photo), KiCad's drawing alone. The
   * swipe line's two sides say "foto" and "KiCad" with the same keys. */
  "mode.photo": "foto",
  "mode.both": "oboje",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "nepriehľadnosť KiCadu {pct} %",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "deliaca čiara (foto | KiCad)",
  "swipe.handle": "Deliaca čiara: potiahnite",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "obrysy súčiastok",
  "outlines.title": "telo každej súčiastky (jej kresba vo vrstve Fab, inak jej montážna oblasť, inak obdĺžnik okolo jej plôšok: ako v Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "súčiastka, MPN alebo spoj; Enter",
  "search.miss": "Na doske {board} nič nezodpovedá „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm, three decimals), a copper zone; {net} the net
   * (or viewer:noNet), {layer} the layer's name. A pad's tooltip has no words of its own. */
  "tip.via": "prekov · {net}",
  "tip.track": "vodivá cesta {width} mm · {net} · {layer}",
  "tip.zone": "zóna · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 je surová röntgenová snímka celej dosky (všetky vrstvy naraz; meď a prekovy tmavé), fotografia vnútorných vrstiev; 2-4 sú jej spracovania (2 globálny kontrast, meď tmavá; 3 + miestny detail; 4 len miestny detail, meď svetlejšia).",
  "help.inner":
    "Fotografie vnútorných vrstiev: obrazec medi sedí; vŕtané otvory sú o ~2-3 mil mimo nakreslených prekovov (posun vnútorných vrstiev u výrobcu originálu).",
  keys:
    "Ukázanie myšou: čo je pod ukazovateľom; kliknutie na plôšku / vodivú cestu / prekov / zónu: jej spoj na každej medenej vrstve; kliknutie na súčiastku: jej vývody. Klávesy: šípky, + / -, 0, Space strana, r / R, h / v, [ ], / hľadanie, Esc, F celá obrazovka.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint": "Kliknite na plôšku, vodivú cestu, prekov alebo zónu a uvidíte jej spoj, alebo na súčiastku a uvidíte jej vývody. Hľadajte podľa súčiastky, MPN alebo spoja.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "v schéme pomenovaný: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; meď na {layers}.",
  /* English writes these two in the plural also for one; Slovak gives its real forms. */
  "count.pads": {
    one: "{count} plôška",
    few: "{count} plôšky",
    many: "{count} plôšky",
    other: "{count} plôšok",
  },
  "count.vias": {
    one: "{count} prekov",
    few: "{count} prekovy",
    many: "{count} prekovu",
    other: "{count} prekovov",
  },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "spodná" button's word (viewer:side.bottom), quoted as a button. */
  "fallback.rotateLeft": "otočiť doľava (R)",
  "fallback.rotateRight": "otočiť doprava (r)",
  "fallback.help.xray":
    "Vnútorné vrstvy senzorových dosiek sa nedali odfotografovať: ich fotografiou je röntgenová snímka celej dosky (všetky vrstvy naraz). X-ray 1 je surová snímka (fotografia vnútorných vrstiev; meď a prekovy tmavé), 2-4 sú jej spracovania (2: jedna globálna krivka kontrastu, meď tmavá; 3: s pridaným miestnym detailom; 4: len miestny detail, meď svetlejšia než okolie). Vnútorná meď bola prečítaná z nich.",
  "fallback.help.photos":
    "Samotná fotografia originálu, zarovnaná na dosku (bez výkresu z KiCadu). Fotografie sú uložené v pohľade zhora: fotografie spodnej strany sa zobrazujú zrkadlovo; tlačidlom „{bottom}“ ich uvidíte ako zdola.",
  "fallback.help.inner":
    "Vnútorné vrstvy boli odfotografované po zbrúsení dosky. Obrazec medi sedí; vŕtané otvory sú na týchto fotografiách o ~2-3 mil mimo nakreslených prekovov (posun vnútorných vrstiev u výrobcu pôvodnej dosky).",
  "fallback.help.bottom": "Všetky fotografie sú uložené v pohľade zhora: spodná vrstva sa zobrazuje zrkadlovo. Tlačidlom „{bottom}“ ju uvidíte ako zdola.",
  "fallback.keys":
    "Ťahanie = posun, koliesko / stiahnutie prstov = zoom, klávesy: šípky, + / -, 0 celá doska, Space strana, r / R otočenie, h / v prevrátenie, [ ] vrstva, F celá obrazovka.",
} satisfies Translation<"layers", "sk">;
