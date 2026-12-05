import type { Lang } from '../i18n';

/** The nine branches ("series"): each owns a bookcloth colour that carries white text (WCAG AA). */
export interface Branch {
  id: string;
  color: string;
  name: Record<Lang, string>;
  /** Academic name, shown after the plain one. */
  field: Record<Lang, string>;
}

export const branches: Branch[] = [
  { id: 'reality', color: '#4b6275', name: { en: 'Reality', pl: 'Rzeczywistość' }, field: { en: 'metaphysics', pl: 'metafizyka, ontologia' } },
  { id: 'knowledge', color: '#376f6a', name: { en: 'Knowledge', pl: 'Poznanie' }, field: { en: 'epistemology', pl: 'epistemologia, teoria poznania' } },
  { id: 'mind', color: '#5d5a8a', name: { en: 'Mind and self', pl: 'Umysł i ja' }, field: { en: 'philosophy of mind', pl: 'filozofia umysłu' } },
  { id: 'freedom', color: '#3f6d9a', name: { en: 'Freedom', pl: 'Wolność' }, field: { en: 'free will', pl: 'wolna wola' } },
  { id: 'ethics', color: '#8a4a3c', name: { en: 'Right and wrong', pl: 'Dobro i zło' }, field: { en: 'ethics', pl: 'etyka' } },
  { id: 'god', color: '#7a6040', name: { en: 'God and religion', pl: 'Bóg i religia' }, field: { en: 'philosophy of religion', pl: 'filozofia religii' } },
  { id: 'society', color: '#3e5e44', name: { en: 'Society', pl: 'Społeczeństwo' }, field: { en: 'political philosophy', pl: 'filozofia polityczna' } },
  { id: 'meaning', color: '#6f6a45', name: { en: 'Meaning', pl: 'Sens życia' }, field: { en: 'the good life', pl: 'dobre życie' } },
  { id: 'beauty', color: '#8a5a6c', name: { en: 'Beauty', pl: 'Piękno' }, field: { en: 'aesthetics', pl: 'estetyka' } },
];

/** Questions per branch, in quiz order (32 in all). */
export const BRANCH_SIZES: Record<string, number> = { reality: 4, knowledge: 4, mind: 4, freedom: 2, ethics: 5, god: 3, society: 5, meaning: 4, beauty: 1 };
