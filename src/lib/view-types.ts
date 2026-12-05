/** Props shapes passed from Astro pages to the Svelte islands (serialised into the HTML). */
export interface QuizOption { id: string; label: string; term?: string; detail?: string; analogy?: string; who?: string[] }
export interface QuizQuestion { id: string; branch: string; text: string; hint?: string; explain: string; more: string; options: QuizOption[] }
export interface QuizBranch { id: string; color: string; name: string }

export interface ResultThinker {
  id: string; name: string; short: string; dates: string; era: string; color: string; tagline: string; url: string;
  /** Portrait (src/data/portraits.ts): small file for thumbnails, full file for the cover; none for Pyrrho. */
  pic?: { small: string; full: string; focus: string };
  stances: Record<string, Record<string, number> | null>;
  confidence: Record<string, 'high' | 'medium' | 'low'>;
}
export interface ResultQuestion {
  id: string; branch: string; text: string; more: string;
  /** `href`: the answer's glossary entry, or its explanation on the question page; `def`: the glossary definition. */
  options: { id: string; label: string; term?: string; axes?: { x?: number; y?: number }; href: string; def?: string }[];
  /** PhilPapers 2020 figure per option id, when the survey asked a matching question. */
  pp?: Record<string, { pct: number; label: string }>;
  /** General-public figure (src/data/public-surveys.ts), localized. */
  pub?: { who: string; groups: { ids: string[]; pct: number; label: string; tag?: boolean }[]; rest?: string[] };
}
