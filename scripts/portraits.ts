/**
 * Portraits for the 47 philosophers, free licences only (`npm run portraits`).
 *
 * For each person: the lead image of their English Wikipedia article (or a file picked in PICKS),
 * looked up on Wikimedia Commons. Only files hosted on Commons with a public-domain, CC0, CC BY or
 * CC BY-SA licence are used (non-free "fair use" files live on Wikipedia, not Commons, and are skipped).
 * Images are resized and saved in public/portraits/ (served from our domain: no hotlinking, so visitors
 * never contact a third party). Credits (author, licence, source page) go to src/data/portraits.json;
 * the profile page prints them under the picture, as CC BY and CC BY-SA require.
 *
 * Re-run after changing PICKS; check the contact sheet before committing (wrong person, a signature or a
 * book cover instead of a face).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { people } from '../src/data/people';

const UA = 'portrait-fetch/1.0 (one-off static site build script)';
const OUT_DIR = 'public/portraits';
const LARGE = 480;
const SMALL = 144;
const JSON_OUT = 'src/data/portraits.json';
/** `npm run portraits -- --force` downloads every image again; otherwise unchanged files are kept. */
const FORCE = process.argv.includes('--force');

/** Files picked by hand (Commons file names) when the lead image is not a face or not free. */
const PICKS: Record<string, string> = {
  laozi: 'Zhang_Lu-Laozi_Riding_an_Ox.jpg', // lead image is the name in characters
  avicenna: 'Portrait_of_Avicenna_Wellcome_M0000768.jpg', // lead image is marked "No restrictions", not a licence
};
// Pyrrho: no portrait survives and Wikipedia has none, so his profile keeps the plain cover.

/** Author lines shortened by hand where Commons holds a long note (facts from the file page). */
const ARTIST: Record<string, string> = {
  buddha: 'พระมหาเทวประภาส วชิรญาณเมธี',
  pascal: 'Unknown artist, after François Quesnel',
  rand: 'Talbot (credited), Bobbs-Merrill',
  rawls: 'Alec Rawls',
  kierkegaard: 'Royal Danish Library',
};

/** Licences we accept, by the Commons `License` code. */
const FREE = /^(pd|cc0|cc-by-\d|cc-by-sa-\d)/i;

interface Credit {
  file: string; width: number; height: number;
  title: string; artist: string; license: string; licenseUrl: string; source: string;
}

async function get(u: URL | string): Promise<Response> {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(u, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    const wait = Number(r.headers.get('retry-after')) || 5 * (i + 1);
    console.log(`  ${r.status}, waiting ${wait}s`);
    await new Promise((res) => setTimeout(res, wait * 1000 + 500));
  }
  throw new Error(`failed: ${u}`);
}

async function api(host: string, params: Record<string, string>): Promise<any> {
  const u = new URL(`https://${host}/w/api.php`);
  for (const [k, v] of Object.entries({ format: 'json', formatversion: '2', ...params })) u.searchParams.set(k, v);
  return (await get(u)).json();
}

const text = (html = '') => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/\s+/g, ' ').trim();

/** Lead image file per Wikipedia title, in one request (the API takes up to 50 titles). */
async function leadImages(titles: string[]): Promise<Map<string, string>> {
  const j = await api('en.wikipedia.org', { action: 'query', prop: 'pageimages', piprop: 'name', pilimit: '50', redirects: '1', titles: titles.join('|') });
  const alias = new Map<string, string>();
  for (const x of [...(j.query?.normalized ?? []), ...(j.query?.redirects ?? [])]) alias.set(x.from, x.to);
  const byTitle = new Map<string, string>();
  for (const pg of j.query?.pages ?? []) if (pg.pageimage) byTitle.set(pg.title, pg.pageimage);
  const out = new Map<string, string>();
  for (const t of titles) {
    let k = t;
    for (let i = 0; i < 3 && alias.has(k); i++) k = alias.get(k)!;
    const f = byTitle.get(k);
    if (f) out.set(t, f);
  }
  return out;
}

/** Commons info per file name, in one request. */
async function commonsInfo(files: string[]): Promise<Map<string, any>> {
  const j = await api('commons.wikimedia.org', {
    action: 'query', prop: 'imageinfo', titles: files.map((f) => `File:${f}`).join('|'),
    iiprop: 'url|extmetadata|mime', iiurlwidth: String(LARGE * 2),
  });
  const alias = new Map<string, string>();
  for (const x of j.query?.normalized ?? []) alias.set(x.to, x.from);
  const out = new Map<string, any>();
  for (const pg of j.query?.pages ?? []) {
    if (pg.missing || !pg.imageinfo?.[0]) continue;
    const asked = (alias.get(pg.title) ?? pg.title).replace(/^File:/, '');
    out.set(asked, pg.imageinfo[0]);
    out.set(pg.title.replace(/^File:/, ''), pg.imageinfo[0]);
  }
  return out;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const credits: Record<string, Credit> = {};
  const before: Record<string, Credit> = existsSync(JSON_OUT) ? JSON.parse(readFileSync(JSON_OUT, 'utf8')) : {};
  const skipped: string[] = [];
  const lead = await leadImages(people.filter((p) => !PICKS[p.id]).map((p) => p.wiki.en));
  const fileOf = (id: string, title: string) => PICKS[id] ?? lead.get(title);
  const wanted = people.map((p) => fileOf(p.id, p.wiki.en)).filter((f): f is string => !!f);
  const info0 = await commonsInfo(wanted);
  for (const p of people) {
    const name = fileOf(p.id, p.wiki.en);
    if (!name) { skipped.push(`${p.id}: no lead image`); continue; }
    const info = info0.get(name) ?? info0.get(name.replace(/_/g, ' '));
    if (!info) { skipped.push(`${p.id}: ${name} not on Commons (likely non-free)`); continue; }
    const m = info.extmetadata ?? {};
    const code: string = m.License?.value ?? '';
    if (!FREE.test(code)) { skipped.push(`${p.id}: ${name} licence "${code || m.LicenseShortName?.value}" not accepted`); continue; }
    const had = before[p.id];
    const cached = !FORCE && had?.file === name && existsSync(`${OUT_DIR}/${p.id}.webp`) && existsSync(`${OUT_DIR}/${p.id}-s.webp`);
    let width = had?.width ?? 0, height = had?.height ?? 0;
    if (!cached) {
      const img = Buffer.from(await (await get(info.thumburl ?? info.url)).arrayBuffer());
      const big = sharp(img).rotate().resize({ width: LARGE, withoutEnlargement: true }).webp({ quality: 78 });
      ({ width, height } = await big.toFile(`${OUT_DIR}/${p.id}.webp`));
      await sharp(img).rotate().resize({ width: SMALL, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${OUT_DIR}/${p.id}-s.webp`);
      await new Promise((res) => setTimeout(res, 1200));
    }
    credits[p.id] = {
      file: name, width, height,
      title: text(m.ObjectName?.value) || name.replace(/\.[a-z]+$/i, '').replace(/_/g, ' '),
      artist: ARTIST[p.id] ?? (text(m.Artist?.value).replace(/^(.+) \1$/, '$1').replace(/\s*\(Life time:[^)]*\)/, '') || 'Unknown author'),
      license: m.LicenseShortName?.value ?? code,
      licenseUrl: m.LicenseUrl?.value ?? '',
      source: info.descriptionurl,
    };
    console.log(`${p.id}: ${name} [${credits[p.id].license}]${cached ? ' (cached)' : ''}`);
  }
  writeFileSync(JSON_OUT, JSON.stringify(credits, null, 2) + '\n');
  console.log(`\n${Object.keys(credits).length} portraits; skipped ${skipped.length}:\n${skipped.join('\n')}`);
}

main();
