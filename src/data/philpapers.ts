import type { Lang } from '../i18n';

/**
 * PhilPapers Survey 2020 (Bourget & Chalmers, Philosophers' Imprint 2023), target group of 1,785
 * philosophers at leading departments. Figures are "accept or lean towards" shares (respondents could
 * pick more than one answer). Each quiz option maps to the closest survey answer; the label says exactly
 * what the figure counts, because the match is never exact. Source table:
 * .claude/project-info/research/2026-12-05-questions-explained.md, part A.
 */
export const PHILPAPERS = {
  year: 2020,
  respondents: 1785,
  url: 'https://survey2020.philpeople.org/survey/results/all',
  archive: 'https://web.archive.org/web/20231219132535/https://survey2020.philpeople.org/survey/results/all',
  paper: 'https://doi.org/10.3998/phimp.2109',
};

export interface PPFigure { pct: number; label: Record<Lang, string> }

const f = (pct: number, en: string, pl: string): PPFigure => ({ pct, label: { en, pl } });

/** Survey question (as asked) and figures per quiz option. Questions with no survey twin are absent. */
export const philpapers: Record<string, { survey: Record<Lang, string>; n: number; options: Record<string, PPFigure> }> = {
  external: {
    survey: { en: 'External world', pl: 'Świat zewnętrzny' }, n: 1764,
    options: {
      realism: f(79.5, 'non-skeptical realism', 'realizm niesceptyczny'),
      mind: f(6.6, 'idealism', 'idealizm'),
      doubt: f(5.4, 'skepticism', 'sceptycyzm'),
    },
  },
  numbers: {
    survey: { en: 'Abstract objects', pl: 'Obiekty abstrakcyjne' }, n: 1639,
    options: {
      platonism: f(38.4, 'Platonism', 'platonizm'),
      fiction: f(41.9, 'nominalism', 'nominalizm'),
    },
  },
  source: {
    survey: { en: 'Knowledge: empiricism or rationalism', pl: 'Wiedza: empiryzm czy racjonalizm' }, n: 1722,
    options: {
      experience: f(43.9, 'empiricism', 'empiryzm'),
      reason: f(33.5, 'rationalism', 'racjonalizm'),
    },
  },
  truth: {
    survey: { en: 'Truth', pl: 'Prawda' }, n: 1643,
    options: {
      objective: f(51.4, 'correspondence theory', 'klasyczna (korespondencyjna) teoria prawdy'),
      works: f(10.2, 'epistemic theory', 'epistemiczna teoria prawdy'),
    },
  },
  science: {
    survey: { en: 'Science', pl: 'Nauka' }, n: 1689,
    options: {
      real: f(72.4, 'scientific realism', 'realizm naukowy'),
      models: f(15.0, 'scientific anti-realism', 'antyrealizm naukowy'),
    },
  },
  consciousness: {
    survey: { en: 'Mind; Consciousness', pl: 'Umysł; Świadomość' }, n: 1733,
    options: {
      brain: f(51.9, 'physicalism', 'fizykalizm'),
      soul: f(22.0, 'dualism', 'dualizm psychofizyczny'),
      everywhere: f(7.6, 'panpsychism', 'panpsychizm'),
    },
  },
  machines: {
    survey: { en: 'Other minds: future AI systems', pl: 'Inne umysły: przyszłe systemy AI' }, n: 1092,
    options: {
      yes: f(39.2, 'conscious future AI', 'świadomość przyszłych systemów AI'),
      think: f(26.8, 'no conscious future AI', 'brak świadomości przyszłych systemów AI'),
      no: f(26.8, 'no conscious future AI', 'brak świadomości przyszłych systemów AI'),
    },
  },
  self: {
    survey: { en: 'Personal identity', pl: 'Tożsamość osobowa' }, n: 1615,
    options: {
      psychology: f(43.7, 'the psychological view', 'pogląd psychologiczny'),
      body: f(19.1, 'the biological view', 'pogląd biologiczny'),
      soul: f(14.9, 'the further-fact view', 'pogląd o dodatkowym fakcie'),
    },
  },
  teleporter: {
    survey: { en: 'Teletransporter', pl: 'Teleporter' }, n: 1575,
    options: {
      survive: f(35.2, 'survival', 'przeżycie'),
      die: f(40.1, 'death', 'śmierć'),
      'no-matter': f(7.5, 'no fact of the matter', 'brak faktu do rozstrzygnięcia'),
    },
  },
  freewill: {
    survey: { en: 'Free will', pl: 'Wolna wola' }, n: 1758,
    options: {
      compatible: f(59.2, 'compatibilism', 'kompatybilizm'),
      libertarian: f(18.8, 'libertarian free will', 'libertarianizm (w sporze o wolną wolę)'),
      no: f(11.2, 'no free will', 'brak wolnej woli'),
    },
  },
  'moral-facts': {
    survey: { en: 'Meta-ethics; Morality', pl: 'Metaetyka; Moralność' }, n: 1719,
    options: {
      objective: f(62.1, 'moral realism', 'realizm moralny'),
      culture: f(26.1, 'moral anti-realism (any form)', 'antyrealizm moralny (dowolna forma)'),
      feelings: f(10.6, 'expressivism', 'ekspresywizm'),
      invented: f(5.3, 'error theory', 'teoria błędu'),
    },
  },
  'right-action': {
    survey: { en: 'Normative ethics', pl: 'Etyka normatywna' }, n: 1741,
    options: {
      outcomes: f(30.6, 'consequentialism', 'konsekwencjalizm'),
      duty: f(32.1, 'deontology', 'deontologia'),
      character: f(37.0, 'virtue ethics', 'etyka cnót'),
    },
  },
  trolley: {
    survey: { en: 'Trolley problem; Footbridge', pl: 'Dylemat wagonika; Kładka' }, n: 1736,
    options: {
      both: f(22.0, 'pushing the man', 'zepchnięcie człowieka'),
      lever: f(63.4, 'pulling the lever', 'przestawienie zwrotnicy'),
      neither: f(13.3, 'not pulling the lever', 'nieprzestawianie zwrotnicy'),
    },
  },
  animals: {
    survey: { en: 'Eating animals and animal products', pl: 'Jedzenie zwierząt i produktów odzwierzęcych' }, n: 1764,
    options: {
      fine: f(48.0, 'omnivorism (eating animals is fine)', 'wszystkożerność (jedzenie zwierząt jest w porządku)'),
      wrong: f(44.8, 'vegetarianism or veganism', 'wegetarianizm lub weganizm'),
    },
  },
  god: {
    survey: { en: 'God', pl: 'Bóg' }, n: 1770,
    options: {
      theism: f(18.9, 'theism', 'teizm'),
      agnostic: f(7.2, 'agnosticism', 'agnostycyzm'),
      atheism: f(67.0, 'atheism', 'ateizm'),
    },
  },
  justice: {
    survey: { en: 'Political philosophy; Politics', pl: 'Filozofia polityczna; Polityka' }, n: 1537,
    options: {
      market: f(13.4, 'libertarianism', 'libertarianizm'),
      fairness: f(44.1, 'egalitarianism', 'egalitaryzm'),
      need: f(53.0, 'socialism (over capitalism)', 'socjalizm (zamiast kapitalizmu)'),
    },
  },
  meaning: {
    survey: { en: 'Meaning of life', pl: 'Sens życia' }, n: 1725,
    options: {
      given: f(32.1, 'objective meaning', 'obiektywny sens'),
      made: f(33.0, 'subjective meaning', 'subiektywny sens'),
      living: f(32.1, 'objective meaning', 'obiektywny sens'),
      absurd: f(16.1, 'no meaning', 'brak sensu'),
      none: f(16.1, 'no meaning', 'brak sensu'),
    },
  },
  wellbeing: {
    survey: { en: 'Well-being', pl: 'Dobrostan' }, n: 967,
    options: {
      pleasure: f(12.7, 'hedonism', 'hedonizm'),
      desire: f(18.6, 'desire satisfaction', 'zaspokojenie pragnień'),
      flourishing: f(53.2, 'objective list theory', 'teoria listy obiektywnej'),
    },
  },
  'experience-machine': {
    survey: { en: 'Experience machine', pl: 'Maszyna doświadczeń' }, n: 1642,
    options: {
      yes: f(13.3, 'plugging in', 'podłączenie się'),
      no: f(76.9, 'staying out', 'niepodłączanie się'),
    },
  },
  beauty: {
    survey: { en: 'Aesthetic value', pl: 'Wartość estetyczna' }, n: 1700,
    options: {
      objective: f(43.5, 'objective aesthetic value', 'obiektywna wartość estetyczna'),
      subjective: f(40.6, 'subjective aesthetic value', 'subiektywna wartość estetyczna'),
    },
  },
};
