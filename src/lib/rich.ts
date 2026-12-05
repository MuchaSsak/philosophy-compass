import type { Lang } from '../i18n';
import { philosopherById } from '../data/philosophers';
import { termsFor } from '../data/l10n';
import { url } from './routes';

const termCache: Partial<Record<Lang, Record<string, string>>> = {};
/** Glossary term in running text: "Compatibilism" → "compatibilism". */
function termName(id: string, lang: Lang) {
  const map = (termCache[lang] ??= Object.fromEntries(termsFor(lang).map((g) => [g.id, g.term])));
  const t = map[id];
  return t ? t.charAt(0).toLowerCase() + t.slice(1) : undefined;
}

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
      const term = termName(id, lang);
      if (term) return `<a href="${url(lang, 'glossary', undefined, id)}">${esc(term)}</a>`;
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
