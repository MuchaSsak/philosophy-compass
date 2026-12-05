import type { Lang } from '../i18n';

/**
 * How the general public answers, for the few quiz questions where a robust survey (probability sample,
 * published method) asks nearly the same thing. Source table with wording, samples and archives:
 * .claude/project-info/research/2026-12-05-public-surveys.md. Questions not listed here have no such
 * survey (most of metaphysics), or only weak ones (online opt-in panels, old or small samples), which we
 * leave out on purpose.
 *
 * `groups` are exclusive answers as published, each mapped to one or more quiz options. `tag: false`
 * shows the figure but claims no majority or minority, because the mapping is loose for that group.
 * `rest` lists quiz options outside every group that the largest group still rules out (if it is above
 * 50%, those answers are necessarily a minority view).
 */
export interface PublicGroup { ids: string[]; pct: number; label: Record<Lang, string>; tag?: boolean }
export interface PublicFigure { who: Record<Lang, string>; source: string; groups: PublicGroup[]; rest?: string[] }

const PEW_GLOBAL_2024 = 'https://www.pewresearch.org/religion/2025/05/06/beliefs-about-the-afterlife/';
const PEW_RLS_2024 = 'https://www.pewresearch.org/wp-content/uploads/sites/20/2025/02/PR_2025.02.26_religious-landscape-study_topline.pdf';
const PEW_GOV_2022 = 'https://www.pewresearch.org/wp-content/uploads/sites/20/2022/06/PP_2022.06.06_views-of-government_TOPLINE.pdf';

const GLOBAL = { en: 'of adults in 35 countries (median; Pew 2024)', pl: 'dorosłych w 35 krajach (mediana; Pew 2024)' };
const US_RLS = { en: 'of US adults (Pew 2023-24)', pl: 'dorosłych w USA (Pew 2023-24)' };

/** Shown under the figures on the results page. */
export const PUBLIC_SOURCES: { label: Record<Lang, string>; url: string }[] = [
  { label: { en: 'Pew 2025, 36-country spirituality report', pl: 'Pew 2025, raport o duchowości w 36 krajach' }, url: 'https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_report.pdf' },
  { label: { en: 'Pew Religious Landscape Study 2023-24', pl: 'Pew Religious Landscape Study 2023-24' }, url: PEW_RLS_2024 },
  { label: { en: 'Pew 2022, views of government', pl: 'Pew 2022, opinie o rządzie' }, url: PEW_GOV_2022 },
];

export const publicSurveys: Record<string, PublicFigure> = {
  // Pew Spring 2024 Global Attitudes, Q27 "Do you believe in God, or not?" (35 countries; Poland 83).
  god: {
    who: GLOBAL, source: 'https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_report.pdf',
    groups: [{ ids: ['theism', 'distant', 'nature'], pct: 83, label: { en: 'believe in God', pl: 'wierzy w Boga' } }],
    rest: ['atheism', 'agnostic'],
  },
  // Same survey, Q28: definitely or probably life after death (median 64; Poland 64).
  afterlife: {
    who: GLOBAL, source: PEW_GLOBAL_2024,
    groups: [{ ids: ['soul', 'rebirth', 'merge'], pct: 64, label: { en: 'believe there is (definitely or probably) life after death', pl: 'wierzy, że (na pewno lub raczej) istnieje życie po śmierci' } }],
    rest: ['nothing', 'unknown'],
  },
  // Pew Religious Landscape Study 2023-24 (n = 36,908), SOUL. "Yes" also covers views that are not
  // dualism (hylomorphism, idealism), so the other options get no tag.
  consciousness: {
    who: US_RLS, source: PEW_RLS_2024,
    groups: [
      { ids: ['soul'], pct: 86, label: { en: 'believe people have a soul or spirit besides the body', pl: 'wierzy, że człowiek ma duszę lub ducha oprócz ciała' } },
      { ids: ['brain'], pct: 12, label: { en: 'do not believe people have a soul or spirit besides the body', pl: 'nie wierzy, że człowiek ma duszę lub ducha oprócz ciała' } },
    ],
  },
  // Same study, QB2d: absolute standards 44 / depends on the situation 55. "Depends on the situation"
  // cannot be split into our three non-realist answers, so it carries no tag.
  'moral-facts': {
    who: US_RLS, source: PEW_RLS_2024,
    groups: [
      { ids: ['objective'], pct: 44, label: { en: 'say there are clear and absolute standards of right and wrong', pl: 'uważa, że istnieją jasne i absolutne normy dobra i zła' } },
      { ids: ['culture', 'feelings', 'invented'], pct: 55, tag: false, label: { en: 'say right and wrong often depends on the situation', pl: 'uważa, że to, co dobre, a co złe, często zależy od sytuacji' } },
    ],
  },
  // Pew ATP 2022, GOVPROTCT (n = 2,524 for this item).
  liberty: {
    who: { en: 'of US adults (Pew 2022)', pl: 'dorosłych w USA (Pew 2022)' }, source: PEW_GOV_2022,
    groups: [
      { ids: ['never'], pct: 39, label: { en: "say it is not the government's job to protect people from themselves", pl: 'uważa, że chronienie ludzi przed nimi samymi nie jest zadaniem państwa' } },
      { ids: ['sometimes', 'virtue'], pct: 59, label: { en: 'say laws to protect people from themselves are sometimes necessary', pl: 'uważa, że prawa chroniące ludzi przed nimi samymi bywają potrzebne' } },
    ],
  },
};
