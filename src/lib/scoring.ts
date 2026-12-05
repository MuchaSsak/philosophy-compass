import type { Question } from '../data/questions';

export type Stance = Record<string, number>;
export type Confidence = 'high' | 'medium' | 'low';
/** Option id per question id, or "skip" for "Not sure". */
export type Answers = Record<string, string>;

/** The fields scoring needs (kept small: this ships to the browser). */
export interface Scorable {
  id: string;
  stances: Record<string, Stance | null>;
  confidence?: Record<string, Confidence>;
}

export interface QuestionScore { questionId: string; answer: string; score: number }
export interface MatchResult {
  id: string;
  /** 0..100: agreement on shared questions, pulled towards 50% when few questions are shared. */
  percent: number;
  /** 0..1 agreement before that adjustment. */
  raw: number;
  /** 0..1 adjusted agreement (unrounded; used for ranking). */
  score: number;
  /** Questions both you and the thinker have a view on. */
  shared: number;
  breakdown: QuestionScore[];
}

/** Low-confidence stances count for less, so a contested reading cannot decide a match alone. */
const CONFIDENCE_WEIGHT: Record<Confidence, number> = { high: 1, medium: 0.8, low: 0.55 };
/** Shrinkage: K pseudo-questions at 50% agreement, so 6 of 6 shared answers cannot beat 28 of 30.
 *  It counts questions, not confidence weights, so a thinker with tentative views is not shrunk harder. */
const PRIOR = 0.5;
const K = 3;

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/**
 * Agreement of one thinker with your answers. Skipped questions and questions the thinker has no
 * recorded view on are left out. A stance is normalised by its strongest option, so a thinker's main
 * view counts as full agreement.
 */
export function scoreOne(p: Scorable, questions: Question[], answers: Answers): MatchResult {
  let got = 0;
  let max = 0;
  const breakdown: QuestionScore[] = [];
  for (const q of questions) {
    const a = answers[q.id];
    if (!a || a === 'skip') continue;
    const st = p.stances[q.id];
    if (!st) continue;
    const held = Object.values(st).filter((v) => v > 0);
    const top = Math.max(0, ...held);
    if (top <= 0) continue;
    // A lone tentative lean (0.5) is still the thinker's view: confidence already discounts it.
    // A real split between options stays partial: 0.5/0.5 gives 0.67 for either answer.
    const s = clamp((st[a] ?? 0) / Math.max(top, held.length > 1 ? 0.75 : 0.5));
    const w = CONFIDENCE_WEIGHT[p.confidence?.[q.id] ?? 'medium'];
    got += s * w;
    max += w;
    breakdown.push({ questionId: q.id, answer: a, score: s });
  }
  const raw = max ? got / max : 0;
  const n = breakdown.length;
  const score = (raw * n + K * PRIOR) / (n + K);
  return { id: p.id, percent: Math.round(score * 100), raw, score, shared: n, breakdown };
}

export function rankAll(list: Scorable[], questions: Question[], answers: Answers): MatchResult[] {
  return list
    .map((p) => scoreOne(p, questions, answers))
    .sort((a, b) => b.score - a.score || b.shared - a.shared);
}

/** A thinker's own answers: their strongest option on every question (skip where they have none). */
export function idealAnswers(p: Scorable, questions: Question[]): Answers {
  const out: Answers = {};
  for (const q of questions) {
    const st = p.stances[q.id];
    const best = st ? Object.entries(st).sort((a, b) => b[1] - a[1])[0] : undefined;
    out[q.id] = best && best[1] > 0 ? best[0] : 'skip';
  }
  return out;
}

/** The option(s) a thinker holds most strongly on a question. */
export function strongest(st: Stance | null | undefined) {
  if (!st) return [];
  const max = Math.max(0, ...Object.values(st));
  return max > 0 ? Object.keys(st).filter((k) => st[k] === max) : [];
}

/** Position on the compass, -1..1 per axis: the expected axis value over each answer or stance. */
function compass(questions: Question[], pick: (q: Question) => Stance | null) {
  let x = 0, xw = 0, y = 0, yw = 0;
  for (const q of questions) {
    const st = pick(q);
    if (!st) continue;
    let total = 0, ex = 0, ey = 0, hasX = false, hasY = false;
    for (const o of q.options) {
      const s = st[o.id] ?? 0;
      if (s <= 0) continue;
      total += s;
      if (o.axes?.x !== undefined) { ex += s * o.axes.x; hasX = true; }
      if (o.axes?.y !== undefined) { ey += s * o.axes.y; hasY = true; }
    }
    if (!total) continue;
    // Options without a value on an axis count as 0 there, but only if the question touches that axis.
    if (hasX || q.options.some((o) => o.axes?.x !== undefined)) { x += ex / total; xw++; }
    if (hasY || q.options.some((o) => o.axes?.y !== undefined)) { y += ey / total; yw++; }
  }
  return { x: xw ? x / xw : 0, y: yw ? y / yw : 0 };
}

export function compassFromAnswers(questions: Question[], answers: Answers) {
  return compass(questions, (q) => {
    const a = answers[q.id];
    return a && a !== 'skip' ? { [a]: 1 } : null;
  });
}

export function compassFor(p: Scorable, questions: Question[]) {
  return compass(questions, (q) => p.stances[q.id] ?? null);
}
