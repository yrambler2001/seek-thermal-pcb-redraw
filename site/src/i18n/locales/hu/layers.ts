/**
 * Namespace `layers`, magyar. Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may
 * translate them): the Layers tab and its fallback without WebGL 2. Keep as they are: KiCad, Fab, MPN, mil, the key
 * names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), and what
 * arrives as params. "Boardview" is the tab's name. No "a" / "az" before a param (it would depend on the param), except
 * before {bottom}, which is this file's own word "alsó" (viewer:side.bottom): "az".
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Rétegek és megjelenítés",
  "panel.layers": "Rétegek",
  "panel.layersInSentence": "rétegek",
  /* The panel's groups of layers (legends). "Röntgen" and "Fényképek" are also named in board:photos.text. */
  "group.copper": "Réz",
  "group.mask": "Forrasztásgátló maszk",
  "group.silk": "Szitanyomat",
  "group.xray": "Röntgen",
  "group.photos": "Fényképek",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Csak rajz",
  /* After a layer's name: one letter each for what the entry has, F a photo (fénykép), R KiCad's drawing (renderelt);
   * screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "R",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers. */
  "what.photo": "fénykép",
  "what.drawing": "KiCad-rajz",
  "what.photoPlusDrawing": "fénykép + KiCad-rajz",
  "what.photoAndDrawing": "fénykép és KiCad-rajz",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "{layer} rajzolása is",
  "extra.title": "ennek a rétegnek a rajzolása is",

  /* What the view shows (three buttons): the photo, both, KiCad's drawing alone (also the swipe line's two sides). */
  "mode.photo": "fénykép",
  "mode.both": "mindkettő",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "KiCad-fedettség {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "elválasztó vonal (fénykép | KiCad)",
  "swipe.handle": "Elválasztó vonal: húzza",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "alkatrész-körvonalak",
  "outlines.title":
    "minden alkatrész teste (a Fab-rajza, ennek híján a helyigény-kontúrja, ennek híján a forrszemeit befoglaló téglalap: ahogy a Boardview-ban)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "alkatrész, MPN, hálózat; Enter",
  "search.miss": "Semmi sem felel meg ennek a keresésnek: „{query}” ({board}).",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone; {net}, {layer}. */
  "tip.via": "via · {net}",
  "tip.track": "vezetősáv {width} mm · {net} · {layer}",
  "tip.zone": "zóna · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "Az X-ray 1 az egész panel nyers röntgenképe (minden réteg egyszerre; a réz és a viák sötétek), a belső rétegek fényképe; a 2-4 ennek renderképei (2 globális kontraszt, sötét réz; 3 + helyi részletek; 4 csak a helyi részletek, világosabb réz).",
  "help.inner":
    "Belső rétegek fényképei: a rézrajzolat egybevág; a fúrt furatok ~2-3 mil eltéréssel ülnek a megrajzolt viák mellett (az eredeti gyártó belső rétegeinek eltolása).",
  keys:
    "Rámutatás: ami a mutató alatt van; kattintás forrszemre / vezetősávra / viára / zónára: a hálózata minden rézrétegen; kattintás alkatrészre: a lábai. Billentyűk: nyilak, + / -, 0, Space oldal, r / R, h / v, [ ], / keresés, Esc, F teljes képernyő.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Kattintson egy forrszemre, vezetősávra, viára vagy zónára a hálózatáért, vagy egy alkatrészre a lábaiért. Keresés alkatrész, MPN vagy hálózat szerint.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "neve a kapcsolási rajzon: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; réz ezeken: {layers}.",
  /* Hungarian says the noun after a number in the singular: both forms read the same. */
  "count.pads": { one: "{count} forrszem", other: "{count} forrszem" },
  "count.vias": { one: "{count} via", other: "{count} via" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "alsó" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "forgatás balra (R)",
  "fallback.rotateRight": "forgatás jobbra (r)",
  "fallback.help.xray":
    "Az érzékelőpanelek belső rétegeit nem lehetett lefényképezni: a fényképük az egész panel röntgenképe (minden réteg egyszerre). Az X-ray 1 a nyers kép (a belső rétegek fényképe; a réz és a viák sötétek), a 2-4 ennek renderképei (2: egy globális kontrasztgörbe, sötét réz; 3: hozzáadott helyi részletekkel; 4: csak a helyi részletek, a réz világosabb a környezeténél). A belső rézrétegeket ezekről olvasták le.",
  "fallback.help.photos":
    "Az eredeti egyetlen fényképe önmagában, a panelhez igazítva (KiCad-rajz nélkül). A fényképek felülnézetben vannak tárolva: az alsó oldal fényképei tükrözve látszanak; az „{bottom}” gombbal alulról nézve láthatja őket.",
  "fallback.help.inner":
    "A belső rétegeket a panel lecsiszolása után fényképezték le. A rézrajzolat egybevág; ezeken a fényképeken a fúrt furatok ~2-3 mil eltéréssel ülnek a megrajzolt viák mellett (az eredeti panel gyártójának belső rétegeltolása).",
  "fallback.help.bottom":
    "Minden fénykép felülnézetben van tárolva: egy alsó réteg tükrözve látszik. Az „{bottom}” gombbal alulról nézve láthatja.",
  "fallback.keys":
    "Húzás = mozgatás, görgő / csippentés = nagyítás, billentyűk: nyilak, + / -, 0 teljes, Space oldal, r / R forgatás, h / v tükrözés, [ ] réteg, F teljes képernyő.",
} satisfies Translation<"layers", "hu">;
