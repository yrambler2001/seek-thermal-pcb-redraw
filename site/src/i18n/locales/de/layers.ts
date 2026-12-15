/**
 * Namespace `layers`, Deutsch. Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may
 * translate them): the Layers tab and its fallback without WebGL 2. Keep as they are: KiCad, Fab, MPN, mil, the key
 * names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), and what
 * arrives as params. "Boardview" is the tab's name.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Lagen und Anzeige",
  "panel.layers": "Lagen",
  "panel.layersInSentence": "Lagen",
  /* The panel's groups of layers (legends). "Röntgen" and "Fotos" are also named in board:photos.text. */
  "group.copper": "Kupfer",
  "group.mask": "Lötstopplack",
  "group.silk": "Bestückungsdruck",
  "group.xray": "Röntgen",
  "group.photos": "Fotos",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Nur Zeichnung",
  /* After a layer's name: one letter each for what the entry has, F a photo (Foto), R KiCad's drawing (Rendering);
   * screen readers skip them. */
  "avail.photo": "F",
  "avail.render": "R",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers. */
  "what.photo": "Foto",
  "what.drawing": "KiCad-Zeichnung",
  "what.photoPlusDrawing": "Foto + KiCad-Zeichnung",
  "what.photoAndDrawing": "Foto und KiCad-Zeichnung",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "{layer} zusätzlich zeichnen",
  "extra.title": "diese Lage zusätzlich zeichnen",

  /* What the view shows (three buttons): the photo, both, KiCad's drawing alone (also the swipe line's two sides). */
  "mode.photo": "Foto",
  "mode.both": "beides",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "KiCad-Deckkraft {pct} %",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "Trennlinie (Foto | KiCad)",
  "swipe.handle": "Trennlinie: ziehen",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "Bauteilumrisse",
  "outlines.title":
    "der Körper jedes Bauteils (seine Fab-Zeichnung, sonst seine Sperrfläche, sonst das Rechteck um seine Pads: wie im Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "Bauteil, MPN oder Netz; Enter",
  "search.miss": "Nichts auf {board} passt zu „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone; {net}, {layer}. */
  "tip.via": "Via · {net}",
  "tip.track": "Leiterbahn {width} mm · {net} · {layer}",
  "tip.zone": "Zone · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 ist die rohe Röntgenaufnahme der ganzen Platine (alle Lagen auf einmal; Kupfer und Vias dunkel), das Foto der Innenlagen; 2-4 sind ihre Renderings (2 globaler Kontrast, Kupfer dunkel; 3 + lokale Details; 4 nur die lokalen Details, Kupfer heller).",
  "help.inner":
    "Fotos der Innenlagen: Das Kupferbild passt; die Bohrungen liegen ~2-3 mil neben den gezeichneten Vias (der Innenlagenversatz des Herstellers beim Original).",
  keys:
    "Darüberfahren: was unter dem Zeiger liegt; Klick auf Pad / Leiterbahn / Via / Zone: das Netz auf jeder Kupferlage; Klick auf ein Bauteil: seine Pins. Tasten: Pfeile, + / -, 0, Space Seite, r / R, h / v, [ ], / Suche, Esc, F Vollbild.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Klicken Sie auf ein Pad, eine Leiterbahn, ein Via oder eine Zone für das Netz oder auf ein Bauteil für seine Pins. Suche nach Bauteil, MPN oder Netz.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "im Schaltplan benannt: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; Kupfer auf {layers}.",
  "count.pads": { one: "{count} Pad", other: "{count} Pads" },
  "count.vias": { one: "{count} Via", other: "{count} Vias" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "nach links drehen (R)",
  "fallback.rotateRight": "nach rechts drehen (r)",
  "fallback.help.xray":
    "Die Innenlagen der Sensorplatinen ließen sich nicht fotografieren: Ihr Foto ist eine Röntgenaufnahme der ganzen Platine (alle Lagen auf einmal). X-ray 1 ist das Rohbild (das Foto der Innenlagen; Kupfer und Vias dunkel), 2-4 sind seine Renderings (2: eine globale Kontrastkurve, Kupfer dunkel; 3: mit den lokalen Details dazu; 4: nur die lokalen Details, Kupfer heller als seine Umgebung). Das innere Kupfer wurde daraus abgelesen.",
  "fallback.help.photos":
    "Ein Foto des Originals für sich, an der Platine ausgerichtet (keine KiCad-Zeichnung). Fotos sind in der Ansicht von oben gespeichert: Fotos der Unterseite erscheinen gespiegelt; mit „{bottom}“ sehen Sie sie wie von unten.",
  "fallback.help.inner":
    "Die Innenlagen wurden fotografiert, nachdem die Platine abgeschliffen worden war. Das Kupferbild passt; die Bohrungen liegen auf diesen Fotos ~2-3 mil neben den gezeichneten Vias (der Innenlagenversatz des Herstellers bei der Originalplatine).",
  "fallback.help.bottom":
    "Alle Fotos sind in der Ansicht von oben gespeichert: Eine untere Lage erscheint gespiegelt. Mit „{bottom}“ sehen Sie sie wie von unten.",
  "fallback.keys":
    "Ziehen = verschieben, Rad / Pinch-Geste = zoomen, Tasten: Pfeile, + / -, 0 einpassen, Space Seite, r / R drehen, h / v spiegeln, [ ] Lage, F Vollbild.",
} satisfies Translation<"layers", "de">;
