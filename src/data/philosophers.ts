import raw from './gen/philosophers.json';
import { people, type Person } from './people';
import type { Lang } from '../i18n';

/** Score 0..1 per option id. */
export type Stance = Record<string, number>;
export type Confidence = 'high' | 'medium' | 'low';

export type Era = 'ancient' | 'medieval' | 'early-modern' | 'modern' | 'contemporary';
/** Each era is an imprint with its own bookcloth colour (white text passes AA on all of them). */
export const ERAS: Record<Era, { color: string; name: Record<Lang, string> }> = {
  ancient: { color: '#7a6040', name: { en: 'Ancient', pl: 'Starożytność' } },
  medieval: { color: '#8a4a3c', name: { en: 'Medieval', pl: 'Średniowiecze' } },
  'early-modern': { color: '#376f6a', name: { en: 'Early modern', pl: 'Nowożytność' } },
  modern: { color: '#5d5a8a', name: { en: '19th century', pl: 'XIX wiek' } },
  contemporary: { color: '#3f6d9a', name: { en: '20th-21st century', pl: 'XX-XXI wiek' } },
};

interface RawStance { scores: Stance; confidence: string; basis: string }
interface RawPhilosopher {
  id: string; name: string; era: string; tradition: string; schools: string[];
  tagline: string; summary: string; ideas: string[]; works: string[];
  quote: { text: string; source: string; translation: string; url: string } | null;
  influencedBy: string[]; influenced: string[]; place: string; note: string;
  stances: Record<string, RawStance | null>;
}

export interface Philosopher extends Person {
  era: Era;
  color: string;
  tradition: string;
  stances: Record<string, Stance | null>;
  confidence: Record<string, Confidence>;
  /** English research text (profile); Polish overlays live in src/data/pl/. */
  en: {
    tagline: string; summary: string; ideas: string[]; works: string[]; place: string;
    schools: string[]; quote: RawPhilosopher['quote'];
  };
  influencedBy: string[];
  influenced: string[];
}

const byId = Object.fromEntries((raw as unknown as RawPhilosopher[]).map((r) => [r.id, r]));

export const philosophers: Philosopher[] = people.map((p) => {
  const r = byId[p.id];
  if (!r) throw new Error(`no research for ${p.id}`);
  const era = r.era as Era;
  const stances: Record<string, Stance | null> = {};
  const confidence: Record<string, Confidence> = {};
  for (const [q, s] of Object.entries(r.stances)) {
    stances[q] = s ? s.scores : null;
    if (s) confidence[q] = (s.confidence as Confidence) ?? 'medium';
  }
  return {
    ...p,
    era,
    color: ERAS[era].color,
    tradition: r.tradition,
    stances,
    confidence,
    en: { tagline: r.tagline, summary: r.summary, ideas: r.ideas, works: r.works, place: r.place, schools: r.schools, quote: r.quote },
    influencedBy: r.influencedBy,
    influenced: r.influenced,
  };
});

export const philosopherById: Record<string, Philosopher> = Object.fromEntries(philosophers.map((p) => [p.id, p]));
