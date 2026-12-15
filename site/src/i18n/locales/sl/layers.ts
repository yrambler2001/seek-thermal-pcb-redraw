/** Namespace `layers`, Slovenian (slovenščina). Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab (KiCad's fabrication layer), MPN, mil,
 * the key names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4),
 * and what arrives as params. "Boardview" is the tab's name. The group names "Fotografije" and "Rentgen" are the words
 * board:photos.text uses. */
export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence (the
   * tooltip "prikaži podokno {name}", common:panel.*; a panel's name keeps its capital there). */
  "panel.label": "Sloji in prikaz",
  "panel.layers": "Sloji",
  "panel.layersInSentence": "Sloji",
  /* The panel's groups of layers (legends). */
  "group.copper": "Baker",
  "group.mask": "Spajkalna maska",
  "group.silk": "Sitotisk",
  "group.xray": "Rentgen",
  "group.photos": "Fotografije",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Samo risba",
  /* After a layer's name: one letter each for what the entry has, F a photo (fotografija), R KiCad's drawing
   * (risba); screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "R",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers, "{board} {layer}:
   * {what}" with {what} one of the "what.*" below. */
  "what.photo": "fotografija",
  "what.drawing": "risba iz KiCada",
  "what.photoPlusDrawing": "fotografija + risba iz KiCada",
  "what.photoAndDrawing": "fotografija in risba iz KiCada",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "nariši tudi {layer}",
  "extra.title": "nariši tudi ta sloj",

  /* What the view shows (three buttons): the photo, both (KiCad's drawing over the photo), KiCad's drawing alone. The
   * swipe line's two sides say "foto" and "KiCad" with the same keys. */
  "mode.photo": "foto",
  "mode.both": "oboje",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "neprosojnost risbe {pct} %",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "ločnica (foto | KiCad)",
  "swipe.handle": "Ločnica: povlecite",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "obrisi komponent",
  "outlines.title": "telo vsake komponente (njena risba v sloju Fab, sicer njeno zaščitno območje, sicer okvir okoli njenih otočkov: kot v zavihku Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "oznaka, MPN ali vozlišče; Enter",
  "search.miss": "Na plošči {board} se nič ne ujema z »{query}«.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm, three decimals), a copper zone; {net} the net
   * (or viewer:noNet), {layer} the layer's name. A pad's tooltip has no words of its own. */
  "tip.via": "skoznja luknja · {net}",
  "tip.track": "povezava {width} mm · {net} · {layer}",
  "tip.zone": "območje · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 je surovi rentgenski posnetek celotne plošče (vsi sloji hkrati; baker in skoznje luknje temni), fotografija notranjih slojev; 2-4 so njegove obdelave (2 globalni kontrast, baker temen; 3 + lokalne podrobnosti; 4 samo lokalne podrobnosti, baker svetlejši).",
  "help.inner":
    "Fotografije notranjih slojev: vzorec bakra se ujema; izvrtane luknje so ~2-3 mil zamaknjene od narisanih skoznjih lukenj (zamik notranjih slojev pri izdelovalcu izvirnika).",
  keys:
    "Lebdenje: kaj je pod kazalcem; klik na otoček / povezavo / skoznjo luknjo / območje: vozlišče na vsakem bakrenem sloju; klik na komponento: njeni priključki. Tipke: puščice, + / -, 0, Space stran, r / R, h / v, [ ], / iskanje, Esc, F celozaslonski način.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint": "Kliknite otoček, povezavo, skoznjo luknjo ali območje, da vidite vozlišče, ali komponento, da vidite njene priključke. Iščite po komponenti, MPN ali vozlišču.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "v shemi imenovano: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; baker na {layers}.",
  /* English writes these two in the plural also for one; Slovenian gives its real forms (with the dual). */
  "count.pads": {
    one: "{count} otoček",
    two: "{count} otočka",
    few: "{count} otočki",
    other: "{count} otočkov",
  },
  "count.vias": {
    one: "{count} skoznja luknja",
    two: "{count} skoznji luknji",
    few: "{count} skoznje luknje",
    other: "{count} skoznjih lukenj",
  },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "spodnja" button's word (viewer:side.bottom), quoted as a button. */
  "fallback.rotateLeft": "zasukaj levo (R)",
  "fallback.rotateRight": "zasukaj desno (r)",
  "fallback.help.xray":
    "Notranjih slojev senzorskih plošč ni bilo mogoče fotografirati: njihova fotografija je rentgenski posnetek celotne plošče (vsi sloji hkrati). X-ray 1 je surovi posnetek (fotografija notranjih slojev; baker in skoznje luknje temni), 2-4 so njegove obdelave (2: ena globalna krivulja kontrasta, baker temen; 3: z dodanimi lokalnimi podrobnostmi; 4: samo lokalne podrobnosti, baker svetlejši od okolice). Notranji baker je bil prebran iz njih.",
  "fallback.help.photos":
    "Ena sama fotografija izvirnika, poravnana s ploščo (brez risbe iz KiCada). Fotografije so shranjene v pogledu od zgoraj: fotografije spodnje strani so prikazane zrcalno; z gumbom »{bottom}« jih vidite kot od spodaj.",
  "fallback.help.inner":
    "Notranji sloji so bili fotografirani po brušenju plošče. Vzorec bakra se ujema; izvrtane luknje so na teh fotografijah ~2-3 mil zamaknjene od narisanih skoznjih lukenj (zamik notranjih slojev pri izdelovalcu izvirne plošče).",
  "fallback.help.bottom": "Vse fotografije so shranjene v pogledu od zgoraj: spodnji sloj je prikazan zrcalno. Z gumbom »{bottom}« ga vidite kot od spodaj.",
  "fallback.keys":
    "Vlečenje = premik, kolesce / ščip = povečava, tipke: puščice, + / -, 0 cela plošča, Space stran, r / R zasuk, h / v zrcaljenje, [ ] sloj, F celozaslonski način.",
} satisfies Translation<"layers", "sl">;
