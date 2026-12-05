import type { Answers } from './scoring';

const KEY_PROGRESS = 'pc:progress:v1';
const KEY_HISTORY = 'pc:history:v1';

export interface Progress { answers: Answers; index: number; updatedAt: number }
/** A finished quiz, stored as its share code (see encodeAnswers): small, and the top match is recomputed on display. */
export interface HistoryEntry { code: string; finishedAt: number }

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode, quota): the app still works for this visit */
  }
}

function remove(key: string) {
  try { localStorage.removeItem(key); } catch { /* noop */ }
}

export const loadProgress = () => read<Progress>(KEY_PROGRESS);
export const saveProgress = (p: Progress) => write(KEY_PROGRESS, p);
export const clearProgress = () => remove(KEY_PROGRESS);

export const loadHistory = () => (read<HistoryEntry[]>(KEY_HISTORY) ?? []).filter((h) => typeof h?.code === 'string');
export function pushHistory(entry: HistoryEntry) {
  write(KEY_HISTORY, [entry, ...loadHistory().filter((h) => h.code !== entry.code)].slice(0, 10));
}
export const latestResult = () => loadHistory()[0] ?? null;
export const clearHistory = () => remove(KEY_HISTORY);

type Order = { id: string; options: { id: string }[] }[];

/** Answers as a short share code: one character per question (option index, "_" for skipped). */
export function encodeAnswers(answers: Answers, order: Order) {
  return order
    .map((q) => {
      const a = answers[q.id];
      if (!a || a === 'skip') return '_';
      const i = q.options.findIndex((o) => o.id === a);
      return i < 0 ? '_' : i.toString(36);
    })
    .join('');
}

export function decodeAnswers(code: string, order: Order): Answers | null {
  // Questions are only ever appended, so older (shorter) codes still decode; missing answers are skipped.
  if (!code || code.length > order.length || !/^[0-9a-z_]+$/.test(code)) return null;
  code = code.padEnd(order.length, '_');
  const out: Answers = {};
  order.forEach((q, i) => {
    const c = code[i];
    const opt = c === '_' ? undefined : q.options[parseInt(c, 36)];
    out[q.id] = opt ? opt.id : 'skip';
  });
  return out;
}
