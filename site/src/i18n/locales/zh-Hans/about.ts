/**
 * Namespace `about`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/about.ts (its comments' meaning kept).
 * Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "关于",

  "what.title": "这是什么",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "用 KiCad 10 重绘的九块 Seek Thermal 热像仪印刷电路板：四块相机主板和五块传感器板。每块电路板都依据原板照片逐层重绘。原板先在显微镜下拍照，再逐层研磨，露出每一个内部铜层；传感器板还拍摄了 X 射线图像。AI 智能体读取照片，把每一项设计决策连同其照片依据写入 YAML 文件；脚本将这些文件转换为 KiCad 项目；独立的审查智能体检查了每个区域；KiCad 的 DRC 检查无错误；作者在 KiCad 中以照片为底图审查了每一块电路板。详情：<method/>、<sensors/>、<schematic/>。",
  untested:
    "**未经制板和测试。**尚未有人用这些文件制作过电路板。根据照片重绘的电路板可能存在识读错误：在依赖某个细节之前，请先加以核实。",

  "affiliation.title": "与 Seek Thermal 无关",
  "affiliation.text":
    "本项目与 Seek Thermal, Inc. 没有关联，也未获其认可或赞助。“Seek Thermal”“Compact”“CompactPRO”“Nano”“Mosaic”及其他产品名称是其各自所有者的商标，在此仅用于说明这些重绘对应的是哪些电路板。原始电路板设计归 Seek Thermal 所有；发布这些重绘是为了文档记录、维修和互操作性。",

  "licences.title": "许可证",
  /* {owner}: the copyright holder. */
  "licences.intro": "版权所有 © 2026 {owner}。以下许可证适用于作者本人的作品：",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "硬件：KiCad 项目以及本网站由其派生的一切内容（图层图形、渲染图、3D 模型、几何数据、原理图）：**{licence}**。",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "照片和文档：**{licence}**。本网站上的照片已与电路板对齐（一次性重采样到电路板的网格上），是已发布照片的改编版本；带说明条的原始照片位于仓库中（`{path}`）。",
  "licences.code": "工具和本网站的代码：**{licence}**。",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "完整文本：<licence/> 和 <licences/>。",

  "credits.title": "致谢",
  "credits.models":
    "3D 视图中的标准元件模型来自 KiCad 库（CC-BY-SA-4.0，附带 KiCad 库针对设计和生成文件的例外条款）。传感器芯片、快门、连接器、滤波器和磁珠阵列是作者依据元件数据手册自行绘制的模型。",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "使用 KiCad {kicad} 制作。本网站使用 React、three.js、deck.gl（以及 luma.gl、loaders.gl、math.gl、earcut）和 Vite（MIT / ISC）：<notices>它们的许可声明</notices>。",
  "credits.datasheets": "数据手册链接到其制造商的网站，不在此处托管。",

  "site.title": "本网站",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "由 GitHub Actions 根据发行版 `{tag}` 构建（提交 `{commit}`，{built}）。无 Cookie，无统计分析，不向其他网站发送请求。源代码和问题反馈：<repo/>。",

  "cite.title": "如何引用",
} satisfies Translation<"about", "zh-Hans">;
