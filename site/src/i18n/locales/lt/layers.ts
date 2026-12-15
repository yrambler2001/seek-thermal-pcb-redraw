/**
 * Namespace `layers`, Lietuvių (lt). Translated from ../../locales/en/layers.ts (its comments kept): the Layers tab and
 * its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and photo names
 * (F.Cu, In1.Cu, X-ray 1 … 4), Boardview, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then on its collapsed strip and inside a sentence (common:panel.*
   * quotes it, so it keeps its capital). */
  "panel.label": "Sluoksniai ir rodymas",
  "panel.layers": "Sluoksniai",
  "panel.layersInSentence": "Sluoksniai",
  /* The panel's groups of layers (legends): „Nuotraukos“ and „Rentgenas“ as board:photos.text names them. */
  "group.copper": "Varis",
  "group.mask": "Litavimo kaukė",
  "group.silk": "Šilkografija",
  "group.xray": "Rentgenas",
  "group.photos": "Nuotraukos",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Tik brėžinys",
  /* After a layer's name: one letter each, N a photo (nuotrauka), B KiCad's drawing (brėžinys); screen readers skip
   * them. */
  "avail.photo": "N",
  "avail.render": "B",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "nuotrauka",
  "what.drawing": "KiCad brėžinys",
  "what.photoPlusDrawing": "nuotrauka + KiCad brėžinys",
  "what.photoAndDrawing": "nuotrauka ir KiCad brėžinys",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "taip pat braižyti {layer}",
  "extra.title": "taip pat braižyti šį sluoksnį",

  /* What the view shows (three buttons); the swipe line's two sides use the same keys. */
  "mode.photo": "nuotrauka",
  "mode.both": "abu",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "KiCad nepermatomumas {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "skiriamoji linija (nuotrauka | KiCad)",
  "swipe.handle": "Skiriamoji linija: vilkite",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "komponentų kontūrai",
  "outlines.title":
    "kiekvieno komponento korpusas (jo Fab brėžinys, jei jo nėra – užimamas plotas, jei ir jo nėra – aikštelių stačiakampis; kaip Boardview)",

  /* The search field. {board}: the board's id; {query}: what was typed. The hint says "detalė" (a part): "komponentas,
   * MPN, grandinė; Enter" measures 230 px at 12.75 px (DejaVu), over the 210 px limit; this one 184. */
  "search.placeholder": "detalė, MPN, grandinė; Enter",
  "search.miss": "Plokštėje {board} niekas neatitinka „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "perkoja · {net}",
  "tip.track": "takelis {width} mm · {net} · {layer}",
  "tip.zone": "zona · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 – neapdorota visos plokštės rentgeno nuotrauka (visi sluoksniai kartu; varis ir perkojos tamsūs), t. y. vidinių sluoksnių nuotrauka; 2-4 – jos apdoroti variantai (2 bendras kontrastas, varis tamsus; 3 + vietinės detalės; 4 tik vietinės detalės, varis šviesesnis).",
  "help.inner":
    "Vidinių sluoksnių nuotraukos: vario raštas sutampa; išgręžtos skylės yra pasislinkusios ~2-3 mil nuo nubraižytų perkojų (originalo gamintojo vidinių sluoksnių poslinkis).",
  keys: "Užvedus: kas yra po žymekliu; spustelėjus aikštelę / takelį / perkoją / zoną: grandinė visuose vario sluoksniuose; spustelėjus komponentą: jo išvadai. Klavišai: rodyklės, + / -, 0, Space pusė, r / R, h / v, [ ], / paieška, Esc, F visas ekranas.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Spustelėkite aikštelę, takelį, perkoją arba zoną – pamatysite grandinę, arba komponentą – pamatysite jo išvadus. Ieškokite pagal komponentą, MPN arba grandinę.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "schemoje vadinama: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; varis sluoksniuose {layers}.",
  /* The real Lithuanian forms (English writes "1 vias"). */
  "count.pads": { one: "{count} aikštelė", few: "{count} aikštelės", many: "{count} aikštelės", other: "{count} aikštelių" },
  "count.vias": { one: "{count} perkoja", few: "{count} perkojos", many: "{count} perkojos", other: "{count} perkojų" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "pasukti į kairę (R)",
  "fallback.rotateRight": "pasukti į dešinę (r)",
  "fallback.help.xray":
    "Jutiklio plokščių vidinių sluoksnių nufotografuoti nepavyko: jų nuotrauka yra visos plokštės rentgeno nuotrauka (visi sluoksniai kartu). X-ray 1 – neapdorotas vaizdas (vidinių sluoksnių nuotrauka; varis ir perkojos tamsūs), 2-4 – jo apdoroti variantai (2: viena bendra kontrasto kreivė, varis tamsus; 3: pridėtos vietinės detalės; 4: tik vietinės detalės, varis šviesesnis už aplinką). Vidinis varis nuskaitytas iš jų.",
  "fallback.help.photos":
    "Viena originalo nuotrauka atskirai, sulygiuota su plokšte (be KiCad brėžinio). Nuotraukos saugomos vaizdu iš viršaus: apatinės pusės nuotraukos atrodo veidrodiškai apverstos; spustelėkite „{bottom}“, kad matytumėte jas kaip iš apačios.",
  "fallback.help.inner":
    "Vidiniai sluoksniai nufotografuoti nušlifavus plokštę. Vario raštas sutampa; šiose nuotraukose išgręžtos skylės yra pasislinkusios ~2-3 mil nuo nubraižytų perkojų (originalios plokštės gamintojo vidinių sluoksnių poslinkis).",
  "fallback.help.bottom":
    "Visos nuotraukos saugomos vaizdu iš viršaus: apatinis sluoksnis atrodo veidrodiškai apverstas. Spustelėkite „{bottom}“, kad matytumėte jį kaip iš apačios.",
  "fallback.keys":
    "Vilkimas = slinkti, ratukas / suspaudimas = mastelis, klavišai: rodyklės, + / -, 0 sutalpinti, Space pusė, r / R pasukti, h / v apversti, [ ] sluoksnis, F visas ekranas.",
} satisfies Translation<"layers", "lt">;
