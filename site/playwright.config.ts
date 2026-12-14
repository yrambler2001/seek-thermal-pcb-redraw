// Playwright smoke test (docs/SITE.md section 15): against `vite preview` of the built site (the real base path).
// CI: `npx playwright install --with-deps chromium` first. Locally without a downloaded browser: PW_CHANNEL=msedge
// (or chrome) uses the installed one.
import { defineConfig, devices } from "@playwright/test";

const channel = process.env.PW_CHANNEL || undefined;
export default defineConfig({
  testDir: "tests",
  timeout: 90_000,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:5179/seek-thermal-pcb-redraw/", channel, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: { command: "npm run preview", url: "http://localhost:5179/seek-thermal-pcb-redraw/", reuseExistingServer: true, timeout: 60_000 },
});
