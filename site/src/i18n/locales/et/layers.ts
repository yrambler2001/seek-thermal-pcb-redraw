/**
 * Namespace `layers`, eesti. Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may translate
 * them): the Layers tab and its fallback without WebGL 2. Keep as they are: KiCad, Fab, MPN, mil, the key names
 * (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), and what arrives
 * as params. "Boardview" is the tab's name.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Kihid ja kuva",
  "panel.layers": "Kihid",
  "panel.layersInSentence": "Kihid",
  /* The panel's groups of layers (legends). "Röntgen" and "Fotod" are also named in board:photos.text. */
  "group.copper": "Vask",
  "group.mask": "Jootemask",
  "group.silk": "Siiditrükk",
  "group.xray": "Röntgen",
  "group.photos": "Fotod",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Ainult joonis",
  /* After a layer's name: one letter each for what the entry has, F a photo (foto), R KiCad's drawing (renderdus);
   * screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "R",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers. */
  "what.photo": "foto",
  "what.drawing": "KiCadi joonis",
  "what.photoPlusDrawing": "foto + KiCadi joonis",
  "what.photoAndDrawing": "foto ja KiCadi joonis",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "joonista ka {layer}",
  "extra.title": "joonista ka see kiht",

  /* What the view shows (three buttons): the photo, both, KiCad's drawing alone (also the swipe line's two sides). */
  "mode.photo": "foto",
  "mode.both": "mõlemad",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "KiCadi katvus {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "lahutusjoon (foto | KiCad)",
  "swipe.handle": "Lahutusjoon: lohistage",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "komponentide kontuurid",
  "outlines.title":
    "iga komponendi korpus (selle Fab-joonis, muidu selle kaitsetsoon, muidu selle kontaktpatjade ümbris: nagu Boardview-vaates)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "komponent, MPN või võrk; Enter",
  "search.miss": "Plaadil {board} ei vasta päringule „{query}“ midagi.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone; {net}, {layer}. */
  "tip.via": "läbiviik · {net}",
  "tip.track": "rada {width} mm · {net} · {layer}",
  "tip.zone": "tsoon · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 on kogu plaadi töötlemata röntgenülesvõte (kõik kihid korraga; vask ja läbiviigud tumedad), sisekihtide foto; 2-4 on selle renderdused (2 globaalne kontrast, vask tume; 3 + kohalikud detailid; 4 ainult kohalikud detailid, vask heledam).",
  "help.inner":
    "Sisekihtide fotod: vasejoonis langeb kokku; puuritud augud on joonestatud läbiviikudest ~2-3 mil nihkes (originaali tootja sisekihtide nihe).",
  keys:
    "Hõljutamine: mis on kursori all; klõps kontaktpadjal / rajal / läbiviigul / tsoonil: selle võrk igal vasekihil; klõps komponendil: selle viigud. Klahvid: nooled, + / -, 0, Space pool, r / R, h / v, [ ], / otsing, Esc, F täisekraan.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Klõpsake kontaktpadjal, rajal, läbiviigul või tsoonil, et näha selle võrku, või komponendil, et näha selle viike. Otsige komponendi, MPN-i või võrgu järgi.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "skeemil nimega: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; vask kihtidel {layers}.",
  "count.pads": { one: "{count} kontaktpadi", other: "{count} kontaktpatja" },
  "count.vias": { one: "{count} läbiviik", other: "{count} läbiviiku" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "alumine" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "pööra vasakule (R)",
  "fallback.rotateRight": "pööra paremale (r)",
  "fallback.help.xray":
    "Anduriplaatide sisekihte ei saanud pildistada: nende foto on kogu plaadi röntgenülesvõte (kõik kihid korraga). X-ray 1 on töötlemata pilt (sisekihtide foto; vask ja läbiviigud tumedad), 2-4 on selle renderdused (2: üks globaalne kontrastikõver, vask tume; 3: lisatud kohalike detailidega; 4: ainult kohalikud detailid, vask ümbrusest heledam). Sisemine vask loeti nende pealt.",
  "fallback.help.photos":
    "Üks originaali foto eraldi, plaadiga joondatud (KiCadi joonist pole). Fotod on salvestatud pealtvaates: alumise poole fotod paistavad peegeldatuna; kasutage nuppu „{bottom}“, et näha neid altpoolt.",
  "fallback.help.inner":
    "Sisekihid pildistati pärast plaadi mahalihvimist. Vasejoonis langeb kokku; puuritud augud on nendel fotodel joonestatud läbiviikudest ~2-3 mil nihkes (originaalplaadi tootja sisekihtide nihe).",
  "fallback.help.bottom":
    "Kõik fotod on salvestatud pealtvaates: alumine kiht paistab peegeldatuna. Kasutage nuppu „{bottom}“, et näha seda altpoolt.",
  "fallback.keys":
    "Lohistamine = nihutamine, ratas / näpistus = suum, klahvid: nooled, + / -, 0 mahuta, Space pool, r / R pööra, h / v peegelda, [ ] kiht, F täisekraan.",
} satisfies Translation<"layers", "et">;
