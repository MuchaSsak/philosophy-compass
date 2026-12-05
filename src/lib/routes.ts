import type { Lang } from '../i18n';

/** Section slugs per language: Polish URLs use Polish words (SEO research, 2026-12-05). */
export const SECTIONS = {
  quiz: { en: 'quiz', pl: 'test' },
  results: { en: 'results', pl: 'wynik' },
  philosophers: { en: 'philosophers', pl: 'filozofowie' },
  questions: { en: 'questions', pl: 'pytania' },
  schools: { en: 'schools', pl: 'szkoly' },
  experiments: { en: 'thought-experiments', pl: 'eksperymenty-myslowe' },
  glossary: { en: 'glossary', pl: 'slownik' },
  survey: { en: 'philpapers-survey', pl: 'ankieta-philpapers' },
  about: { en: 'how-it-works', pl: 'jak-to-dziala' },
  privacy: { en: 'privacy', pl: 'prywatnosc' },
  terms: { en: 'terms', pl: 'regulamin' },
  /** Not in the navigation: linked from the home page bar only (owner, 2026-12-05). */
  voice: { en: 'voice', pl: 'rozmowa-glosowa' },
} as const satisfies Record<string, Record<Lang, string>>;

export type Section = keyof typeof SECTIONS;

/** A slug that may differ per language (philosopher "descartes" / "kartezjusz"). */
export type Slug = string | Record<Lang, string>;
const pick = (s: Slug, lang: Lang) => (typeof s === 'string' ? s : s[lang]);

/** "/en", "/pl/filozofowie", "/pl/filozofowie/kartezjusz", optional "#anchor". */
export function url(lang: Lang, section?: Section, slug?: Slug, hash?: string) {
  let p = `/${lang}`;
  if (section) p += `/${SECTIONS[section][lang]}`;
  if (section && slug) p += `/${pick(slug, lang)}`;
  return hash ? `${p}#${hash}` : p;
}

/** The same page in every language, for hreflang and the language menu. */
export function alternates(section?: Section, slug?: Slug): Record<Lang, string> {
  return { en: url('en', section, slug), pl: url('pl', section, slug) };
}

/** Which section a localized segment belongs to ("filozofowie" → "philosophers"). */
export function sectionOf(lang: Lang, segment: string): Section | undefined {
  return (Object.keys(SECTIONS) as Section[]).find((k) => SECTIONS[k][lang] === segment);
}
