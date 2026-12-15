/**
 * Namespace `layers`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/layers.ts (its comments
 * kept): the Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the
 * layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), Boardview, and what arrives as params. The groups' names are those
 * of board:photos.text (Fotografije, Rendgen).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, its name on its collapsed strip, its genitive for the tooltip
   * "prikaži panel {name}" (common:panel.*Title). */
  "panel.label": "Slojevi i prikaz",
  "panel.layers": "Slojevi",
  "panel.layersInSentence": "slojeva",
  /* The panel's groups of layers (legends). */
  "group.copper": "Bakar",
  "group.mask": "Lemna maska",
  "group.silk": "Sitoštampa",
  "group.xray": "Rendgen",
  "group.photos": "Fotografije",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Samo crtež",
  /* After a layer's name: one letter each for what the entry has, F a photo (fotografija), C KiCad's drawing (crtež);
   * screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "C",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers. */
  "what.photo": "fotografija",
  "what.drawing": "KiCad crtež",
  "what.photoPlusDrawing": "fotografija + KiCad crtež",
  "what.photoAndDrawing": "fotografija i KiCad crtež",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "prikaži i {layer}",
  "extra.title": "prikaži i ovaj sloj",

  /* What the view shows (three buttons); the swipe line's two sides say "fotografija" and "KiCad" with the same keys. */
  "mode.photo": "fotografija",
  "mode.both": "oboje",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "neprozirnost KiCad crteža {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "linija poređenja (fotografija | KiCad)",
  "swipe.handle": "Linija poređenja: prevucite",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "obrisi komponenata",
  "outlines.title":
    "telo svake komponente (njen Fab crtež, inače njena zona zauzeća (courtyard), inače okvir njenih padova: kao u Boardviewu)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "komponenta, MPN, mreža; Enter",
  "search.miss": "Ništa na ploči {board} ne odgovara upitu „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "vija · {net}",
  "tip.track": "vod {width} mm · {net} · {layer}",
  "tip.zone": "zona · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 je sirovi rendgenski snimak cele ploče (svi slojevi odjednom; bakar i vije su tamni), fotografija unutrašnjih slojeva; 2-4 su njegove obrade (2 globalni kontrast, bakar taman; 3 + lokalni detalji; 4 samo lokalni detalji, bakar svetliji).",
  "help.inner":
    "Fotografije unutrašnjih slojeva: bakarni crtež se poklapa; izbušene rupe su pomerene ~2-3 mil od nacrtanih vija (pomeraj unutrašnjih slojeva iz fabrike originala).",
  keys:
    "Pokazivač: šta je ispod njega; klik na pad / vod / viju / zonu: mreža kojoj pripada, na svakom bakarnom sloju; klik na komponentu: njeni pinovi. Tasteri: strelice, + / -, 0, Space strana, r / R, h / v, [ ], / pretraga, Esc, F ceo ekran.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Kliknite na pad, vod, viju ili zonu da biste videli mrežu kojoj pripada, ili na komponentu da biste videli njene pinove. Tražite po komponenti, MPN-u ili mreži.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "u šemi se zove: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; bakar na {layers}.",
  /* Real Serbian forms (English writes the plural for one too). */
  "count.pads": { one: "{count} pad", few: "{count} pada", other: "{count} padova" },
  "count.vias": { one: "{count} vija", few: "{count} vije", other: "{count} vija" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "rotiraj ulevo (R)",
  "fallback.rotateRight": "rotiraj udesno (r)",
  "fallback.help.xray":
    "Unutrašnji slojevi ploča senzora nisu mogli da se fotografišu: njihova fotografija je rendgenski snimak cele ploče (svi slojevi odjednom). X-ray 1 je sirova slika (fotografija unutrašnjih slojeva; bakar i vije su tamni), 2-4 su njene obrade (2: jedna globalna kriva kontrasta, bakar taman; 3: sa dodatim lokalnim detaljima; 4: samo lokalni detalji, bakar svetliji od okoline). Unutrašnji bakar je očitan sa njih.",
  "fallback.help.photos":
    "Jedna fotografija originala, sama, poravnata sa pločom (bez KiCad crteža). Fotografije se čuvaju u pogledu odozgo: fotografije donje strane izgledaju preslikano; koristite „{bottom}“ da biste ih videli kao odozdo.",
  "fallback.help.inner":
    "Unutrašnji slojevi su fotografisani posle brušenja ploče. Bakarni crtež se poklapa; na ovim fotografijama izbušene rupe su pomerene ~2-3 mil od nacrtanih vija (pomeraj unutrašnjih slojeva iz fabrike originalne ploče).",
  "fallback.help.bottom":
    "Sve fotografije se čuvaju u pogledu odozgo: donji sloj izgleda preslikano. Koristite „{bottom}“ da biste ga videli kao odozdo.",
  "fallback.keys":
    "Prevlačenje = pomeranje, točkić / štipanje = zum, tasteri: strelice, + / -, 0 uklapanje, Space strana, r / R rotacija, h / v preslikavanje, [ ] sloj, F ceo ekran.",
} satisfies Translation<"layers", "sr">;
