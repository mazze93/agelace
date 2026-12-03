#!/usr/bin/env node
/**
 * Offline README plate renderer (platekit-shaped).
 * Needs Playwright Chromium; prefers system Chrome when present.
 *
 *   node docs/readme/render.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../../assets/readme");
mkdirSync(outDir, { recursive: true });

const chrome =
  process.env.PLATEKIT_CHROMIUM ||
  process.env.CHROME_PATH ||
  "/usr/local/bin/google-chrome";

const jobs = [
  { html: "banner.html", out: "banner-light.png", sel: "#banner", dark: false },
  { html: "banner.html", out: "banner-dark.png", sel: "#banner", dark: true },
  { html: "tags.html", out: "tags-light.png", sel: "#panel", dark: false },
  { html: "tags.html", out: "tags-dark.png", sel: "#panel", dark: true },
];

const browser = await chromium.launch({
  executablePath: chrome,
  args: ["--no-sandbox"],
});

try {
  for (const job of jobs) {
    const page = await browser.newPage({ deviceScaleFactor: 2 });
    if (job.dark) await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(`file://${resolve(here, job.html)}`);
    if (job.dark) {
      await page.evaluate(() =>
        document.documentElement.setAttribute("data-theme", "dark"),
      );
    }
    await page.waitForTimeout(500);
    const el = await page.$(job.sel);
    if (!el) throw new Error(`missing ${job.sel} in ${job.html}`);
    const dest = resolve(outDir, job.out);
    await el.screenshot({ path: dest });
    console.log("saved", dest);
    await page.close();
  }
} finally {
  await browser.close();
}
