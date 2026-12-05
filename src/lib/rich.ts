import type { Lang } from '../i18n';
import { philosopherById } from '../data/philosophers';
import { termsFor } from '../data/l10n';
import { url } from './routes';

const termCache: Partial<Record<Lang, Record<string, { term: string; def: string }>>> = {};
/** A glossary entry for links and tooltips: its page anchor, its name and its one-line definition. */
export function term(id: string, lang: Lang) {
  const map = (termCache[lang] ??= Object.fromEntries(termsFor(lang).map((g) => [g.id, { term: g.term, def: g.def }])));
  const e = map[id];
  return e ? { href: url(lang, 'glossary', undefined, id), term: e.term, def: e.def } : undefined;
}
/** Glossary term in running text: "Compatibilism" → "compatibilism". */
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Research text to safe HTML: `plato` becomes a link to the thinker's page (short name), `term` a link
 * to the glossary entry, *Title* becomes <em>. Everything else is escaped.
 */
export function rich(text: string | undefined, lang: Lang): string {
  if (!text) return '';
  return esc(text)
    .replace(/`([\w.-]+)`/g, (_, id: string) => {
      const p = philosopherById[id];
      if (p) return `<a href="${url(lang, 'philosophers', p.slug)}">${esc(p.short[lang])}</a>`;
      const g = term(id, lang);
      if (g) return `<a class="gl" href="${g.href}" data-def="${esc(g.def)}">${esc(lower(g.term))}</a>`;
      return esc(id.replace(/-/g, ' '));
    })
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

/** Plain text (meta descriptions, JSON-LD): ids become names, markers go. */
export function plain(text: string | undefined, lang: Lang): string {
  if (!text) return '';
  return text
    .replace(/`([\w.-]+)`/g, (_, id: string) => philosopherById[id]?.short[lang] ?? id.replace(/-/g, ' '))
    .replace(/\*([^*\n]+)\*/g, '$1');
}

/** "nietzsche (as critic)" → the thinker it names, if the list item starts with a thinker id. */
export function personIn(item: string) {
  const id = item.match(/^`?([\w-]+)`?/)?.[1];
  return id ? philosopherById[id] : undefined;
}
