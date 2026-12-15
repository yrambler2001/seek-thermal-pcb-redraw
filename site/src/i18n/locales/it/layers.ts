/**
 * Namespace `layers`, Italiano (it). Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may
 * translate them): the Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key
 * names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), what
 * arrives as params. Boardview: the tab's name. KiCad it: piazzola (pad), la via (plural le via), collegamento (net).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Strati e visualizzazione",
  "panel.layers": "Strati",
  "panel.layersInSentence": "strati",
  /* The panel's groups of layers (legends). "Raggi X" and "Foto" are named in board:photos.text too. */
  "group.copper": "Rame",
  "group.mask": "Maschera di saldatura",
  "group.silk": "Serigrafia",
  "group.xray": "Raggi X",
  "group.photos": "Foto",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Solo disegno",
  /* After a layer's name: one letter each for what the entry has, F a photo (foto), D KiCad's drawing (disegno). */
  "avail.photo": "F",
  "avail.render": "D",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "foto",
  "what.drawing": "disegno di KiCad",
  "what.photoPlusDrawing": "foto + disegno di KiCad",
  "what.photoAndDrawing": "foto e disegno di KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "disegna anche {layer}",
  "extra.title": "disegna anche questo strato",

  /* What the view shows (three buttons); the swipe line's two sides use photo and KiCad too. */
  "mode.photo": "foto",
  "mode.both": "entrambi",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "opacità KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "linea di divisione (foto | KiCad)",
  "swipe.handle": "Linea di divisione: trascina",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "contorni dei componenti",
  "outlines.title":
    "il corpo di ogni componente (il suo disegno Fab, altrimenti il suo ingombro, altrimenti il rettangolo delle sue piazzole: come nel Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "parte, MPN, collegamento; Enter",
  "search.miss": "Niente su {board} corrisponde a «{query}».",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "via · {net}",
  "tip.track": "pista {width} mm · {net} · {layer}",
  "tip.zone": "zona · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 è la radiografia grezza dell’intera scheda (tutti gli strati insieme; rame e via scuri), la foto degli strati interni; 2-4 sono i suoi rendering (2 contrasto globale, rame scuro; 3 + dettaglio locale; 4 solo il dettaglio locale, rame più chiaro).",
  "help.inner":
    "Foto degli strati interni: il disegno del rame coincide; i fori sono spostati di ~2-3 mil (millesimi di pollice) rispetto alle via disegnate (lo scostamento degli strati interni del produttore dell’originale).",
  keys:
    "Passa il puntatore: ciò che c’è sotto; clic su una piazzola / pista / via / zona: il suo collegamento su tutti gli strati di rame; clic su un componente: i suoi pin. Tasti: frecce, + / -, 0, Space lato, r / R, h / v, [ ], / cerca, Esc, F schermo intero.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Fai clic su una piazzola, una pista, una via o una zona per il suo collegamento, o su un componente per i suoi pin. Cerca per componente, MPN o collegamento.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "chiamato nello schema: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; rame su {layers}.",
  /* English writes these two in the plural also for one: the real forms here. */
  "count.pads": { one: "{count} piazzola", many: "{count} di piazzole", other: "{count} piazzole" },
  "count.vias": { one: "{count} via", many: "{count} di via", other: "{count} via" },

  /* The fallback viewer (no WebGL 2). {bottom}: the "inferiore" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "ruota a sinistra (R)",
  "fallback.rotateRight": "ruota a destra (r)",
  "fallback.help.xray":
    "Gli strati interni delle schede sensore non si potevano fotografare: la loro foto è una radiografia dell’intera scheda (tutti gli strati insieme). X-ray 1 è l’immagine grezza (la foto degli strati interni; rame e via scuri), 2-4 sono i suoi rendering (2: una curva di contrasto globale, rame scuro; 3: con l’aggiunta del dettaglio locale; 4: solo il dettaglio locale, rame più chiaro di ciò che lo circonda). Il rame interno è stato letto da queste immagini.",
  "fallback.help.photos":
    "Una foto dell’originale da sola, allineata alla scheda (senza disegno di KiCad). Le foto sono salvate in vista dall’alto: le foto del lato inferiore appaiono speculari; usa «{bottom}» per vederle come da sotto.",
  "fallback.help.inner":
    "Gli strati interni sono stati fotografati dopo aver levigato la scheda. Il disegno del rame coincide; in queste foto i fori sono spostati di ~2-3 mil (millesimi di pollice) rispetto alle via disegnate (lo scostamento degli strati interni del produttore della scheda originale).",
  "fallback.help.bottom":
    "Tutte le foto sono salvate in vista dall’alto: uno strato inferiore appare speculare. Usa «{bottom}» per vederlo come da sotto.",
  "fallback.keys":
    "Trascina = sposta, rotellina / pizzico = zoom, tasti: frecce, + / -, 0 adatta, Space lato, r / R ruota, h / v capovolgi, [ ] strato, F schermo intero.",
} satisfies Translation<"layers", "it">;
