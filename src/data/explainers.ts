import raw from './gen/explainers.json';

/** Plain-language background per question and option (research: questions-explained.md, part B). */
export interface OptionExplainer {
  term?: string;
  detail?: string;
  analogy?: string;
  for?: string;
  against?: string;
  who?: string;
}
export interface QuestionExplainer {
  explain: string;
  options: Record<string, OptionExplainer>;
  experiments: string[];
}

/**
 * Bank v2 changed or added these options after the research pass; their explainers are rewritten here
 * (sources: SEP entries named in the research files). Quotation marks only around checked wording.
 */
const overrides: Record<string, Record<string, OptionExplainer>> = {
  purpose: {
    evolved: {
      term: 'evolutionary function (selected-effect function)',
      detail: 'Organs have functions because natural selection kept them for what they did, so "eyes are for seeing" is true with no goal or designer.',
      analogy: 'Like a path worn across a lawn: nobody planned it, yet it is there because people kept walking it.',
      for: 'It keeps biology\'s everyday talk of functions while explaining it by causes science already accepts.',
      against: 'Critics reply that a function explained by past selection is only a history, not a real purpose.',
      who: 'Most philosophers of biology today, after Larry Wright (1973) and Ruth Millikan (1984); Daniel Dennett.',
    },
  },
  source: {
    insight: {
      term: 'mystical and revealed knowledge',
      detail: 'The deepest truths come from a source beyond the senses and ordinary reasoning: meditation, mystical insight, or God\'s revelation.',
      for: 'Many traditions report insights, or receive teachings, that transform lives and that ordinary thought could not reach alone.',
      against: 'Such insights cannot be checked by others, and different traditions report conflicting revelations.',
      who: 'Shankara (the Upanishads), the Buddha\'s meditative insight, Zhuangzi, al-Ghazali (Deliverance from Error), Augustine and Aquinas for the truths of faith, Kierkegaard.',
    },
  },
  science: {
    partial: {
      term: 'limits of science (structural realism and related views)',
      detail: 'Science reliably maps how things behave and relate to each other, but not what they are in themselves at the deepest level.',
      for: 'Theories keep changing their picture of what things are, yet keep the mathematical structure that worked (John Worrall, 1989).',
      against: 'If science captures all the structure and every prediction, critics ask what could be left for it to miss.',
      who: 'Kant (we know appearances, not things in themselves), Henri Poincaré, Bertrand Russell (The Analysis of Matter, 1927), John Worrall.',
    },
  },
  consciousness: {
    everywhere: {
      term: 'panpsychism and neutral monism',
      detail: 'Mind belongs to the basic nature of things: matter has an inner side, or mind and matter are two sides of one deeper reality.',
      analogy: 'Like mass or charge: a basic property everywhere, which brains combine into rich minds.',
      for: 'It avoids the mystery of experience suddenly switching on out of matter that has no inner side at all.',
      against: 'The "combination problem": how could countless tiny experiences add up to one unified human mind?',
      who: 'Spinoza (mind and body as two aspects of one substance), William James and Bertrand Russell (neutral monism), Alfred North Whitehead, Galen Strawson, Philip Goff; 7.6% chose panpsychism in 2020.',
    },
    form: {
      term: 'hylomorphism',
      detail: 'The soul is the form of a living body: what makes this matter a living, thinking human being, as its shape makes bronze a statue.',
      analogy: 'Like the shape of a statue: not a second thing hidden in the bronze, yet not just more bronze.',
      for: 'It explains why mind and body are so closely bound together without reducing thought to mere matter.',
      against: 'Critics ask how a form could think, or survive death as Aquinas held, without becoming a separate soul after all.',
      who: 'Aristotle (On the Soul), Thomas Aquinas, and a number of philosophers of mind today.',
    },
  },
  'moral-facts': {
    invented: {
      term: 'error theory; existentialist creation of values',
      detail: 'There are no moral facts out there: values are a human invention, or something each of us creates by choosing.',
      for: 'Evolution and culture explain why we have moral beliefs without needing them to be true.',
      against: 'It implies that "torturing children for fun is wrong" is not a truth, which most people find harder to accept than any premise.',
      who: 'J. L. Mackie (Ethics: Inventing Right and Wrong, 1977), Nietzsche (the revaluation of values), Sartre and Beauvoir (we create values by our choices); 5.3% chose error theory in 2020.',
    },
  },
  authority: {
    none: {
      term: 'anarchism and the radical critique of the state',
      detail: 'No state truly has a right to command us; states rest on force and tend to serve those in power.',
      for: 'Your autonomy means judging for yourself; obeying just because you are told gives it up (Robert Paul Wolff, In Defense of Anarchism, 1970).',
      against: 'Without shared authority, cooperation, defence and justice fall apart into conflict (Hobbes).',
      who: 'William Godwin, Pierre-Joseph Proudhon, Leo Tolstoy, Robert Paul Wolff; Marx and Engels (the state as a tool of class rule that should wither away).',
    },
  },
  punishment: {
    reform: {
      term: 'rehabilitation and restorative justice',
      detail: 'Punishment should change the offender and repair the harm done to victims and the community.',
      for: 'Most prisoners will one day be released; turning them into law-abiding neighbours protects everyone best.',
      against: 'It could justify open-ended detention until someone is "cured", and some harms can never be repaired.',
      who: 'Plato (Gorgias: punishment as a cure for the soul), Karl Menninger, and restorative justice (Howard Zehr, John Braithwaite).',
    },
    example: {
      term: 'prevention over punishment',
      detail: 'Harsh punishment breeds evasion; it is better to lead by example, educate, and fix the causes of crime, punishing only as a last resort.',
      for: 'Confucius: people ruled by punishments avoid them but feel no shame; people guided by virtue and ritual correct themselves (Analects 2.3).',
      against: 'Some people do not respond to example or education, and victims and society still need protection now.',
      who: 'Confucius, Mencius, Laozi (Daodejing 57), Marx (crime has social causes), Tolstoy, today\'s prison abolitionists.',
    },
  },
  wellbeing: {
    peace: {
      term: 'tranquillity (Stoic, Epicurean, Buddhist)',
      detail: 'A good life is a calm mind, free from craving and fear, that nothing outside can take away.',
      for: 'External goods can always be lost, so only a well-ordered mind gives a happiness no one can take away.',
      against: 'It seems to imply that someone being tortured can be living well if calm, which Aristotle called absurd (Nicomachean Ethics I.5).',
      who: 'Epictetus, Seneca and Marcus Aurelius (with virtue as the only good), Epicurus (ataraxia), Pyrrho, the Buddha, Zhuangzi.',
    },
    god: {
      term: 'beatitude (the vision of God)',
      detail: 'The best life is knowing and loving God, the highest good; other goods matter as steps toward that.',
      for: 'Only an infinite good could fully satisfy a longing that every finite good leaves restless.',
      against: 'It depends on God existing, and many lives seem to go well with no thought of God at all.',
      who: 'Augustine ("our heart is restless until it rests in Thee", Confessions I.1), Thomas Aquinas, Avicenna, al-Ghazali, Pascal.',
    },
  },
  god: {
    nature: {
      detail: 'God is not a person outside the world: God is nature, the whole of reality, or an impersonal ultimate reality.',
    },
  },
};

const base = raw as Record<string, QuestionExplainer>;

export const explainers: Record<string, QuestionExplainer> = Object.fromEntries(
  Object.entries(base).map(([qid, q]) => [
    qid,
    {
      ...q,
      options: {
        ...q.options,
        ...Object.fromEntries(Object.entries(overrides[qid] ?? {}).map(([o, v]) => [o, { ...q.options[o], ...v }])),
      },
    },
  ]),
);
