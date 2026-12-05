/**
 * Turns the research files in .claude/project-info/research/ into JSON under src/data/gen/.
 * The research files stay the source of truth; re-run after editing them: npm run import
 *
 * - stances-*.md            → philosophers.json (profile + stance matrix with confidence)
 * - stances-rescore-*.md    → overrides for questions re-scored after bank v2 (optional)
 * - questions-explained.md  → explainers.json (explain + per-option term/detail/analogy/for/against/who)
 * - glossary.md, schools.md, thought-experiments.md → glossary.json, schools.json, experiments.json
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const R = '.claude/project-info/research';
const OUT = 'src/data/gen';
// Owner's rule: no em dash anywhere in shipped text; research prose has a few, so they become " - ".
// En dashes go too (spaced ones as " - ", ranges as "-"), so the site uses one dash.
const read = (f: string) =>
  readFileSync(join(R, f), 'utf8').replace(/\r\n/g, '\n').replace(/\s*—\s*/g, ' - ').replace(/\s+–\s+/g, ' - ').replace(/–/g, '-');
mkdirSync(OUT, { recursive: true });

/** Splits markdown into blocks at a heading level ("## "). */
function blocks(md: string, level = '## ') {
  const parts = md.split(new RegExp(`^${level}`, 'm')).slice(1);
  return parts.map((p) => {
    const nl = p.indexOf('\n');
    return { title: p.slice(0, nl).trim(), body: p.slice(nl + 1) };
  });
}

const strip = (s: string) => s.replace(/`/g, '').trim();
const ids = (s: string) => [...s.matchAll(/`([^`]+)`/g)].map((m) => m[1]);

/**
 * "- key: value" bullets at column 0; "  - item" nested bullets become arrays;
 * indented lines without a bullet continue the previous value.
 */
function fields(body: string) {
  const out: Record<string, string | string[]> = {};
  let key = '';
  let lastWasItem = false;
  for (const line of body.split('\n')) {
    if (/^#{1,6} /.test(line) || line.trim() === '---') { key = ''; continue; }
    const top = line.match(/^- ([a-zA-Z_ ]+?):\s*(.*)$/);
    if (top) {
      key = top[1].trim().replace(/ /g, '_');
      out[key] = top[2].trim();
      lastWasItem = false;
      continue;
    }
    const item = line.match(/^\s{2,}- (.*)$/);
    if (item && key) {
      const cur = out[key];
      out[key] = Array.isArray(cur) ? [...cur, item[1].trim()] : cur ? [cur, item[1].trim()] : [item[1].trim()];
      lastWasItem = true;
      continue;
    }
    const cont = line.match(/^\s+(\S.*)$/);
    if (cont && key) {
      const cur = out[key];
      if (Array.isArray(cur) && lastWasItem) cur[cur.length - 1] += ' ' + cont[1].trim();
      else if (typeof cur === 'string') out[key] = (cur + ' ' + cont[1].trim()).trim();
    }
  }
  return out;
}
const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v.join(' ') : v ?? '').trim();
const arr = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);
/** Splits a list at a separator, but never inside parentheses ("Stoic (later, Roman), Cynic"). */
function list(s: string, sep: ',' | ';') {
  const out: string[] = [];
  let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === sep && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

/* ---------- philosophers ---------- */
type Stance = { scores: Record<string, number>; confidence: string; basis: string } | null;
const STANCE = /^- q:([\w-]+) \| (.+?) \| (high|medium|low|-) \| (.*)$/;

function parseStances(body: string) {
  const out: Record<string, Stance> = {};
  for (const line of body.split('\n')) {
    const m = line.match(STANCE);
    if (!m) continue;
    const [, q, sc, conf, basis] = m;
    if (sc.trim() === 'null') { out[q] = null; continue; }
    const scores: Record<string, number> = {};
    for (const pair of sc.split(',')) {
      const [o, v] = pair.split('=').map((x) => x.trim());
      scores[o] = Number(v);
    }
    out[q] = { scores, confidence: conf, basis: basis.trim() };
  }
  return out;
}

const stanceFiles = ['greek-roman', 'asia-medieval', 'early-modern', '19th-century', 'contemporary'];
const philosophers: Record<string, unknown>[] = [];
for (const f of stanceFiles) {
  const file = `2026-12-05-stances-${f}.md`;
  if (!existsSync(join(R, file))) { console.warn(`missing ${file}`); continue; }
  for (const b of blocks(read(file))) {
    const m = b.title.match(/^([\w-]+):\s*(.+)$/);
    if (!m) continue;
    const [, id, fullName] = m;
    const prof = b.body.split(/^### Stances/m)[0];
    const st = b.body.split(/^### Stances/m)[1] ?? '';
    const p = fields(prof);
    const quote = str(p.quote).split(' | ');
    philosophers.push({
      id,
      fullName,
      name: str(p.name),
      dates: str(p.dates),
      place: str(p.place),
      era: str(p.era),
      tradition: str(p.tradition),
      schools: list(str(p.schools), ','),
      tagline: str(p.tagline),
      summary: str(p.summary),
      ideas: arr(p.ideas),
      works: list(str(p.works), ';'),
      quote: quote[0] ? { text: quote[0].replace(/^"|"$/g, ''), source: quote[1] ?? '', translation: quote[2] ?? '', url: quote[3] ?? '' } : null,
      quoteStatus: str(p.quote_status),
      influencedBy: list(str(p.influenced_by), ','),
      influenced: list(str(p.influenced), ','),
      note: str(p.note),
      group: f,
      stances: parseStances(st),
    });
  }
}

// Re-scored questions (bank v2) override the first pass, per philosopher and question.
{
  let n = 0;
  const files = readdirSync(R).filter((f) => /^\d{4}-\d{2}-\d{2}-stances-rescore.*\.md$/.test(f)).sort();
  for (const b of files.flatMap((f) => blocks(read(f)))) {
    if (!/^[\w-]+:/.test(b.title)) continue; // "## Changes" and other notes
    const id = b.title.split(":")[0].trim();
    const p = philosophers.find((x) => x.id === id) as { stances: Record<string, Stance> } | undefined;
    if (!p) { console.warn(`rescore: unknown ${id}`); continue; }
    const st = parseStances(b.body);
    for (const [q, v] of Object.entries(st)) { p.stances[q] = v; n++; }
  }
  console.log(`rescore: ${n} stance lines applied`);
}
writeFileSync(join(OUT, 'philosophers.json'), JSON.stringify(philosophers, null, 1));
console.log(`philosophers: ${philosophers.length}`);

/* ---------- question explainers ---------- */
{
  const md = read('2026-12-05-questions-explained.md');
  const partB = md.split(/^## B\. Explainers/m)[1].split(/^## Wording fixes/m)[0];
  const out: Record<string, unknown> = {};
  for (const b of blocks(partB)) {
    const qid = b.title.trim();
    const lines = b.body.split('\n');
    const q: { explain: string; options: Record<string, Record<string, string>>; experiments: string[] } = { explain: '', options: {}, experiments: [] };
    let mode: 'explain' | 'opt' | 'exp' | 'skip' | '' = '';
    let opt = '';
    let key = '';
    for (const line of lines) {
      let m;
      if ((m = line.match(/^- \*\*explain\*\*:\s*(.*)$/))) { mode = 'explain'; q.explain = m[1].trim(); continue; }
      if ((m = line.match(/^- \*\*`([\w-]+)`\*\*/))) { mode = 'opt'; opt = m[1]; q.options[opt] = {}; key = ''; continue; }
      if (/^- \*\*thought experiments\*\*/.test(line)) { mode = 'exp'; continue; }
      if (/^- \*\*/.test(line)) { mode = 'skip'; continue; }
      if (mode === 'explain' && /^\s+\S/.test(line)) { q.explain += ' ' + line.trim(); continue; }
      if (mode === 'opt') {
        if ((m = line.match(/^\s{2}- (\w+):\s*(.*)$/))) { key = m[1]; q.options[opt][key] = m[2].trim(); continue; }
        if (key && /^\s{4,}\S/.test(line)) { q.options[opt][key] += ' ' + line.trim(); continue; }
      }
      if (mode === 'exp') {
        if ((m = line.match(/^\s{2}- (.*)$/))) { q.experiments.push(m[1].trim()); continue; }
        if (/^\s{4,}\S/.test(line) && q.experiments.length) { q.experiments[q.experiments.length - 1] += ' ' + line.trim(); continue; }
      }
    }
    out[qid] = q;
  }
  writeFileSync(join(OUT, 'explainers.json'), JSON.stringify(out, null, 1));
  console.log(`explainers: ${Object.keys(out).length}`);
}

/* ---------- glossary, schools, thought experiments ---------- */
function entries(file: string, map: (title: string, f: Record<string, string | string[]>) => Record<string, unknown> | null) {
  const out: Record<string, unknown>[] = [];
  for (const b of blocks(read(file))) {
    const f = fields(b.body);
    if (!f.id) continue;
    const e = map(b.title, f);
    if (e) out.push(e);
  }
  return out;
}

const glossary = entries('2026-12-05-glossary.md', (title, f) => ({
  id: strip(str(f.id)),
  term: title,
  group: str(f.group),
  def: str(f.def),
  analogy: str(f.analogy) || undefined,
  trap: str(f.trap) || undefined,
  also: ids(str(f.also)),
  people: ids(str(f.people)),
  source: str(f.source),
  note: str(f.note) || undefined,
}));
writeFileSync(join(OUT, 'glossary.json'), JSON.stringify(glossary, null, 1));
console.log(`glossary: ${glossary.length}`);

const schools = entries('2026-12-05-schools.md', (title, f) => ({
  id: strip(str(f.id)),
  name: title,
  era: str(f.era),
  region: str(f.region),
  founders: str(f.founders),
  figures: str(f.key_figures),
  figureIds: ids(str(f.key_figures)),
  summary: str(f.summary),
  ideas: arr(f.core_ideas),
  analogy: str(f.analogy) || undefined,
  everyday: str(f.everyday_meaning) || undefined,
  glossary: ids(str(f.glossary)),
  quiz: ids(str(f.quiz)),
  sources: str(f.sources),
  note: str(f.note) || undefined,
}));
writeFileSync(join(OUT, 'schools.json'), JSON.stringify(schools, null, 1));
console.log(`schools: ${schools.length}`);

const experiments = entries('2026-12-05-thought-experiments.md', (title, f) => ({
  id: strip(str(f.id)),
  name: title,
  author: str(f.author),
  authorIds: ids(str(f.author)),
  work: str(f.work),
  year: str(f.year),
  setup: str(f.setup),
  question: str(f.question),
  responses: arr(f.responses),
  quiz: str(f.quiz),
  quizIds: ids(str(f.quiz)),
  glossary: ids(str(f.glossary)),
  people: ids(str(f.people)),
  sources: str(f.sources),
  note: str(f.note) || undefined,
}));
writeFileSync(join(OUT, 'experiments.json'), JSON.stringify(experiments, null, 1));
console.log(`experiments: ${experiments.length}`);
