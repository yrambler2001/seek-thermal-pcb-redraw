// Playwright smoke test (docs/SITE.md section 15): against `vite preview` of the built site (the real base path).
// CI: `npx playwright install --with-deps chromium` first. Locally without a downloaded browser: PW_CHANNEL=msedge
// (or chrome) uses the installed one.
import { defineConfig, devices } from "@playwright/test";

const channel = process.env.PW_CHANNEL || undefined;
// GitHub's runner draws WebGL in software (SwiftShader) and runs the Layers views 4-7x slower than a desktop GPU: the
// Mosaic net panel took over 5 s there (v1.1.0 pages run). In CI: longer waits, one worker, one retry (reported as flaky)
const ci = !!process.env.CI;
// SITE_PORT: another port for the preview server (default 5179), so several checkouts (git worktrees, e.g. the
// translators of docs/SITE.md section 45, one language each) can run the tests at once, each against its own build
const port = Number(process.env.SITE_PORT || 5179);
const site = `http://localhost:${port}/seek-thermal-pcb-redraw/`;
// PW_SWIFTSHADER=1: draw WebGL in software (SwiftShader, frames of 0.3-0.65 s) as GitHub's runner does, to check the 3D
// tests' timing here (site review 5, M1: a fixed wait passed on the GPU and failed there)
const sw = process.env.PW_SWIFTSHADER
  ? { launchOptions: { args: ["--use-angle=swiftshader", "--use-gl=angle", "--enable-unsafe-swiftshader", "--disable-gpu"] } }
  : {};
export default defineConfig({
  testDir: "tests",
  // software WebGL here takes CI's time limits too (the nine-board looks test needs ~85-95 s there)
  timeout: ci || sw.launchOptions ? 180_000 : 90_000,
  expect: { timeout: ci || sw.launchOptions ? 30_000 : 5_000 },
  retries: ci ? 1 : 0,
  workers: ci ? 1 : undefined,
  reporter: [["list"]],
  // CI: the screenshot at a failure and the retry's trace go into test-results/, which pages.yml uploads when the smoke
  // tests fail (a CI-only failure can be read; the v1.2.0 run had none). Nothing recorded on a passing first try.
  // locale en-US: navigator.languages is English on any machine, so the site picks English (docs/SITE.md section 45) and
  // the tests keep asserting English once other languages exist; the i18n tests set their own languages
  use: {
    baseURL: site, channel, locale: "en-US", ...sw,
    trace: ci ? "on-first-retry" : "off", screenshot: ci ? "only-on-failure" : "off",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: { command: `npm run preview -- --port ${port}`, url: site, reuseExistingServer: true, timeout: 60_000 },
});
