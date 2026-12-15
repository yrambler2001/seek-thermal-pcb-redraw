/** Namespace `layers`, Czech (čeština). Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab (KiCad's fabrication layer), MPN, mil,
 * the key names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4),
 * and what arrives as params. "Boardview" is the tab's name. The group names "Fotografie" and "Rentgen" are the words
 * board:photos.text uses. */
export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence (the
   * tooltip "zobrazit panel {name}", common:panel.*; a panel's name keeps its capital there). */
  "panel.label": "Vrstvy a zobrazení",
  "panel.layers": "Vrstvy",
  "panel.layersInSentence": "Vrstvy",
  /* The panel's groups of layers (legends). */
  "group.copper": "Měď",
  "group.mask": "Nepájivá maska",
  "group.silk": "Potisk",
  "group.xray": "Rentgen",
  "group.photos": "Fotografie",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Jen výkres",
  /* After a layer's name: one letter each for what the entry has, F a photo (fotografie), V KiCad's drawing
   * (výkres); screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "V",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers, "{board} {layer}:
   * {what}" with {what} one of the "what.*" below. */
  "what.photo": "fotografie",
  "what.drawing": "výkres z KiCadu",
  "what.photoPlusDrawing": "fotografie + výkres z KiCadu",
  "what.photoAndDrawing": "fotografie a výkres z KiCadu",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "vykreslit také {layer}",
  "extra.title": "vykreslit také tuto vrstvu",

  /* What the view shows (three buttons): the photo, both (KiCad's drawing over the photo), KiCad's drawing alone. The
   * swipe line's two sides say "foto" and "KiCad" with the same keys. */
  "mode.photo": "foto",
  "mode.both": "obojí",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "neprůhlednost KiCadu {pct} %",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "dělicí čára (foto | KiCad)",
  "swipe.handle": "Dělicí čára: táhněte",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "obrysy součástek",
  "outlines.title": "tělo každé součástky (její kresba ve vrstvě Fab, jinak její ochranná zóna, jinak obdélník kolem jejích plošek: jako v Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "součástka, MPN, síť; Enter",
  "search.miss": "Na desce {board} nic neodpovídá „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm, three decimals), a copper zone; {net} the net
   * (or viewer:noNet), {layer} the layer's name. A pad's tooltip has no words of its own. */
  "tip.via": "prokov · {net}",
  "tip.track": "spoj {width} mm · {net} · {layer}",
  "tip.zone": "zóna · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 je surový rentgenový snímek celé desky (všechny vrstvy najednou; měď a prokovy tmavé), fotografie vnitřních vrstev; 2-4 jsou jeho zpracování (2 globální kontrast, měď tmavá; 3 + místní detail; 4 jen místní detail, měď světlejší).",
  "help.inner":
    "Fotografie vnitřních vrstev: obrazec mědi sedí; vrtané otvory jsou o ~2-3 mil mimo nakreslené prokovy (posun vnitřních vrstev u výrobce originálu).",
  keys:
    "Najetí: co je pod ukazatelem; klik na plošku / spoj / prokov / zónu: její síť na každé vrstvě mědi; klik na součástku: její vývody. Klávesy: šipky, + / -, 0, Space strana, r / R, h / v, [ ], / hledání, Esc, F celá obrazovka.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint": "Klikněte na plošku, spoj, prokov nebo zónu a uvidíte její síť, nebo na součástku a uvidíte její vývody. Hledejte podle součástky, MPN nebo sítě.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "ve schématu pojmenována: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; měď na {layers}.",
  /* English writes these two in the plural also for one; Czech gives its real forms. */
  "count.pads": {
    one: "{count} ploška",
    few: "{count} plošky",
    many: "{count} plošky",
    other: "{count} plošek",
  },
  "count.vias": {
    one: "{count} prokov",
    few: "{count} prokovy",
    many: "{count} prokovu",
    other: "{count} prokovů",
  },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "spodní" button's word (viewer:side.bottom), quoted as a button. */
  "fallback.rotateLeft": "otočit doleva (R)",
  "fallback.rotateRight": "otočit doprava (r)",
  "fallback.help.xray":
    "Vnitřní vrstvy senzorových desek nebylo možné vyfotografovat: jejich fotografií je rentgenový snímek celé desky (všechny vrstvy najednou). X-ray 1 je surový snímek (fotografie vnitřních vrstev; měď a prokovy tmavé), 2-4 jsou jeho zpracování (2: jedna globální křivka kontrastu, měď tmavá; 3: s přidaným místním detailem; 4: jen místní detail, měď světlejší než okolí). Vnitřní měď byla přečtena z nich.",
  "fallback.help.photos":
    "Jedna fotografie originálu samotná, zarovnaná na desku (bez výkresu z KiCadu). Fotografie jsou uložené v pohledu shora: fotografie spodní strany se zobrazují zrcadlově; tlačítkem „{bottom}“ je uvidíte jako zespodu.",
  "fallback.help.inner":
    "Vnitřní vrstvy byly vyfotografovány po zbroušení desky. Obrazec mědi sedí; vrtané otvory jsou na těchto fotografiích o ~2-3 mil mimo nakreslené prokovy (posun vnitřních vrstev u výrobce původní desky).",
  "fallback.help.bottom": "Všechny fotografie jsou uložené v pohledu shora: spodní vrstva se zobrazuje zrcadlově. Tlačítkem „{bottom}“ ji uvidíte jako zespodu.",
  "fallback.keys":
    "Tažení = posun, kolečko / sevření prstů = zoom, klávesy: šipky, + / -, 0 celá deska, Space strana, r / R otočení, h / v převrácení, [ ] vrstva, F celá obrazovka.",
} satisfies Translation<"layers", "cs">;
