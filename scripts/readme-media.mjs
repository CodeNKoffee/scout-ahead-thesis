// Regenerates every image used by the README, the wiki and the site.
// Run from the repo root after building the PDF:  node scripts/readme-media.mjs
// Needs: Playwright (Chromium), Python 3 (static server), mmdc (Mermaid CLI) and pdftoppm (Poppler).
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// require() also finds a globally installed Playwright.
const { chromium } = createRequire(import.meta.url)('playwright');

const out = resolve('docs/readme');
mkdirSync(out, { recursive: true });

// Serve docs/ over HTTP so the bundled fonts load (file:// blocks them).
const port = 8765;
const server = spawn('python3', ['-m', 'http.server', String(port)], { cwd: resolve('docs'), stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const url = `http://localhost:${port}/`;

const browser = await chromium.launch();
async function shoot(opts, file, clip, full = false) {
  const page = await browser.newPage(opts);
  await page.goto(url);
  if (clip) await page.addStyleTag({ content: '.meta{visibility:hidden}' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3200); // let the hero line finish drawing
  await page.screenshot({ path: file, clip, fullPage: full });
  await page.close();
}

// 1. Banner, light and dark, 1280x640: the top of the live site.
for (const scheme of ['light', 'dark']) {
  await shoot({ viewport: { width: 1280, height: 800 }, colorScheme: scheme },
    `${out}/banner-${scheme}.png`, { x: 0, y: 0, width: 1280, height: 640 });
}
// The light banner doubles as the social preview, served from the site root.
copyFileSync(`${out}/banner-light.png`, resolve('docs/og.png'));

// 2. The site on a phone (hero and the Dubai-ing the System card).
await shoot({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }, `${out}/site-phone.png`);
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.goto(url + '#dubai');
await page.addStyleTag({ content: '.top{position:static} [data-reveal]{opacity:1!important;transform:none!important}' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
await page.locator('#dubai').screenshot({ path: `${out}/site-dubai.png` });
await browser.close();
server.kill();

// 3. The compliance loop diagram, light and dark (no mermaid blocks in the README).
const mmd = resolve('scripts/readme/loop.mmd');
execSync(`mmdc -i ${mmd} -o ${out}/loop-light.png -t neutral -b white -w 1400 -s 2`);
execSync(`mmdc -i ${mmd} -o ${out}/loop-dark.png -t dark -b "#141414" -w 1400 -s 2`);

// 4. Stills from the proposal PDF (page numbers of the current build).
const stills = { 'page-title': 1, 'page-loop': 10, 'page-graphs': 19, 'page-reading': 31 };
for (const [name, p] of Object.entries(stills)) {
  execSync(`pdftoppm -f ${p} -l ${p} -r 80 -png -singlefile Scout_Ahead_Closing_the_Implementation_Gap.pdf ${out}/${name}`);
}
console.log('Media written to docs/readme/ and docs/og.png');
