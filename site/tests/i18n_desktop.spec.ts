// A desktop width (1440 x 900) in every language (docs/SITE.md section 45; site review 8, S4): the views where a
// longer word or a wider font has room to break the layout (the viewers' side panels, the Customise drawer, the 3D
// tab's mode buttons, the tab row, the tables' headers, the search fields), each loaded once and then shown in every
// language the site offers by the language switch (as a visitor switches: the view stays, the words change), and
// checked by i18n_layout.ts findLayoutProblems (desktop): no overflow, no panel scrolling sideways, no text cut or
// spilling in buttons / tabs / labels / table headers, no select option or placeholder wider than its room, no tab or
// segmented button on two lines. The text pages (home, About, Downloads) are the phone test's: a page that fits 360 px
// fits 1440. With the Linux runner's font (DejaVu Sans) in CI; LINUX_FONTS=<folder> shows it here.
import { expect, test, type Page } from "@playwright/test";
import { offeredCodes } from "./i18n_helpers";
import { LINUX_FONTS, findLayoutProblems, pickLanguage, quiet3D, useLinuxFonts, viewerReady } from "./i18n_layout";

const W = 1440;
test.use({ viewport: { width: W, height: 900 }, bypassCSP: !!LINUX_FONTS });

const search = (text: string) => async (page: Page) => {
  await page.locator(".lv-search input").fill(text);
  await page.locator(".lv-search input").press("Enter");
  await page.waitForTimeout(300);
};
type View = { name: string; path: string; act?: (page: Page) => Promise<void> };
const VIEWS: View[] = [
  /* the tab row; the parts table's headers, a part's pins open */
  { name: "Overview", path: "#/b/Mosaic_PCB604_REV_B", act: async (page) => {
    await page.locator("table.parts button.linklike").first().click();
    await expect(page.locator(".pins-row")).toBeVisible();
  } },
  /* the join table, the previews, the pair's schematic with its panels */
  { name: "a pair", path: "#/pair/S304_18FPS%2BMosaic_PCB604_REV_B", act: async (page) => {
    await page.locator("table.join tbody tr").first().click();
    await expect(page.locator(".mini p").first()).toBeVisible();
    await page.waitForLoadState("networkidle");
  } },
  /* the mode buttons (N1), the bar, a part's card, the Customise drawer with its colours (S2) */
  { name: "3D", path: "#/b/Mosaic_PCB604_REV_B/3d?part=U2&skin=photo", act: async (page) => {
    await page.locator(".m3d-bar .lk-open").click();
    await page.locator(".lk-drawer summary").click();
    await expect(page.locator(".lk-col").first()).toBeVisible();
  } },
  { name: "the layer stack", path: "#/b/Mosaic_PCB604_REV_B/3d?stack=1&net=GND&sp=1" },
  /* the left panel's zoom row (S1) and search field (S3), a part's panel; then a search with no match */
  { name: "Layers", path: "#/b/Mosaic_PCB604_REV_B/layers?part=U2", act: search("zzzz-nothing") },
  { name: "Layers, an inner layer's net", path: "#/b/S304_18FPS/layers?l=In1.Cu&net=GND&outl=1&x=0.5" },
  /* a pad's net, then a search with several nets */
  { name: "Boardview", path: "#/b/Mosaic_PCB604_REV_B/boardview?net=GND&part=U2&pin=A1", act: search("USB") },
  /* a part; a net on a sheet below the root, then a search with hits */
  { name: "Schematic", path: "#/b/Mosaic_PCB604_REV_B/schematic?part=U2" },
  { name: "Schematic, a sheet's net and a search", path: "#/b/Mosaic_PCB604_REV_B/schematic?net=GND&sheet=1", act: search("USB") },
];

test.describe(`a desktop width (${W} px) in every language`, () => {
  test.skip(({ isMobile }) => isMobile, "the desktop width");
  for (const v of VIEWS) {
    test(v.name, async ({ page }) => {
      test.slow();
      await useLinuxFonts(page);
      await page.goto("./" + v.path);
      await viewerReady(page, v.path);
      if (v.act) await v.act(page);
      await quiet3D(page);
      const problems: string[] = [];
      for (const lang of offeredCodes()) {
        await pickLanguage(page, lang);
        for (const pr of await page.evaluate(findLayoutProblems, { vw: W, desktop: true }))
          problems.push(`${lang} | ${pr.kind} | ${pr.element} | ${pr.text} | ${pr.widths}`);
      }
      expect(problems).toEqual([]);
    });
  }
});
