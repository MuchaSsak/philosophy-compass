/** Props shapes passed from Astro pages to the Svelte islands (serialised into the HTML). */
export interface QuizOption { id: string; label: string; term?: string; detail?: string; analogy?: string; who?: string[] }
export interface QuizQuestion { id: string; branch: string; text: string; hint?: string; explain: string; more: string; options: QuizOption[] }
export interface QuizBranch { id: string; color: string; name: string }

export interface ResultThinker {
  id: string; name: string; short: string; dates: string; era: string; color: string; tagline: string; url: string;
  stances: Record<string, Record<string, number> | null>;
  confidence: Record<string, 'high' | 'medium' | 'low'>;
}
export interface ResultQuestion {
  id: string; branch: string; text: string; more: string;
  options: { id: string; label: string; term?: string; axes?: { x?: number; y?: number } }[];
  /** PhilPapers 2020 figure per option id, when the survey asked a matching question. */
  pp?: Record<string, { pct: number; label: string }>;
  /** General-public figure (src/data/public-surveys.ts), localized. */
  pub?: { who: string; groups: { ids: string[]; pct: number; label: string; tag?: boolean }[]; rest?: string[] };
}
