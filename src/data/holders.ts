/**
 * Names only: people known for each quiz answer, who founded, popularised or openly held it. Shown in
 * the quiz's answer info panel. Curated by hand from the `who` lines of the explainers
 * (src/data/explainers.ts, research/2026-12-05-questions-explained.md), keeping individual people and
 * dropping groups, survey figures and names the research gives only with a qualifier ("in some
 * readings", "as an ancestor"). A name sits under one answer per question; one of our 47 whose
 * views split goes under their strongest recorded stance (Russell, tied, under the agnosticism he
 * claimed in "Am I an Atheist or an Agnostic?", 1947).
 * `npm run validate` checks every key against the questions.
 */
import type { Lang } from '../i18n';

export const HOLDERS: Record<string, string[]> = {
  // Reality
  'external.realism': ['Aristotle', 'Thomas Reid', 'G. E. Moore'],
  'external.appearance': ['Kant', 'Schopenhauer'],
  'external.mind': ['Vasubandhu', 'Berkeley', 'Hegel'],
  'external.doubt': ['Sextus Empiricus', 'Hume', 'Barry Stroud'],
  'something.god': ['Avicenna', 'Aquinas', 'Leibniz', 'Samuel Clarke', 'Richard Swinburne'],
  'something.necessary': ['Parmenides', 'Spinoza'],
  'something.brute': ['Bertrand Russell'],
  'something.unanswerable': ['The Buddha', 'Kant', 'Wittgenstein'],
  'purpose.natural': ['Aristotle', 'Aquinas', 'Philippa Foot', 'Thomas Nagel'],
  'purpose.designed': ['Plato', 'Isaac Newton', 'William Paley'],
  'purpose.none': ['Democritus', 'Epicurus', 'Lucretius', 'Descartes', 'Hobbes', 'Spinoza'],
  'purpose.evolved': ['Larry Wright', 'Ruth Millikan', 'Daniel Dennett'],
  'numbers.platonism': ['Plato', 'Gottlob Frege', 'Kurt Gödel', 'W. V. Quine', 'Hilary Putnam'],
  'numbers.in-things': ['Aristotle', 'Aquinas', 'James Franklin'],
  'numbers.concepts': ['William of Ockham', 'L. E. J. Brouwer'],
  'numbers.fiction': ['Nelson Goodman', 'Hartry Field', 'Mary Leng'],
  // Knowledge
  'source.experience': ['Aristotle', 'Locke', 'Berkeley', 'Hume', 'Mill', 'W. V. Quine'],
  'source.reason': ['Plato', 'Descartes', 'Spinoza', 'Leibniz'],
  'source.both': ['Kant'],
  'source.practice': ['C. S. Peirce', 'William James', 'John Dewey', 'Richard Rorty'],
  'source.insight': ['The Buddha', 'Zhuangzi', 'Augustine', 'Shankara', 'al-Ghazali', 'Aquinas', 'Kierkegaard'],
  'certainty.certain': ['Aristotle', 'al-Ghazali', 'Descartes', 'Locke'],
  'certainty.fallible': ['C. S. Peirce', 'Karl Popper', 'W. V. Quine'],
  'certainty.suspend': ['Pyrrho', 'Sextus Empiricus', 'Montaigne'],
  'truth.objective': ['Aristotle', 'Aquinas', 'Bertrand Russell', 'early Wittgenstein'],
  'truth.works': ['C. S. Peirce', 'William James', 'John Dewey'],
  'truth.relative': ['Protagoras', 'Nietzsche'],
  'science.real': ['Hilary Putnam', 'Richard Boyd', 'Stathis Psillos'],
  'science.models': ['Andreas Osiander', 'Ernst Mach', 'Pierre Duhem', 'Bas van Fraassen'],
  'science.partial': ['Kant', 'Henri Poincaré', 'Bertrand Russell', 'John Worrall'],
  // Mind and self
  'consciousness.brain': ['Democritus', 'Hobbes', 'La Mettrie', 'J. J. C. Smart', 'David Lewis', 'Daniel Dennett', 'Patricia Churchland', 'Paul Churchland'],
  'consciousness.soul': ['Plato', 'Avicenna', 'Descartes', 'Karl Popper', 'John Eccles', 'Richard Swinburne', 'David Chalmers'],
  'consciousness.everywhere': ['Spinoza', 'William James', 'Bertrand Russell', 'Alfred North Whitehead', 'Galen Strawson', 'Philip Goff'],
  'consciousness.all': ['Shankara', 'Leibniz', 'Berkeley', 'Hegel', 'Bernardo Kastrup'],
  'consciousness.form': ['Aristotle', 'Aquinas'],
  'machines.yes': ['Alan Turing', 'Hilary Putnam', 'Daniel Dennett', 'David Chalmers'],
  'machines.think': ['Giulio Tononi', 'Christof Koch', 'Anil Seth'],
  'machines.no': ['Descartes', 'Hubert Dreyfus', 'John Searle', 'Roger Penrose'],
  'self.psychology': ['Locke', 'Sydney Shoemaker', 'Derek Parfit', 'David Lewis'],
  'self.body': ['Bernard Williams', 'Peter van Inwagen', 'Paul Snowdon', 'Eric Olson'],
  'self.soul': ['Plato', 'Descartes', 'Joseph Butler', 'Thomas Reid', 'Roderick Chisholm', 'Richard Swinburne'],
  'self.none': ['The Buddha', 'Nāgasena', 'Hume', 'Thomas Metzinger'],
  'teleporter.survive': ['Sydney Shoemaker'],
  'teleporter.die': ['Richard Swinburne', 'Eric Olson'],
  'teleporter.no-matter': ['Derek Parfit'],
  // Freedom
  'determinism.yes': ['Democritus', 'Hobbes', 'Spinoza', 'Pierre-Simon Laplace', 'Albert Einstein'],
  'determinism.no': ['Aristotle', 'Epicurus', 'Lucretius', 'C. S. Peirce', 'William James', 'Karl Popper'],
  'determinism.god': ['al-Ghazali', 'John Calvin', 'Nicolas Malebranche', 'Jonathan Edwards'],
  'freewill.compatible': ['Chrysippus', 'Hobbes', 'Hume', 'Mill', 'Harry Frankfurt', 'Daniel Dennett'],
  'freewill.libertarian': ['Epicurus', 'Thomas Reid', 'Kant', 'Sartre', 'Roderick Chisholm', 'Robert Kane'],
  'freewill.no': ['Spinoza', "Baron d'Holbach", 'Schopenhauer', 'Derek Pereboom', 'Galen Strawson', 'Robert Sapolsky'],
  // Right and wrong
  'moral-facts.objective': ['Plato', 'Aristotle', 'Mozi', 'Aquinas', 'Kant', 'Derek Parfit', 'Thomas Nagel', 'Russ Shafer-Landau'],
  'moral-facts.culture': ['Protagoras', 'Montaigne', 'William Graham Sumner', 'Ruth Benedict', 'Gilbert Harman'],
  'moral-facts.feelings': ['Hume', 'A. J. Ayer', 'C. L. Stevenson', 'Simon Blackburn', 'Allan Gibbard'],
  'moral-facts.invented': ['Nietzsche', 'Sartre', 'Beauvoir', 'J. L. Mackie'],
  'right-action.outcomes': ['Mozi', 'Jeremy Bentham', 'Mill', 'Henry Sidgwick', 'Peter Singer'],
  'right-action.duty': ['Kant', 'W. D. Ross', 'Robert Nozick', 'Frances Kamm', 'Christine Korsgaard'],
  'right-action.character': ['Confucius', 'Aristotle', 'Mencius', 'Aquinas', 'Elizabeth Anscombe', 'Philippa Foot', 'Rosalind Hursthouse'],
  'right-action.god': ['al-Ash\'ari', 'William of Ockham', 'Robert Adams'],
  'right-action.agreement': ['Hobbes', 'Rousseau', 'John Rawls', 'David Gauthier', 'T. M. Scanlon'],
  'trolley.both': ['Joshua Greene'],
  'trolley.lever': ['Aquinas', 'Kant', 'Philippa Foot', 'Frances Kamm'],
  'trolley.neither': ['Judith Jarvis Thomson'],
  'circle.equal': ['Mozi', 'William Godwin', 'Henry Sidgwick', 'Peter Singer'],
  'circle.graded': ['Confucius', 'Aristotle', 'Mencius', 'Hierocles', 'Bernard Williams', 'Nel Noddings'],
  'circle.self': ['Max Stirner', 'Ayn Rand'],
  'animals.fine': ['Aristotle', 'Aquinas', 'Descartes', 'Peter Carruthers'],
  'animals.suffering': ['Jeremy Bentham', 'Roger Scruton', 'Michael Pollan'],
  'animals.wrong': ['Mahāvīra', 'Pythagoras', 'Plutarch', 'Porphyry', 'Tom Regan', 'Peter Singer', 'Christine Korsgaard'],
  // God and religion
  'god.theism': ['Augustine', 'Avicenna', 'al-Ghazali', 'Aquinas', 'Descartes', 'Pascal', 'Leibniz', 'Kierkegaard', 'Alvin Plantinga', 'Richard Swinburne'],
  'god.distant': ['Aristotle', 'Epicurus', 'Voltaire', 'Thomas Paine', 'Thomas Jefferson'],
  'god.nature': ['Spinoza', 'Albert Einstein'],
  'god.agnostic': ['Protagoras', 'T. H. Huxley', 'Bertrand Russell'],
  'god.atheism': ["Baron d'Holbach", 'Marx', 'Nietzsche', 'Sartre', 'Beauvoir', 'Ayn Rand', 'Daniel Dennett'],
  'faith.proof': ['Aristotle', 'Avicenna', 'Aquinas', 'Leibniz', 'William Paley', 'Richard Swinburne', 'William Lane Craig'],
  'faith.faith': ['Pascal', 'Kierkegaard', 'William James'],
  'faith.evidence': ['W. K. Clifford', 'Bertrand Russell', 'Antony Flew', 'J. L. Mackie'],
  'faith.irrelevant': ['The Buddha', 'Confucius', 'Protagoras'],
  'afterlife.nothing': ['Epicurus', 'Lucretius', 'Hume', 'Bertrand Russell', 'Sartre', 'Camus'],
  'afterlife.soul': ['Plato', 'Augustine', 'Avicenna', 'Aquinas', 'Descartes', 'Kant'],
  'afterlife.rebirth': ['Pythagoras', 'The Buddha', 'Shankara'],
  'afterlife.merge': ['Zhuangzi', 'Marcus Aurelius', 'Spinoza'],
  'afterlife.unknown': ['Confucius', 'Socrates', 'Montaigne'],
  // Society
  'human-nature.good': ['Mencius', 'Rousseau', 'Wang Yangming'],
  'human-nature.selfish': ['Xunzi', 'Machiavelli', 'Hobbes'],
  'human-nature.blank': ['Gaozi', 'Locke', 'Marx', 'Sartre', 'Beauvoir'],
  'human-nature.mixed': ['Aristotle', 'Yang Xiong', 'Hume', 'Kant', 'Charles Darwin'],
  'justice.market': ['Locke', 'Friedrich Hayek', 'Ayn Rand', 'Murray Rothbard', 'Robert Nozick'],
  'justice.fairness': ['John Rawls', 'Thomas Nagel', 'Ronald Dworkin', 'T. M. Scanlon'],
  'justice.need': ['Marx', 'Peter Kropotkin', 'G. A. Cohen'],
  'justice.merit': ['Aristotle', 'David Miller'],
  'justice.welfare': ['Jeremy Bentham', 'Mill', 'Henry Sidgwick', 'John Harsanyi', 'Peter Singer'],
  'liberty.never': ['Mill', 'Ayn Rand', 'Robert Nozick'],
  'liberty.sometimes': ['Gerald Dworkin', 'Joel Feinberg', 'Richard Thaler', 'Cass Sunstein'],
  'liberty.virtue': ['Plato', 'Confucius', 'Aristotle', 'Aquinas', 'Patrick Devlin', 'Joseph Raz'],
  'authority.consent': ['Hobbes', 'Locke', 'Rousseau', 'Kant', 'John Rawls'],
  'authority.wisdom': ['Confucius', 'Plato', 'Mencius', 'al-Farabi', 'Jason Brennan'],
  'authority.results': ['Machiavelli', 'Hume', 'Jeremy Bentham', 'Joseph Raz'],
  'authority.none': ['William Godwin', 'Pierre-Joseph Proudhon', 'Marx', 'Friedrich Engels', 'Leo Tolstoy', 'Robert Paul Wolff'],
  'punishment.deserve': ['Kant', 'Hegel', 'F. H. Bradley', 'Michael Moore'],
  'punishment.prevent': ['Protagoras', 'Hobbes', 'Cesare Beccaria', 'Jeremy Bentham', 'Mill'],
  'punishment.reform': ['Plato', 'Karl Menninger', 'Howard Zehr', 'John Braithwaite'],
  'punishment.example': ['Confucius', 'Laozi', 'Mencius', 'Marx', 'Leo Tolstoy'],
  // Meaning
  'meaning.given': ['Augustine', 'Aquinas', 'Pascal', 'Kierkegaard', 'Leo Tolstoy', 'William Lane Craig'],
  'meaning.made': ['Nietzsche', 'Sartre', 'Beauvoir', 'Richard Taylor', 'Harry Frankfurt'],
  'meaning.living': ['Confucius', 'Aristotle', 'Susan Wolf', 'Thaddeus Metz', 'Peter Singer'],
  'meaning.absurd': ['Camus', 'Thomas Nagel'],
  'meaning.none': ['Emil Cioran'],
  'wellbeing.pleasure': ['Aristippus', 'Epicurus', 'Jeremy Bentham', 'Mill', 'Henry Sidgwick', 'Fred Feldman'],
  'wellbeing.desire': ['Hobbes', 'R. M. Hare', 'Richard Brandt'],
  'wellbeing.flourishing': ['Aristotle', 'John Finnis', 'Martha Nussbaum', 'Derek Parfit'],
  'wellbeing.peace': ['The Buddha', 'Pyrrho', 'Zhuangzi', 'Seneca', 'Epictetus', 'Marcus Aurelius'],
  'wellbeing.god': ['Augustine', 'Avicenna', 'al-Ghazali', 'Aquinas', 'Pascal'],
  'experience-machine.yes': ['Roger Crisp'],
  'experience-machine.no': ['Robert Nozick'],
  'existence.good': ['Plato', 'Augustine', 'Aquinas', 'Leibniz'],
  'existence.affirm': ['Epictetus', 'Marcus Aurelius', 'Nietzsche'],
  'existence.suffering': ['The Buddha', 'Schopenhauer', 'Philipp Mainländer', 'David Benatar'],
  'existence.made': ['William James', 'Sartre', 'Beauvoir'],
  // Beauty
  'beauty.objective': ['Plato', 'Plotinus', 'Aquinas', 'Thomas Reid', 'G. E. Moore'],
  'beauty.shared': ['Hume', 'Kant', 'Frank Sibley'],
  'beauty.subjective': ['A. J. Ayer'],
};

/** Polish forms where the name differs; every other name is the same in both languages. */
const PL: Record<string, string> = {
  'The Buddha': 'Budda', Confucius: 'Konfucjusz', Socrates: 'Sokrates', Plato: 'Platon', Aristotle: 'Arystoteles',
  Pyrrho: 'Pirron', Epicurus: 'Epikur', 'Marcus Aurelius': 'Marek Aureliusz', Augustine: 'Augustyn',
  Shankara: 'Śankara', Avicenna: 'Awicenna', Aquinas: 'Tomasz z Akwinu', Descartes: 'Kartezjusz', Marx: 'Marks',
  Mencius: 'Mencjusz', Vasubandhu: 'Wasubandhu', 'Sextus Empiricus': 'Sekstus Empiryk', Democritus: 'Demokryt',
  Lucretius: 'Lukrecjusz', 'William of Ockham': 'William Ockham', Chrysippus: 'Chryzyp', "Baron d'Holbach": "baron d'Holbach",
  'John Calvin': 'Jan Kalwin', Hierocles: 'Hierokles', Pythagoras: 'Pitagoras', Porphyry: 'Porfiriusz',
  'Mahāvīra': 'Mahawira', Voltaire: 'Wolter', 'Leo Tolstoy': 'Lew Tołstoj', 'Peter Kropotkin': 'Piotr Kropotkin',
  Epictetus: 'Epiktet', Seneca: 'Seneka', Aristippus: 'Arystyp', Plotinus: 'Plotyn', "al-Ash'ari": 'al-Aszari',
  'early Wittgenstein': 'wczesny Wittgenstein',
};

export function holdersFor(lang: Lang, qid: string, oid: string): string[] {
  const names = HOLDERS[`${qid}.${oid}`] ?? [];
  return lang === 'pl' ? names.map((n) => PL[n] ?? n) : names;
}
