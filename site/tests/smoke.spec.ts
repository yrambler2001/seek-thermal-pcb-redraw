// The site's smoke test: every page and tab loads without console errors; deep links restore the view state.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};

test("home lists the nine boards and the five pairs", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./");
  await expect(page.locator(".tile")).toHaveCount(9);
  await expect(page.locator(".pairs li")).toHaveCount(5);
  await expect(page.getByText("Not affiliated with Seek Thermal.").first()).toBeVisible();
  expect(errs).toEqual([]);
});

for (const board of ["Nano_PCB5070_REV_8", "S304_Nano_27FPS", "Mosaic_PCB604_REV_B"]) {
  test(`${board}: every tab loads`, async ({ page }) => {
    const errs = errors(page);
    for (const tab of ["", "/layers", "/boardview", "/schematic", "/downloads", "/3d"]) {
      await page.goto(`./#/b/${board}${tab}`);
      await expect(page.locator("h1")).toHaveText(board);
      await expect(page.locator('.tabs a[aria-current="page"]')).toHaveCount(1);
    }
    expect(errs).toEqual([]);
  });
}

test("a layers deep link restores layer, mode and side", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=In2.Cu&m=render&side=bottom");
  await expect(page.getByRole("button", { name: /In2\.Cu/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "KiCad", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "bottom", exact: true })).toHaveAttribute("aria-pressed", "true");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.l).toBe("In2.Cu");
});

test("a pair page shows the connector join map", async ({ page }) => {
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8");
  await expect(page.locator("table.join tbody tr")).toHaveCount(24);
});
