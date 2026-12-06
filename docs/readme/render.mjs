#!/usr/bin/env node
/**
 * Offline README plate renderer (platekit-shaped).
 * Uses Playwright's bundled Chromium by default; set PLATEKIT_CHROMIUM or
 * CHROME_PATH to a real browser binary when you prefer system Chrome.
 *
 *   node docs/readme/render.mjs
 */
import { chromium } from "playwright";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../../assets/readme");
mkdirSync(outDir, { recursive: true });

const candidates = [
  process.env.PLATEKIT_CHROMIUM,
  process.env.CHROME_PATH,
  "/usr/local/bin/google-chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const executablePath = candidates.find((p) => existsSync(p));

const jobs = [
  { html: "banner.html", out: "banner-light.png", sel: "#banner", dark: false },
  { html: "banner.html", out: "banner-dark.png", sel: "#banner", dark: true },
  { html: "tags.html", out: "tags-light.png", sel: "#panel", dark: false },
  { html: "tags.html", out: "tags-dark.png", sel: "#panel", dark: true },
];

const launchOpts = { args: ["--no-sandbox"] };
if (executablePath) {
  launchOpts.executablePath = executablePath;
  console.log("using browser", executablePath);
} else {
  console.log("using Playwright bundled Chromium");
}

const browser = await chromium.launch(launchOpts);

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
