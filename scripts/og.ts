/**
 * Renders the Open Graph images public/og-en.png and public/og-pl.png (1200x630) with Playwright's
 * Chromium, in the site's Paperback look: a cover on the left, a shelf of thinkers' spines on the right.
 * Run: npm run og. A re-render drops the provenance text chunk: re-embed it afterwards with
 * `sh .claude/skills/impeccable/scripts/impeccable embed-prompt public/og-<lang>.png --prompt "<origin>"`
 * (origin text: `--read` on the committed PNG prints it).
 */
import { chromium } from 'playwright';
import { resolve, join } from 'node:path';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { branches } from '../src/data/branches';
import { philosophers } from '../src/data/philosophers';

const font = (p: string) => pathToFileURL(resolve('node_modules/@fontsource-variable', p)).href;

const copy = {
  en: { brand: 'Philosophy Compass', title: 'Which philosophers think like you?', sub: '32 questions · 47 great thinkers · how 1,785 philosophers answered' },
  pl: { brand: 'Kompas filozoficzny', title: 'Którzy filozofowie myślą jak Ty?', sub: '32 pytania · 47 wielkich myślicieli · jak odpowiedziało 1785 filozofów' },
};

const SHELF = ['buddha', 'confucius', 'plato', 'aristotle', 'epicurus', 'augustine', 'aquinas', 'descartes', 'spinoza', 'hume', 'kant', 'mill', 'nietzsche', 'beauvoir', 'camus', 'rawls'];

function html(lang: 'en' | 'pl') {
  const c = copy[lang];
  const spines = SHELF.map((id, i) => {
    const p = philosophers.find((x) => x.id === id)!;
    const h = [430, 470, 450, 490, 420, 465, 440, 480, 455, 495, 470, 430, 485, 445, 460, 475][i];
    return `<div class="sp" style="height:${h}px;background:${p.color}"><span>${p.short[lang]}</span></div>`;
  }).join('');
  const band = branches.map((b) => `<i style="background:${b.color}"></i>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8">
  <link rel="stylesheet" href="${font('literata/opsz.css')}"><link rel="stylesheet" href="${font('archivo/wdth.css')}"><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #e7ddcd; color: #1a2531; overflow: hidden; display: grid; grid-template-columns: 560px 1fr; gap: 40px; padding: 56px 0 0 64px; }
  .cover { background: #f7f3eb; border-radius: 3px; box-shadow: 0 2px 2px rgb(40 30 15 / .12), 0 40px 60px -30px rgb(40 30 15 / .55); display: flex; flex-direction: column; height: 518px; overflow: hidden; }
  .top { background: #3f6d9a; color: #f7f3eb; padding: 18px 28px; font: 700 20px 'Archivo Variable'; font-stretch: 80%; letter-spacing: .07em; text-transform: uppercase; display: flex; align-items: center; gap: 12px; }
  .mid { flex: 1; padding: 34px 32px; display: flex; flex-direction: column; justify-content: center; }
  h1 { font: 500 62px/1.05 'Literata Variable'; letter-spacing: -.015em; }
  p { margin-top: 22px; font: 400 22px/1.4 'Literata Variable'; color: #505a66; }
  .band { display: flex; height: 18px; } .band i { flex: 1; }
  .shelf { align-self: end; display: flex; align-items: flex-end; gap: 4px; border-bottom: 10px solid #1a2531; padding-left: 8px; height: 574px; }
  .sp { flex: none; }
  .sp { width: 27px; border-radius: 2px 2px 0 0; display: flex; align-items: flex-start; justify-content: center; padding-top: 16px; box-shadow: inset -3px 0 0 rgb(0 0 0 / .12); }
  .sp span { writing-mode: vertical-rl; transform: rotate(180deg); color: #f7f3eb; font: 700 17px 'Archivo Variable'; font-stretch: 82%; letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; }
  </style></head><body>
  <div class="cover">
    <div class="top"><svg width="22" height="24" viewBox="0 0 24 26"><rect y="3" width="6" height="23" fill="#f7f3eb" opacity=".7"/><rect x="7.5" width="6" height="26" fill="#f7f3eb"/><rect x="15" y="6" width="6" height="20" fill="#f7f3eb" opacity=".7" transform="rotate(14 21 26)"/></svg>${c.brand}</div>
    <div class="mid"><h1>${c.title}</h1><p>${c.sub}</p></div>
    <div class="band">${band}</div>
  </div>
  <div class="shelf">${spines}</div>
  </body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const lang of ['en', 'pl'] as const) {
  // A file page (not about:blank) so the local @fontsource CSS and fonts can load.
  const file = join(mkdtempSync(join(tmpdir(), 'pc-og-')), `og-${lang}.html`);
  writeFileSync(file, html(lang));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og-${lang}.png` });
  console.log(`public/og-${lang}.png`);
}
await browser.close();
