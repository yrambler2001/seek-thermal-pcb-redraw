/** Namespace `app`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/app.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "关于 - {site}",

  "error.data": "无法加载网站数据：{error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "此处没有内容：`{path}`。<home>首页</home>",

  /* The header. */
  skip: "跳到正文",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag}（未发布）",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "于 {date} 由 {commit} 构建",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "网站",
  "nav.boards": "电路板",
  "nav.about": "关于",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "切换到浅色主题",
  "theme.toDark": "切换到深色主题",
  "theme.lightTitle": "浅色主题",
  "theme.darkTitle": "深色主题",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "语言",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**与 Seek Thermal 无关。**本项目与 Seek Thermal, Inc. 没有关联，也未获其认可或赞助。产品名称是其各自所有者的商标，仅用于说明这些重绘对应的是哪些电路板。原始电路板设计归 Seek Thermal 所有。",
  "foot.licences": "重绘的电路板：{hardware}。照片和文档：{docs}。工具和本网站：{code}。",
  "foot.copyright": "版权所有 © 2026 {owner}。",
  "foot.untested": "未经制板和测试。",
  "foot.credits": "许可证与致谢",
} satisfies Translation<"app", "zh-Hans">;
