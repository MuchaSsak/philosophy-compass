/**
 * Data sanity check. Run: npm run validate
 * 1. Every stance and survey figure names a real question and option.
 * 2. Each thinker, answering with their own strongest options, ranks themselves first.
 * 3. Every quiz answer has a "Held by" list (src/data/holders.ts), no name twice in a question.
 * 4. No em dash (U+2014) in shipped source or locale files (owner's standing rule).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { questions } from '../src/data/questions';
import { philosophers } from '../src/data/philosophers';
import { philpapers } from '../src/data/philpapers';
import { HOLDERS } from '../src/data/holders';
import { publicSurveys } from '../src/data/public-surveys';
import { optionGlossary } from '../src/data/option-glossary';
import glossary from '../src/data/gen/glossary.json';
import { rankAll, idealAnswers } from '../src/lib/scoring';

let failures = 0;
const fail = (msg: string) => { failures++; console.log(`FAIL ${msg}`); };
const qById = Object.fromEntries(questions.map((q) => [q.id, q]));

for (const p of philosophers) {
  for (const q of questions) {
    if (!(q.id in p.stances)) fail(`${p.id}: no line for ${q.id}`);
    const st = p.stances[q.id];
    for (const k of Object.keys(st ?? {})) if (!q.options.some((o) => o.id === k)) fail(`${p.id}.${q.id}: unknown option ${k}`);
  }
  for (const q of Object.keys(p.stances)) if (!qById[q]) fail(`${p.id}: unknown question ${q}`);
}
for (const [qid, pp] of Object.entries(philpapers)) {
  if (!qById[qid]) { fail(`philpapers: unknown question ${qid}`); continue; }
  for (const o of Object.keys(pp.options)) if (!qById[qid].options.some((x) => x.id === o)) fail(`philpapers ${qid}: unknown option ${o}`);
}
// Quiz info "Held by" lists: every answer has one, every key is a real answer, no name twice in a question.
for (const q of questions) {
  const seen = new Map<string, string>();
  for (const o of q.options) {
    const names = HOLDERS[`${q.id}.${o.id}`];
    if (!names?.length) { fail(`holders: no names for ${q.id}.${o.id}`); continue; }
    for (const n of names) {
      if (seen.has(n)) fail(`holders ${q.id}: ${n} under both ${seen.get(n)} and ${o.id}`);
      seen.set(n, o.id);
    }
  }
}
for (const k of Object.keys(HOLDERS)) {
  const [qid, oid] = k.split('.');
  if (!qById[qid]?.options.some((o) => o.id === oid)) fail(`holders: unknown answer ${k}`);
}
// One of our 47 named under an answer must hold it at least half-way in their own stance data
// ("Hume", or "Bertrand Russell" whose last word is the short name "Russell").
const byShort = new Map(philosophers.map((p) => [p.short.en, p]));
for (const [k, names] of Object.entries(HOLDERS)) {
  const [qid, oid] = k.split('.');
  for (const n of names) {
    const p = byShort.get(n) ?? byShort.get(n.split(' ').pop()!);
    if (p && (p.stances[qid]?.[oid] ?? 0) < 0.5) fail(`holders ${k}: ${n} has ${p.stances[qid]?.[oid] ?? 0} there in their stances`);
  }
}

// Public survey figures: real question and option ids, each option in one group (or the rest) at most.
for (const [qid, f] of Object.entries(publicSurveys)) {
  const q = questions.find((x) => x.id === qid);
  if (!q) { fail(`public-surveys: unknown question ${qid}`); continue; }
  const used = new Set<string>();
  for (const id of [...f.groups.flatMap((g) => g.ids), ...(f.rest ?? [])]) {
    if (!q.options.some((o) => o.id === id)) fail(`public-surveys ${qid}: unknown option ${id}`);
    if (used.has(id)) fail(`public-surveys ${qid}: ${id} used twice`);
    used.add(id);
  }
  if (f.groups.reduce((s, g) => s + g.pct, 0) > 100) fail(`public-surveys ${qid}: groups add up to more than 100`);
}

// Answer → glossary links on the results page: every target entry exists.
const glossaryIds = new Set((glossary as { id: string }[]).map((g) => g.id));
for (const [k, id] of Object.entries(optionGlossary)) if (!glossaryIds.has(id)) fail(`option-glossary ${k}: no glossary entry ${id}`);

for (const p of philosophers) {
  const r = rankAll(philosophers, questions, idealAnswers(p, questions));
  const rank = r.findIndex((x) => x.id === p.id) + 1;
  const self = r[rank - 1];
  const next = r.find((x) => x.id !== p.id)!;
  if (rank !== 1) fail(`${p.id} ranks ${rank} on its own answers (${self.percent}%), first is ${r[0].id} ${r[0].percent}%`);
  else console.log(`ok   ${p.id.padEnd(16)} ${String(self.percent).padStart(3)}% on ${String(self.shared).padStart(2)} questions; next ${next.id} ${next.percent}%`);
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
for (const f of walk('src').filter((f) => /\.(astro|svelte|ts|json|po|css)$/.test(f))) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((l, i) => { if (l.includes('—')) fail(`em dash in ${f}:${i + 1}`); });
}

console.log(failures ? `\n${failures} problem(s)` : '\nall good');
process.exit(failures ? 1 : 0);
