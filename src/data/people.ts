import type { Lang } from '../i18n';

/**
 * Display data per philosopher that the research files do not settle: the short name used on spines,
 * Polish exonyms and URL slugs (SEO research: Polish searchers use Platon, Kartezjusz, Tomasz z Akwinu…),
 * compact dates, and reference links. Order = the order on the philosophers page (chronological).
 */
export interface Person {
  id: string;
  name: Record<Lang, string>;
  /** On spines, chips and in sentences ("Hume", "Tomasz z Akwinu"). */
  short: Record<Lang, string>;
  slug: Record<Lang, string>;
  dates: Record<Lang, string>;
  /** Birth and death years for structured data (negative = BCE); null when unknown or living. */
  born: number | null;
  died: number | null;
  /** Wikipedia article titles (EN, PL). */
  wiki: Record<Lang, string>;
  /** Stanford Encyclopedia of Philosophy entry slug, when there is one. */
  sep?: string;
}

const P = (
  id: string, en: string, pl: string, shortEn: string, shortPl: string, slugPl: string,
  datesEn: string, datesPl: string, born: number | null, died: number | null,
  wikiEn: string, wikiPl: string, sep?: string,
): Person => ({ id, name: { en, pl }, short: { en: shortEn, pl: shortPl }, slug: { en: id, pl: slugPl }, dates: { en: datesEn, pl: datesPl }, born, died, wiki: { en: wikiEn, pl: wikiPl }, sep });

export const people: Person[] = [
  P('buddha', 'The Buddha (Siddhartha Gautama)', 'Budda (Siddhartha Gautama)', 'The Buddha', 'Budda', 'budda', 'c. 5th century BCE', 'ok. V w. p.n.e.', null, null, 'The_Buddha', 'Budda', 'buddha'),
  P('confucius', 'Confucius', 'Konfucjusz', 'Confucius', 'Konfucjusz', 'konfucjusz', '551-479 BCE', '551-479 p.n.e.', -551, -479, 'Confucius', 'Konfucjusz', 'confucius'),
  P('laozi', 'Laozi', 'Laozi (Lao Tsy)', 'Laozi', 'Laozi', 'laozi', 'traditionally 6th century BCE', 'tradycyjnie VI w. p.n.e.', null, null, 'Laozi', 'Laozi', 'laozi'),
  P('socrates', 'Socrates', 'Sokrates', 'Socrates', 'Sokrates', 'sokrates', 'c. 470-399 BCE', 'ok. 470-399 p.n.e.', -470, -399, 'Socrates', 'Sokrates', 'socrates'),
  P('mozi', 'Mozi', 'Mozi (Mo Di)', 'Mozi', 'Mozi', 'mozi', 'c. 470-391 BCE', 'ok. 470-391 p.n.e.', -470, -391, 'Mozi', 'Mozi', 'mohism'),
  P('plato', 'Plato', 'Platon', 'Plato', 'Platon', 'platon', 'c. 428-348 BCE', 'ok. 428-348 p.n.e.', -428, -348, 'Plato', 'Platon', 'plato'),
  P('diogenes', 'Diogenes the Cynic', 'Diogenes z Synopy', 'Diogenes', 'Diogenes', 'diogenes', 'c. 412-323 BCE', 'ok. 412-323 p.n.e.', -412, -323, 'Diogenes', 'Diogenes_z_Synopy'),
  P('aristotle', 'Aristotle', 'Arystoteles', 'Aristotle', 'Arystoteles', 'arystoteles', '384-322 BCE', '384-322 p.n.e.', -384, -322, 'Aristotle', 'Arystoteles', 'aristotle'),
  P('pyrrho', 'Pyrrho', 'Pirron z Elidy', 'Pyrrho', 'Pirron', 'pirron', 'c. 365-275 BCE', 'ok. 365-275 p.n.e.', -365, -275, 'Pyrrho', 'Pirron_z_Elidy', 'pyrrho'),
  P('zhuangzi', 'Zhuangzi', 'Zhuangzi (Czuang-tsy)', 'Zhuangzi', 'Zhuangzi', 'zhuangzi', 'c. 369-286 BCE', 'ok. 369-286 p.n.e.', -369, -286, 'Zhuang_Zhou', 'Zhuangzi', 'zhuangzi'),
  P('epicurus', 'Epicurus', 'Epikur', 'Epicurus', 'Epikur', 'epikur', '341-270 BCE', '341-270 p.n.e.', -341, -270, 'Epicurus', 'Epikur', 'epicurus'),
  P('marcus-aurelius', 'Marcus Aurelius', 'Marek Aureliusz', 'Marcus Aurelius', 'Marek Aureliusz', 'marek-aureliusz', '121-180', '121-180', 121, 180, 'Marcus_Aurelius', 'Marek_Aureliusz', 'marcus-aurelius'),
  P('augustine', 'Augustine of Hippo', 'Święty Augustyn', 'Augustine', 'Augustyn', 'augustyn', '354-430', '354-430', 354, 430, 'Augustine_of_Hippo', 'Augustyn_z_Hippony', 'augustine'),
  P('shankara', 'Adi Shankara', 'Adi Śankara', 'Shankara', 'Śankara', 'sankara', '8th century', 'VIII w.', null, null, 'Adi_Shankara', 'Śankara'),
  P('avicenna', 'Avicenna (Ibn Sina)', 'Awicenna (Ibn Sina)', 'Avicenna', 'Awicenna', 'awicenna', 'c. 970-1037', 'ok. 970-1037', 970, 1037, 'Avicenna', 'Awicenna', 'ibn-sina'),
  P('al-ghazali', 'al-Ghazali', 'al-Ghazali', 'al-Ghazali', 'al-Ghazali', 'al-ghazali', '1058-1111', '1058-1111', 1058, 1111, 'Al-Ghazali', 'Al-Ghazali', 'al-ghazali'),
  P('aquinas', 'Thomas Aquinas', 'Święty Tomasz z Akwinu', 'Aquinas', 'Tomasz z Akwinu', 'tomasz-z-akwinu', 'c. 1225-1274', 'ok. 1225-1274', 1225, 1274, 'Thomas_Aquinas', 'Tomasz_z_Akwinu', 'aquinas'),
  P('machiavelli', 'Niccolò Machiavelli', 'Niccolò Machiavelli', 'Machiavelli', 'Machiavelli', 'machiavelli', '1469-1527', '1469-1527', 1469, 1527, 'Niccolò_Machiavelli', 'Niccolò_Machiavelli', 'machiavelli'),
  P('hobbes', 'Thomas Hobbes', 'Thomas Hobbes', 'Hobbes', 'Hobbes', 'hobbes', '1588-1679', '1588-1679', 1588, 1679, 'Thomas_Hobbes', 'Thomas_Hobbes', 'hobbes'),
  P('descartes', 'René Descartes', 'Kartezjusz (René Descartes)', 'Descartes', 'Kartezjusz', 'kartezjusz', '1596-1650', '1596-1650', 1596, 1650, 'René_Descartes', 'Kartezjusz', 'descartes'),
  P('pascal', 'Blaise Pascal', 'Blaise Pascal', 'Pascal', 'Pascal', 'pascal', '1623-1662', '1623-1662', 1623, 1662, 'Blaise_Pascal', 'Blaise_Pascal', 'pascal'),
  P('spinoza', 'Baruch Spinoza', 'Baruch Spinoza', 'Spinoza', 'Spinoza', 'spinoza', '1632-1677', '1632-1677', 1632, 1677, 'Baruch_Spinoza', 'Baruch_Spinoza', 'spinoza'),
  P('locke', 'John Locke', 'John Locke', 'Locke', 'Locke', 'locke', '1632-1704', '1632-1704', 1632, 1704, 'John_Locke', 'John_Locke', 'locke'),
  P('leibniz', 'Gottfried Wilhelm Leibniz', 'Gottfried Wilhelm Leibniz', 'Leibniz', 'Leibniz', 'leibniz', '1646-1716', '1646-1716', 1646, 1716, 'Gottfried_Wilhelm_Leibniz', 'Gottfried_Wilhelm_Leibniz', 'leibniz'),
  P('berkeley', 'George Berkeley', 'George Berkeley', 'Berkeley', 'Berkeley', 'berkeley', '1685-1753', '1685-1753', 1685, 1753, 'George_Berkeley', 'George_Berkeley', 'berkeley'),
  P('hume', 'David Hume', 'David Hume', 'Hume', 'Hume', 'hume', '1711-1776', '1711-1776', 1711, 1776, 'David_Hume', 'David_Hume', 'hume'),
  P('rousseau', 'Jean-Jacques Rousseau', 'Jean-Jacques Rousseau', 'Rousseau', 'Rousseau', 'rousseau', '1712-1778', '1712-1778', 1712, 1778, 'Jean-Jacques_Rousseau', 'Jean-Jacques_Rousseau', 'rousseau'),
  P('kant', 'Immanuel Kant', 'Immanuel Kant', 'Kant', 'Kant', 'kant', '1724-1804', '1724-1804', 1724, 1804, 'Immanuel_Kant', 'Immanuel_Kant', 'kant'),
  P('wollstonecraft', 'Mary Wollstonecraft', 'Mary Wollstonecraft', 'Wollstonecraft', 'Wollstonecraft', 'wollstonecraft', '1759-1797', '1759-1797', 1759, 1797, 'Mary_Wollstonecraft', 'Mary_Wollstonecraft', 'wollstonecraft'),
  P('hegel', 'G. W. F. Hegel', 'Georg Wilhelm Friedrich Hegel', 'Hegel', 'Hegel', 'hegel', '1770-1831', '1770-1831', 1770, 1831, 'Georg_Wilhelm_Friedrich_Hegel', 'Georg_Wilhelm_Friedrich_Hegel', 'hegel'),
  P('schopenhauer', 'Arthur Schopenhauer', 'Arthur Schopenhauer', 'Schopenhauer', 'Schopenhauer', 'schopenhauer', '1788-1860', '1788-1860', 1788, 1860, 'Arthur_Schopenhauer', 'Arthur_Schopenhauer', 'schopenhauer'),
  P('mill', 'John Stuart Mill', 'John Stuart Mill', 'Mill', 'Mill', 'mill', '1806-1873', '1806-1873', 1806, 1873, 'John_Stuart_Mill', 'John_Stuart_Mill', 'mill'),
  P('kierkegaard', 'Søren Kierkegaard', 'Søren Kierkegaard', 'Kierkegaard', 'Kierkegaard', 'kierkegaard', '1813-1855', '1813-1855', 1813, 1855, 'Søren_Kierkegaard', 'Søren_Kierkegaard', 'kierkegaard'),
  P('marx', 'Karl Marx', 'Karol Marks', 'Marx', 'Marks', 'marks', '1818-1883', '1818-1883', 1818, 1883, 'Karl_Marx', 'Karol_Marks', 'marx'),
  P('james', 'William James', 'William James', 'James', 'James', 'james', '1842-1910', '1842-1910', 1842, 1910, 'William_James', 'William_James', 'james'),
  P('nietzsche', 'Friedrich Nietzsche', 'Fryderyk Nietzsche', 'Nietzsche', 'Nietzsche', 'nietzsche', '1844-1900', '1844-1900', 1844, 1900, 'Friedrich_Nietzsche', 'Friedrich_Nietzsche', 'nietzsche'),
  P('russell', 'Bertrand Russell', 'Bertrand Russell', 'Russell', 'Russell', 'russell', '1872-1970', '1872-1970', 1872, 1970, 'Bertrand_Russell', 'Bertrand_Russell', 'russell'),
  P('rand', 'Ayn Rand', 'Ayn Rand', 'Rand', 'Rand', 'rand', '1905-1982', '1905-1982', 1905, 1982, 'Ayn_Rand', 'Ayn_Rand'),
  P('sartre', 'Jean-Paul Sartre', 'Jean-Paul Sartre', 'Sartre', 'Sartre', 'sartre', '1905-1980', '1905-1980', 1905, 1980, 'Jean-Paul_Sartre', 'Jean-Paul_Sartre', 'sartre'),
  P('beauvoir', 'Simone de Beauvoir', 'Simone de Beauvoir', 'Beauvoir', 'Beauvoir', 'beauvoir', '1908-1986', '1908-1986', 1908, 1986, 'Simone_de_Beauvoir', 'Simone_de_Beauvoir', 'beauvoir'),
  P('camus', 'Albert Camus', 'Albert Camus', 'Camus', 'Camus', 'camus', '1913-1960', '1913-1960', 1913, 1960, 'Albert_Camus', 'Albert_Camus'),
  P('rawls', 'John Rawls', 'John Rawls', 'Rawls', 'Rawls', 'rawls', '1921-2002', '1921-2002', 1921, 2002, 'John_Rawls', 'John_Rawls', 'rawls'),
  P('nozick', 'Robert Nozick', 'Robert Nozick', 'Nozick', 'Nozick', 'nozick', '1938-2002', '1938-2002', 1938, 2002, 'Robert_Nozick', 'Robert_Nozick'),
  P('parfit', 'Derek Parfit', 'Derek Parfit', 'Parfit', 'Parfit', 'parfit', '1942-2017', '1942-2017', 1942, 2017, 'Derek_Parfit', 'Derek_Parfit'),
  P('dennett', 'Daniel Dennett', 'Daniel Dennett', 'Dennett', 'Dennett', 'dennett', '1942-2024', '1942-2024', 1942, 2024, 'Daniel_Dennett', 'Daniel_Dennett'),
  P('singer', 'Peter Singer', 'Peter Singer', 'Singer', 'Singer', 'singer', 'born 1946', 'ur. 1946', 1946, null, 'Peter_Singer', 'Peter_Singer'),
  P('chalmers', 'David Chalmers', 'David Chalmers', 'Chalmers', 'Chalmers', 'chalmers', 'born 1966', 'ur. 1966', 1966, null, 'David_Chalmers', 'David_Chalmers'),
];

export const personById: Record<string, Person> = Object.fromEntries(people.map((p) => [p.id, p]));
