/**
 * Namespace `board`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/board.ts (its comments' meaning kept).
 * Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README, CI,
 * ENIG, DNP, MPN; "Boardview" (the tab and the format).
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "没有电路板 `{board}`。<home>所有电路板</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "标记“{marking}”",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "配合 <boards/> 使用",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "电路板视图",
  "tab.overview": "概览",
  "tab.3d": "3D",
  "tab.layers": "图层",
  "tab.boardview": "Boardview",
  "tab.schematic": "原理图",
  "tab.downloads": "下载",

  /* The 3D tab's two modes (a button pair, said as a phrase). */
  "mode.label": "3D 视图",
  "mode.parts": "带元件的电路板",
  "mode.stack": "各层分开展示",
  "loading.3d": "正在加载 3D 查看器……",
  "loading.layers": "正在加载图层查看器……",
  "loading.boardview": "正在加载 Boardview……",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "渲染图",
  "renders.3d": "3D 渲染图",
  "renders.kicad": "KiCad 渲染图",
  "renders.kicadNote": "KiCad 自身的渲染图（kicad-cli），采用电路板叠层设置中的颜色",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "本网站的 <view>3D 视图</view>，采用此电路板的默认外观",
  /* The renders' captions. */
  "caption.3d.top": "3D 渲染图，顶面",
  "caption.3d.bottom": "3D 渲染图，底面（从下方看）",
  "caption.3d.iso": "3D 渲染图，斜视",
  "caption.kicad.top": "KiCad 渲染图，顶面",
  "caption.kicad.bottom": "KiCad 渲染图，底面（从下方看）",
  "caption.kicad.iso": "KiCad 渲染图，斜视",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "{board} 的 3D 渲染图（本网站的 3D 视图，默认外观），顶视图",
  "alt.3d.bottom": "{board} 的 3D 渲染图（本网站的 3D 视图，默认外观），底视图",
  "alt.3d.iso": "{board} 的 3D 渲染图（本网站的 3D 视图，默认外观），斜视图",
  "alt.kicad.top": "{board} 的 KiCad 3D 渲染图，顶视图",
  "alt.kicad.bottom": "{board} 的 KiCad 3D 渲染图，底视图",
  "alt.kicad.iso": "{board} 的 KiCad 3D 渲染图，斜视图",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "参数（来自 KiCad 项目）",
  "facts.size": "尺寸",
  "facts.sizeValue": "{w} × {h} mm（板框）",
  "facts.copper": "铜层",
  "facts.thickness": "板厚",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "表面处理",
  "facts.maskSilk": "阻焊 / 丝印",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "白色",
  "facts.parts": "元件",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts}（{footprints}，{pads}）",
  "facts.nets": "网络 / 过孔 / 走线 / 填充区",

  /* Overview: the photos of the original board. "图层", "照片" and "X 射线" are the Layers tab's own names.
   * {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "原板照片",
  "photos.text":
    "每张照片都已与电路板对齐（{doc} 第 7 节）。点击照片即可在“图层”中打开（位于“照片”或“X 射线”下；在那里选择一个铜层，即可将 KiCad 图形叠加在照片上）。",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "照片：{layers}",
  "photos.readme": "该电路板的 README（方法、测量、状态）",

  /* Overview: the parts table. */
  "parts.title": "元件",
  "parts.mechanical": "包括机械封装（孔、标记）",
  "parts.ref": "位号",
  "parts.value": "值",
  "parts.side": "面",
  "parts.mpn": "MPN",
  "parts.manufacturer": "制造商",
  "parts.replacement": "替代件",
  "parts.description": "描述",
  "parts.datasheet": "数据手册",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "引脚和网络",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "顶面",
  "parts.sideBottom": "底面",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "数据手册",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · 原理图图纸 {sheet}",
  "pins.pin": "引脚",
  "pins.name": "名称",
  "pins.net": "网络",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net}（原理图中为 {schNet}）",
  "note.untested":
    "未经制板和测试：尚未有人用这些文件制作过电路板。根据照片重绘的电路板可能存在识读错误。",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "此构建中没有原理图 PDF。",
  "pdf.text": "PDF 格式的原理图（{size}），依据网表并参考元件数据手册绘制。",
  "pdf.open": "打开 PDF",
  "pdf.download": "下载",
  "pdf.label": "{board} 的原理图",
  "pdf.fallback": "此浏览器无法在这里显示 PDF：<open>打开原理图 PDF</open>。",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "来自发行版 {tag}",
  "dl.releaseText":
    "KiCad 项目不在仓库中：它们由 CI 根据决策文件构建，并作为发行版附件发布。请使用 KiCad 10.0.x 打开；文件夹名称中含有空格。",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "此电路板：KiCad 项目、生产文件、boardview、原理图 PDF、照片",
  "dl.allZip": "全部九块电路板和五个配对",
  "dl.siteData": "本网站所有电路板的数据：3D 模型、图层图形、几何数据、照片切片",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "（尚未发布：发行版 {tag} 发布后此链接即可使用）",
  "dl.missing": "（不在此发行版中）",
  "dl.served": "由本网站提供",
  "dl.schematicPdf": "原理图（PDF）",
  "dl.brd": "Boardview（.brd）：可在 OpenBoardView、FlexBV 及其他 boardview 查看器中打开",
  "dl.d356": "IPC-D-356 网表（.d356，KiCad 导出）：每个焊盘及其网络和位置",
  "dl.glb": "3D 模型（GLB，meshopt 压缩）",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "图层图形（SVG，KiCad 坐标，单位 mm；viewBox 即照片画幅）：",
  "dl.repo": "仓库中",
  "dl.decisions": "构建该电路板所依据的设计决策（YAML）、其 README 和评审记录",
  "dl.photos": "发布时的照片（AVIF，顶视图，带说明条）",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>许可证</licences>：KiCad 文件为 {hardware}，照片为 {photos}。",
} satisfies Translation<"board", "zh-Hans">;
