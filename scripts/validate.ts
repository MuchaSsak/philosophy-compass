/**
 * Data sanity check. Run: npm run validate
 * 1. Every stance and survey figure names a real question and option.
 * 2. Each thinker, answering with their own strongest options, ranks themselves first.
 * 3. No em dash (U+2014) in shipped source or locale files (owner's standing rule).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { questions } from '../src/data/questions';
import { philosophers } from '../src/data/philosophers';
import { philpapers } from '../src/data/philpapers';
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
