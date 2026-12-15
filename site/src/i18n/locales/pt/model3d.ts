/**
 * Namespace `model3d`, Português europeu (pt). Translated from ../../locales/en/model3d.ts (keep its comments' meaning;
 * you may translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as
 * they are: KiCad, WebGL, F and Esc, mil, "3D", the look codes, colour values. The buttons a sentence names arrive as
 * params ({render}, {photos}, {customise}) and are quoted « ».
 */
import type { Translation } from "../../types";

export default {
  noModel: "Não há modelo 3D nesta compilação.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Modelo 3D de {board}",

  /* The toolbar: the camera's three views (a button group; lower case; a vista: feminine) ... */
  "view.label": "Vista",
  "view.top": "superior",
  "view.bottom": "inferior",
  "view.iso": "oblíqua",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Superfície da placa",
  "surface.render": "Renderização 3D",
  "surface.photo": "fotografias",
  /* ... a checkbox: the parts shown ... */
  parts: "componentes",
  /* ... and the help. F: the key. */
  keys: "Arrastar = rodar, arrastar com o botão direito / dois dedos = deslocar, roda / pinça = zoom; clique num componente; F = ecrã inteiro.",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "Carregar o modelo 3D ({size})",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Este browser não tem WebGL: as renderizações da Visão geral mostram a placa.",
  "status.model": "A carregar o modelo ({size})...",
  "status.surface": "A carregar a superfície da placa...",
  "status.photos": "A carregar as fotografias...",
  "status.surfaceFailed": "Não foi possível carregar a superfície da placa.",
  "status.modelFailed": "Não foi possível carregar o modelo: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Fechar",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "A exportação 3D do próprio KiCad: a placa, o seu cobre e os modelos dos componentes (componentes padrão da biblioteca do KiCad; o chip do sensor, o obturador e os conectores são modelos próprios do autor). «{render}» pinta o desenho do KiCad na placa (cada placa com o seu aspeto predefinido; «{customise}» muda as luzes e as cores); «{photos}» põe-lhe por cima as fotografias alinhadas do original, tal como são.",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "Personalizar",
  "customise.title": "Personalizar a renderização 3D",
  "customise.titleChanged": "Personalizar a renderização 3D (alterada em relação à predefinição desta placa)",
  "customise.changed": "(alterada)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Fechar o painel de personalização",
  "drawer.closeTitle": "Fechar (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Começar por",
  "drawer.yours": "As suas definições",
  "start.default": "Predefinição desta placa",
  "start.outline": "Com um contorno fino",
  "start.orthographic": "Câmara ortográfica (como no KiCad)",
  /* Only on the dev server. */
  "start.old": "Aspeto antigo (só desenvolvimento)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Iluminação",
  "field.palette": "Cores",
  "field.edge": "Contorno",
  "rig.L2": "Mate suave",
  "rig.L1": "Sem iluminação (cores exatas)",
  "rig.L3": "Acetinado",
  "rig.L0": "Estúdio (brilhante, reflexos)",
  "pal.PB": "Azul (o das placas azuis)",
  "pal.PG": "Verde (o das placas verdes)",
  "pal.P1": "Cores medidas desta placa",
  "pal.P2": "Cores de referência",
  "pal.P3": "Cores do KiCad",
  "edge.none": "Nenhum",
  "edge.thin": "Contorno escuro fino",
  "edge.soft": "Sombra suave",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Luz",
  "slider.contrast": "Contraste",
  "slider.gloss": "Brilho",
  "slider.partsLight": "Claridade dos componentes",
  "slider.partsGloss": "Brilho dos componentes",
  "slider.fov": "Campo de visão",
  "slider.outlineWidth": "Largura do contorno",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "desat.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Cores, mais abaixo": the drawer's Colours section. */
  "contrast.offTitle": "Desativado: a cor do cobre é definida à mão (Cores, mais abaixo)",
  "contrast.title": "Quanto o cobre sob a máscara é mais claro do que a máscara sozinha (0 = auto)",
  "gloss.title": "O brilho da máscara (iluminação mate suave e acetinada)",
  "partsLight.title": "Quão luminosos são os componentes ao lado da placa",
  "partsGloss.title":
    "Quão brilhantes são os componentes: os corpos de plástico, os pinos metálicos e a bobina em conjunto (0 = totalmente mate, 1 = como os modelos vêm, mais = mais brilhantes)",
  "fov.title":
    "A perspetiva da câmara: de ortográfica (nenhuma, como as renderizações do KiCad) a grande angular; a placa mantém o seu tamanho no ecrã",
  /* The field of view's value at 0 (a narrow column; a soft hyphen lets it break). */
  "fov.ortho": "orto­gráfica",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Cores",
  "colour.cu": "cobre sob máscara",
  "colour.ba": "máscara sozinha",
  "colour.ed": "contorno",
  "colour.pa": "ilhas / acabamento",
  "colour.si": "serigrafia",
  "colour.sd": "bordo da placa",
  "colour.bg": "fundo",
  "colour.cm": "bobina",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "repor",
  "colour.resetTitle": "voltar a {colour}",
  /* ... else what the colour is: the board's default, or the look's own, or no coil on this board. */
  "colour.default": "predef.",
  "colour.defaultTitle": "a cor predefinida desta placa",
  "colour.auto": "auto",
  "colour.autoTitle": "a cor própria do aspeto",
  "colour.noCoil": "sem bobina aqui",
  /* With the photos shown. {render}: the "Renderização 3D" button (feminine). */
  "drawer.photosNote": "Estas definições alteram a «{render}»; as fotografias são mostradas tal como são.",
  /* The drawer's foot: copy this view's link (and what happened), back to the default, keep the look for every board. */
  "drawer.copy": "copiar ligação",
  "drawer.copied": "ligação copiada",
  "drawer.copyBlocked": "cópia bloqueada",
  "drawer.reset": "repor a predefinição",
  "drawer.everyBoard": "aplicar a todas as placas",
  "drawer.everyBoardTitle": "Manter este aspeto neste dispositivo para todas as placas, até ser desativado ou reposto",
  /* The look's code: "aspeto" then the code (<code/>: the code itself); its tooltip with the default code. */
  "drawer.lookCode": "aspeto <code/>",
  "drawer.defaultTitle": "Predefinição desta placa: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: uma placa azul",
  "drawer.green": "{board}: uma placa verde",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls: X, Y, Z). */
  "axes.label":
    "Eixos: clique numa esfera para olhar ao longo do seu eixo (cima, baixo, frente, trás, esquerda, direita)",
  "axes.title": "Clique numa esfera: olhar ao longo desse eixo",
} satisfies Translation<"model3d", "pt">;
