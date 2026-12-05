/**
 * Localized views of the data. English lives in the source modules and src/data/gen/; Polish
 * overlays live in src/data/pl/*.json (keyed by id, translatable fields only). A missing Polish
 * entry falls back to English, and `npm run validate` lists every gap.
 */
import type { Lang } from '../i18n';
import { questions, type Question } from './questions';
import { explainers, type QuestionExplainer, type OptionExplainer } from './explainers';
import { philosophers, philosopherById, type Philosopher } from './philosophers';
import glossaryRaw from './gen/glossary.json';
import schoolsRaw from './gen/schools.json';
import experimentsRaw from './gen/experiments.json';
import { slugify } from './slugs';

type Json = Record<string, any>;
const plFiles = import.meta.glob('./pl/*.json', { eager: true, import: 'default' }) as Record<string, Json>;
/** Merges "name.json" and split parts ("name-1.json", "name-2.json"). */
function pl(name: string): Json {
  const out: Json = {};
  for (const [path, data] of Object.entries(plFiles)) {
    if (new RegExp(`/${name}(-\\d+)?\\.json$`).test(path)) Object.assign(out, data);
  }
  return out;
}
const PL = {
  questions: pl('questions'),
  explainers: pl('explainers'),
  philosophers: pl('philosophers'),
  glossary: pl('glossary'),
  schools: pl('schools'),
  experiments: pl('experiments'),
};

/* ---------- quiz questions ---------- */
export function questionsFor(lang: Lang): Question[] {
  if (lang === 'en') return questions;
  return questions.map((q) => {
    const t = PL.questions[q.id];
    if (!t) return q;
    return {
      ...q,
      text: t.text ?? q.text,
      hint: t.hint ?? q.hint,
      options: q.options.map((o) => ({ ...o, label: t.options?.[o.id]?.label ?? o.label, term: t.options?.[o.id]?.term ?? o.term })),
    };
  });
}

export function explainerFor(lang: Lang, qid: string): QuestionExplainer {
  const en = explainers[qid];
  const t = lang === 'pl' ? PL.explainers[qid] : undefined;
  if (!t) return en;
  const options: Record<string, OptionExplainer> = {};
  for (const [o, v] of Object.entries(en.options)) options[o] = { ...v, ...(t.options?.[o] ?? {}) };
  return { explain: t.explain ?? en.explain, options, experiments: t.experiments ?? en.experiments };
}

/* ---------- philosophers ---------- */
export interface Profile {
  tagline: string; summary: string; ideas: string[]; works: string[]; place: string; schools: string[];
  quote: { text: string; source: string; note: string; url?: string } | null;
}

export function profileFor(lang: Lang, p: Philosopher): Profile {
  const en = p.en;
  const tr = en.quote?.translation ?? '';
  // "original English (1739)" is not a translation: say so plainly.
  const note = !tr ? '' : /^original/i.test(tr) ? tr.charAt(0).toUpperCase() + tr.slice(1) : `Translation: ${tr}`;
  const enQuote = en.quote ? { text: en.quote.text, source: en.quote.source, note, url: en.quote.url || undefined } : null;
  const t = lang === 'pl' ? PL.philosophers[p.id] : undefined;
  if (!t) return { ...en, quote: enQuote };
  return {
    tagline: t.tagline ?? en.tagline,
    summary: t.summary ?? en.summary,
    ideas: t.ideas ?? en.ideas,
    works: t.works ?? en.works,
    place: t.place ?? en.place,
    schools: t.schools ?? en.schools,
    quote: t.quote && enQuote ? { ...t.quote, url: enQuote.url } : enQuote,
  };
}

export { philosophers, philosopherById };

/* ---------- glossary, schools, thought experiments ---------- */
const OUR47 = /our 47|naszych 47/;
/**
 * Research notes say who is "not in our 47" (our selection of thinkers). True, but readers need not
 * see it: drop those remarks, keep everything else in the brackets.
 */
export function dropOur47(s: string): string {
  if (!OUR47.test(s)) return s;
  return s
    .replace(/\s*(?:Neither is in our 47|Żadnej z nich nie ma wśród naszych 47 filozofów)\.?/g, '')
    .replace(/\(([^()]*)\)/g, (m, inner: string) => {
      if (!OUR47.test(inner)) return m;
      const kept = inner.split(/[;,]\s*/).filter((part) => !OUR47.test(part)).join('; ');
      return kept ? `(${kept})` : '';
    })
    .replace(/\s+([;,.])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .replace(/\.$/, '');
}
export interface Term { id: string; term: string; group: string; def: string; analogy?: string; trap?: string; also: string[]; people: string[]; source: string }
export const termsFor = (lang: Lang): Term[] =>
  (glossaryRaw as Term[]).map((g) => (lang === 'pl' && PL.glossary[g.id] ? { ...g, ...PL.glossary[g.id] } : g));

export interface School {
  id: string; name: string; era: string; region: string; founders: string; figures: string; figureIds: string[];
  summary: string; ideas: string[]; analogy?: string; everyday?: string; glossary: string[]; quiz: string[]; sources: string;
}
export const schoolsFor = (lang: Lang): School[] =>
  (schoolsRaw as School[]).map((s) => (lang === 'pl' && PL.schools[s.id] ? { ...s, ...PL.schools[s.id] } : s))
    .map((s) => ({ ...s, founders: dropOur47(s.founders), figures: dropOur47(s.figures) }));

export interface Experiment {
  id: string; name: string; author: string; authorIds: string[]; work: string; year: string; setup: string; question: string;
  responses: string[]; quizIds: string[]; glossary: string[]; people: string[]; sources: string;
}
export const experimentsFor = (lang: Lang): Experiment[] =>
  // `id` marks in author stay: rich() turns them into profile links, plain() into names.
  (experimentsRaw as Experiment[]).map((e) => (lang === 'pl' && PL.experiments[e.id] ? { ...e, ...PL.experiments[e.id] } : e))
    .map((e) => ({ ...e, author: dropOur47(e.author) }));

/** Page slug per language: English id, Polish from the Polish name (parenthetical dropped). */
export function experimentSlug(id: string): Record<Lang, string> {
  const pl = PL.experiments[id]?.name as string | undefined;
  return { en: id, pl: pl ? slugify(pl.replace(/\(.*?\)/g, '')) : id };
}
