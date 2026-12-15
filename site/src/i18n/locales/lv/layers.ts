/**
 * Namespace `layers`, Latviešu (lv). Translated from ../../locales/en/layers.ts (its comments kept): the Layers tab and
 * its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and photo names
 * (F.Cu, In1.Cu, X-ray 1 … 4), Boardview, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then on its collapsed strip and inside a sentence (common:panel.*
   * quotes it, so it keeps its capital). */
  "panel.label": "Slāņi un attēlojums",
  "panel.layers": "Slāņi",
  "panel.layersInSentence": "Slāņi",
  /* The panel's groups of layers (legends): „Fotogrāfijas“ and „Rentgens“ as board:photos.text names them. */
  "group.copper": "Varš",
  "group.mask": "Lodēšanas maska",
  "group.silk": "Zīdspiedums",
  "group.xray": "Rentgens",
  "group.photos": "Fotogrāfijas",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Tikai zīmējums",
  /* After a layer's name: one letter each, F a photo (fotogrāfija), Z KiCad's drawing (zīmējums); screen readers skip
   * them. */
  "avail.photo": "F",
  "avail.render": "Z",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "fotogrāfija",
  "what.drawing": "KiCad zīmējums",
  "what.photoPlusDrawing": "fotogrāfija + KiCad zīmējums",
  "what.photoAndDrawing": "fotogrāfija un KiCad zīmējums",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "zīmēt arī {layer}",
  "extra.title": "zīmēt arī šo slāni",

  /* What the view shows (three buttons); the swipe line's two sides use the same keys. */
  "mode.photo": "fotogrāfija",
  "mode.both": "abi",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo (KiCad lv: "Necaurspīdīgums"); {pct}: 0-100. */
  opacity: "KiCad necaurspīdīgums {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "dalītājlīnija (fotogrāfija | KiCad)",
  "swipe.handle": "Dalītājlīnija: velciet",
  /* A checkbox: each part's outline drawn over the view (and its tooltip; courtyard: KiCad lv "apbūves zona"). */
  "outlines.label": "komponentu kontūras",
  "outlines.title":
    "katra komponenta korpuss (tā Fab zīmējums, ja tā nav – apbūves zona, ja arī tās nav – kontaktlaukumu taisnstūris; kā Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "komponents, MPN, tīkls; Enter",
  "search.miss": "Platē {board} nekas neatbilst „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "pāreja · {net}",
  "tip.track": "celiņš {width} mm · {net} · {layer}",
  "tip.zone": "zona · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 ir visas plates neapstrādāts rentgena attēls (visi slāņi reizē; varš un pārejas tumši), t. i., iekšējo slāņu fotogrāfija; 2-4 ir tā apstrādātie varianti (2 globāls kontrasts, varš tumšs; 3 + lokālās detaļas; 4 tikai lokālās detaļas, varš gaišāks).",
  "help.inner":
    "Iekšējo slāņu fotogrāfijas: vara zīmējums sakrīt; urbtie caurumi ir nobīdīti ~2-3 mil no zīmētajām pārejām (oriģināla ražotāja iekšējo slāņu nobīde).",
  keys: "Uzvirzot: kas ir zem rādītāja; klikšķis uz kontaktlaukuma / celiņa / pārejas / zonas: tīkls visos vara slāņos; klikšķis uz komponenta: tā izvadi. Taustiņi: bultiņas, + / -, 0, Space puse, r / R, h / v, [ ], / meklēt, Esc, F pilnekrāna režīms.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Noklikšķiniet uz kontaktlaukuma, celiņa, pārejas vai zonas, lai redzētu tīklu, vai uz komponenta, lai redzētu tā izvadus. Meklējiet pēc komponenta, MPN vai tīkla.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "shēmā saukts: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; varš slāņos {layers}.",
  /* The real Latvian forms (English writes "1 vias"). */
  "count.pads": { zero: "{count} kontaktlaukumu", one: "{count} kontaktlaukums", other: "{count} kontaktlaukumi" },
  "count.vias": { zero: "{count} pāreju", one: "{count} pāreja", other: "{count} pārejas" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "pagriezt pa kreisi (R)",
  "fallback.rotateRight": "pagriezt pa labi (r)",
  "fallback.help.xray":
    "Sensora plašu iekšējos slāņus nevarēja nofotografēt: to fotogrāfija ir visas plates rentgena attēls (visi slāņi reizē). X-ray 1 ir neapstrādātais attēls (iekšējo slāņu fotogrāfija; varš un pārejas tumši), 2-4 ir tā apstrādātie varianti (2: viena globāla kontrasta līkne, varš tumšs; 3: ar pievienotām lokālajām detaļām; 4: tikai lokālās detaļas, varš gaišāks par apkārtni). Iekšējais varš nolasīts no tiem.",
  "fallback.help.photos":
    "Viena oriģināla fotogrāfija atsevišķi, salāgota ar plati (bez KiCad zīmējuma). Fotogrāfijas glabātas skatā no augšas: apakšpuses fotogrāfijas redzamas spoguļattēlā; izmantojiet „{bottom}“, lai tās redzētu kā no apakšas.",
  "fallback.help.inner":
    "Iekšējie slāņi nofotografēti pēc plates noslīpēšanas. Vara zīmējums sakrīt; šajās fotogrāfijās urbtie caurumi ir nobīdīti ~2-3 mil no zīmētajām pārejām (oriģinālās plates ražotāja iekšējo slāņu nobīde).",
  "fallback.help.bottom":
    "Visas fotogrāfijas glabātas skatā no augšas: apakšējais slānis redzams spoguļattēlā. Izmantojiet „{bottom}“, lai to redzētu kā no apakšas.",
  "fallback.keys":
    "Vilkt = pārvietot, ritenītis / savilkšana = tālummaiņa, taustiņi: bultiņas, + / -, 0 ietilpināt, Space puse, r / R pagriezt, h / v apgriezt, [ ] slānis, F pilnekrāna režīms.",
} satisfies Translation<"layers", "lv">;
