import type { Lang } from '../i18n';

/** URL slug per question page (English mostly the id; Polish in Polish words, ASCII). */
const PL: Record<string, string> = {
  external: 'swiat-zewnetrzny', something: 'dlaczego-istnieje-cos-a-nie-nic', purpose: 'cele-w-przyrodzie',
  numbers: 'czy-liczby-istnieja', source: 'zrodlo-wiedzy', certainty: 'pewnosc', truth: 'prawda',
  science: 'nauka-i-rzeczywistosc', consciousness: 'umysl', machines: 'czy-maszyny-moga-myslec',
  self: 'tozsamosc-osobowa', teleporter: 'teleporter', determinism: 'determinizm', freewill: 'wolna-wola',
  'moral-facts': 'fakty-moralne', 'right-action': 'sluszne-dzialanie', trolley: 'dylemat-wagonika',
  circle: 'bliscy-i-obcy', animals: 'jedzenie-zwierzat', god: 'czy-bog-istnieje', faith: 'wiara-i-rozum',
  afterlife: 'zycie-po-smierci', 'human-nature': 'natura-ludzka', justice: 'sprawiedliwy-podzial',
  liberty: 'wolnosc-osobista', authority: 'wladza-panstwa', punishment: 'kara', meaning: 'sens-zycia',
  wellbeing: 'dobre-zycie', 'experience-machine': 'maszyna-doswiadczen', existence: 'czy-istnienie-jest-dobre',
  beauty: 'piekno',
};
const EN: Record<string, string> = {
  external: 'external-world', something: 'why-is-there-something', purpose: 'purpose-in-nature',
  numbers: 'do-numbers-exist', source: 'source-of-knowledge', science: 'science-and-reality', consciousness: 'mind',
  machines: 'can-machines-think', self: 'personal-identity', freewill: 'free-will', circle: 'strangers-and-family',
  animals: 'eating-animals', god: 'does-god-exist', faith: 'faith-and-reason', 'human-nature': 'human-nature',
  justice: 'fair-distribution', liberty: 'personal-liberty', authority: 'political-authority',
  meaning: 'meaning-of-life', wellbeing: 'well-being', existence: 'is-existence-good',
};

export const questionSlug = (qid: string): Record<Lang, string> => ({ en: EN[qid] ?? qid, pl: PL[qid] ?? qid });

/** ASCII URL slug from a title ("Statek Tezeusza" → "statek-tezeusza"). */
export function slugify(s: string) {
  return s
    .replace(/[łŁ]/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
