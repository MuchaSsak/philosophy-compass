import raw from './portraits.json';
import type { Lang } from '../i18n';

/**
 * Portraits from Wikimedia Commons, free licences only, saved in public/portraits/ by
 * `npm run portraits` (scripts/portraits.ts writes portraits.json). A thinker with no free portrait
 * (Pyrrho) has no entry: pages show the plain cover.
 */
export interface Portrait {
  file: string; width: number; height: number;
  title: string; artist: string; license: string; licenseUrl: string; source: string;
}

export const portraits = raw as Record<string, Portrait>;

/** Width of the small file (`-s.webp`); keep in step with SMALL in scripts/portraits.ts. */
const SMALL = 144;

export function portraitOf(id: string) {
  const p = portraits[id];
  if (!p) return undefined;
  return {
    ...p,
    src: `/portraits/${id}.webp`,
    small: { src: `/portraits/${id}-s.webp`, width: Math.min(SMALL, p.width), height: Math.round((p.height * Math.min(SMALL, p.width)) / p.width) },
    /** Where the face is, for object-fit crops (default: upper middle). */
    focus: FOCUS[id] ?? '50% 22%',
  };
}

/** Crops that need the face placed by hand (full figures, groups). */
const FOCUS: Record<string, string> = {
  buddha: '50% 30%',
  laozi: '45% 55%',
  shankara: '38% 45%',
  zhuangzi: '50% 12%',
  augustine: '50% 18%',
};

export const licenseName = (p: Portrait, lang: Lang) =>
  lang === 'pl' && p.license === 'Public domain' ? 'domena publiczna' : p.license;
