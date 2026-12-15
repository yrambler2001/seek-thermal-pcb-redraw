/**
 * Namespace `layers`, Português europeu (pt). Translated from ../../locales/en/layers.ts (keep its comments' meaning;
 * you may translate them): the Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil,
 * the key names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4),
 * what arrives as params. Boardview: the tab's name. KiCad pt: ilha (pad), via, rede (net), pátio (courtyard).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Camadas e visualização",
  "panel.layers": "Camadas",
  "panel.layersInSentence": "camadas",
  /* The panel's groups of layers (legends). "Raios X" and "Fotografias" are named in board:photos.text too. */
  "group.copper": "Cobre",
  "group.mask": "Máscara de solda",
  "group.silk": "Serigrafia",
  "group.xray": "Raios X",
  "group.photos": "Fotografias",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Só desenho",
  /* After a layer's name: one letter each for what the entry has, F a photo (fotografia), D KiCad's drawing
   * (desenho). */
  "avail.photo": "F",
  "avail.render": "D",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "fotografia",
  "what.drawing": "desenho do KiCad",
  "what.photoPlusDrawing": "fotografia + desenho do KiCad",
  "what.photoAndDrawing": "fotografia e desenho do KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "desenhar também {layer}",
  "extra.title": "desenhar também esta camada",

  /* What the view shows (three buttons); the swipe line's two sides use photo and KiCad too. */
  "mode.photo": "fotografia",
  "mode.both": "ambos",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "opacidade do KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "linha divisória (fotografia | KiCad)",
  "swipe.handle": "Linha divisória: arrastar",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "contornos dos componentes",
  "outlines.title":
    "o corpo de cada componente (o seu desenho Fab; senão, o seu pátio; senão, o retângulo das suas ilhas: como no Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "componente, MPN, rede; Enter",
  "search.miss": "Nada em {board} corresponde a «{query}».",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "via · {net}",
  "tip.track": "pista {width} mm · {net} · {layer}",
  "tip.zone": "zona · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 é a radiografia em bruto de toda a placa (todas as camadas de uma vez; cobre e vias escuros), a fotografia das camadas internas; 2-4 são as suas renderizações (2 contraste global, cobre escuro; 3 + detalhe local; 4 só o detalhe local, cobre mais claro).",
  "help.inner":
    "Fotografias das camadas internas: o desenho do cobre coincide; os furos ficam desviados ~2-3 mil (milésimas de polegada) das vias desenhadas (o desvio das camadas internas do fabricante do original).",
  keys:
    "Passar o ponteiro: o que está por baixo; clique numa ilha / pista / via / zona: a sua rede em todas as camadas de cobre; clique num componente: os seus pinos. Teclas: setas, + / -, 0, Space face, r / R, h / v, [ ], / procurar, Esc, F ecrã inteiro.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Clique numa ilha, pista, via ou zona para ver a sua rede, ou num componente para ver os seus pinos. Procure por componente, MPN ou rede.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "chamada no esquema: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; cobre em {layers}.",
  /* English writes these two in the plural also for one: the real forms here (pt-PT: one is 1 only). */
  "count.pads": { one: "{count} ilha", many: "{count} de ilhas", other: "{count} ilhas" },
  "count.vias": { one: "{count} via", many: "{count} de vias", other: "{count} vias" },

  /* The fallback viewer (no WebGL 2). {bottom}: the "inferior" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "rodar para a esquerda (R)",
  "fallback.rotateRight": "rodar para a direita (r)",
  "fallback.help.xray":
    "As camadas internas das placas de sensor não puderam ser fotografadas: a sua fotografia é uma radiografia de toda a placa (todas as camadas de uma vez). X-ray 1 é a imagem em bruto (a fotografia das camadas internas; cobre e vias escuros), 2-4 são as suas renderizações (2: uma curva de contraste global, cobre escuro; 3: com o detalhe local acrescentado; 4: só o detalhe local, cobre mais claro do que o que o rodeia). O cobre interno foi lido a partir delas.",
  "fallback.help.photos":
    "Só uma fotografia do original, alinhada com a placa (sem desenho do KiCad). As fotografias são guardadas em vista superior: as fotografias da face inferior aparecem espelhadas; use «{bottom}» para as ver como de baixo.",
  "fallback.help.inner":
    "As camadas internas foram fotografadas depois de desbastar a placa. O desenho do cobre coincide; nestas fotografias, os furos ficam desviados ~2-3 mil (milésimas de polegada) das vias desenhadas (o desvio das camadas internas do fabricante da placa original).",
  "fallback.help.bottom":
    "Todas as fotografias são guardadas em vista superior: uma camada inferior aparece espelhada. Use «{bottom}» para a ver como de baixo.",
  "fallback.keys":
    "Arrastar = deslocar, roda / pinça = zoom, teclas: setas, + / -, 0 ajustar, Space face, r / R rodar, h / v inverter, [ ] camada, F ecrã inteiro.",
} satisfies Translation<"layers", "pt">;
