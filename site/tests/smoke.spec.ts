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
  const copper = page.locator("fieldset", { has: page.locator("legend", { hasText: "Copper" }) });
  await expect(copper.getByRole("button", { name: /In2\.Cu/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "KiCad", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "bottom", exact: true })).toHaveAttribute("aria-pressed", "true");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.l).toBe("In2.Cu");
});

test("a pair page shows the connector join map", async ({ page }) => {
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8");
  await expect(page.locator("table.join tbody tr")).toHaveCount(24);
});

test("layers: the X-ray group (X-ray 1 raw + renders) and the photos on their own", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/S304_Nano_27FPS/layers");
  const xr = page.locator("fieldset", { has: page.locator("legend", { hasText: "X-ray" }) });
  await expect(xr.getByRole("button")).toHaveCount(4);
  await expect(xr.getByRole("button").first()).toContainText("X-ray 1 raw");
  const photos = page.locator("fieldset", { has: page.locator("legend", { hasText: "Photos" }) });
  await expect(photos.getByRole("button", { name: /B\.Mask/ })).toBeVisible();
  await photos.getByRole("button", { name: /B\.Mask/ }).click();
  await expect(page.locator(".lv-info")).toContainText("B.Mask");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.l).toBe("photo:B.Mask");
  expect(errs).toEqual([]);
});

test("layers: rotation and flips from the URL, reset", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&rot=90&fh=1&fv=1");
  await expect(page.locator(".lv-info")).toContainText("rotated 90°");
  await expect(page.locator(".lv-info")).toContainText("flipped left-right");
  await expect(page.locator(".lv-info")).toContainText("flipped up-down");
  await page.getByRole("button", { name: "reset" }).click();
  await expect(page.locator(".lv-info")).not.toContainText("rotated");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.rot).toBeUndefined();
  expect(st.fh).toBeUndefined();
});

test("boardview: orientation goes in through the URL and comes back", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/boardview?rot=90&fh=1");
  await expect(page.locator("iframe")).toHaveAttribute("src", /#rot=90&fh=1/);
  const f = page.frameLocator("iframe");
  await expect(f.locator("#rotv")).toHaveText("90°");
  await f.locator("#bRr").click();
  await expect.poll(async () => page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query.rot)).toBe("180");
});

test("3D: the board surface choice is in the URL", async ({ page }) => {
  await page.goto("./#/b/S304_Nano_27FPS/3d?skin=photo");
  await expect(page.getByRole("button", { name: "photos", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "KiCad", exact: true }).click();
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.skin).toBe("kicad");
});
