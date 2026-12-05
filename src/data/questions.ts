/**
 * The quiz: 32 questions in nine branches (question bank v2, 2026-12-05).
 * Option ids are stable: they appear in stance data and in shared result links (one character per
 * question, by option index), so only ever append options at the end of a list.
 * English text lives here; Polish in src/data/pl/questions.ts. Explainers (detail, analogy, for,
 * against, who) come from the research import plus src/data/explainers.ts.
 *
 * Compass axes per option (results chart):
 *   x: nature is all there is (-1) ↔ there is more than nature (+1)
 *   y: truth and value are made by us (-1) ↔ found, there to be discovered (+1)
 */
export interface QOption {
  id: string;
  /** The answer in plain words. */
  label: string;
  /** Its established name, shown under the label (e.g. "Compatibilism"). */
  term?: string;
  axes?: { x?: number; y?: number };
}

export interface Question {
  id: string;
  branch: string;
  text: string;
  /** One plain line under the question. */
  hint?: string;
  options: QOption[];
}

export const questions: Question[] = [
  /* ---------------- reality ---------------- */
  {
    id: 'external', branch: 'reality',
    text: 'Is there a real world outside your mind?',
    hint: 'A tree you are not looking at: is it still there, and can we know what it is like?',
    options: [
      { id: 'realism', label: 'Yes, and we can know a lot about how it really is', term: 'Realism', axes: { y: 1 } },
      { id: 'appearance', label: 'Yes, but we only know it as it appears to us, never as it is in itself', term: 'Transcendental idealism', axes: { y: 0.2 } },
      { id: 'mind', label: 'Reality is made of minds and their ideas, not of matter', term: 'Idealism', axes: { x: 0.6 } },
      { id: 'doubt', label: 'We can never know for sure that there is one', term: 'External-world skepticism', axes: { y: -0.5 } },
    ],
  },
  {
    id: 'something', branch: 'reality',
    text: 'Why is there something rather than nothing?',
    hint: 'Why does anything exist at all, instead of nothing?',
    options: [
      { id: 'god', label: 'Because God, who cannot fail to exist, brought it into being', term: 'Creation', axes: { x: 1, y: 0.5 } },
      { id: 'necessary', label: 'Reality itself has always existed and could not have failed to', term: 'A necessary world', axes: { x: -0.2, y: 0.5 } },
      { id: 'brute', label: 'There is no reason: the universe is simply there', term: 'Brute fact', axes: { x: -1 } },
      { id: 'unanswerable', label: 'We cannot know, or the question makes no sense', term: 'Beyond knowledge', axes: { y: -0.2 } },
    ],
  },
  {
    id: 'purpose', branch: 'reality',
    text: 'Do things in nature have built-in purposes?',
    hint: 'Are eyes really for seeing, and does an acorn aim at becoming an oak?',
    options: [
      { id: 'natural', label: 'Yes: living things aim at natural goals, like an acorn growing into an oak', term: 'Natural teleology', axes: { x: 0.2, y: 0.8 } },
      { id: 'designed', label: 'Yes, because a mind designed them for those goals', term: 'Design', axes: { x: 1, y: 0.8 } },
      { id: 'none', label: 'No: there are only causes; purposes are what we read into nature', term: 'Mechanism', axes: { x: -1, y: -0.3 } },
      { id: 'evolved', label: 'Only in a limited sense: evolution shaped eyes for seeing, with no goal or designer', term: 'Evolutionary function', axes: { x: -1, y: 0.2 } },
    ],
  },
  {
    id: 'numbers', branch: 'reality',
    text: 'Do numbers exist?',
    hint: 'Not numerals on paper, but the numbers themselves: is "seven" real?',
    options: [
      { id: 'platonism', label: 'Yes, outside space and time: we discover them, we do not invent them', term: 'Platonism', axes: { x: 0.4, y: 1 } },
      { id: 'in-things', label: 'Only in things: there is no "three" apart from three apples', term: 'Aristotelian realism', axes: { y: 0.5 } },
      { id: 'concepts', label: 'Only as ideas in minds', term: 'Conceptualism', axes: { y: -0.5 } },
      { id: 'fiction', label: 'No: number words are useful tools or convenient fictions', term: 'Nominalism', axes: { x: -0.3, y: -1 } },
    ],
  },

  /* ---------------- knowledge ---------------- */
  {
    id: 'source', branch: 'knowledge',
    text: 'Where does knowledge ultimately come from?',
    hint: 'When you know something, what is it based on in the end?',
    options: [
      { id: 'experience', label: 'From experience: everything we know starts with the senses', term: 'Empiricism', axes: { x: -0.5 } },
      { id: 'reason', label: 'From reason: some truths we can grasp just by thinking', term: 'Rationalism', axes: { x: 0.3, y: 0.6 } },
      { id: 'both', label: 'From both: the mind gives shape to what the senses deliver', term: 'Kant\'s synthesis', axes: { y: 0.2 } },
      { id: 'practice', label: 'From practice: ideas prove themselves by working', term: 'Pragmatism', axes: { x: -0.5, y: -0.6 } },
      { id: 'insight', label: 'From a deeper source than ordinary thinking: meditation, mystical insight or revelation', term: 'Mystical and revealed knowledge', axes: { x: 1, y: 0.4 } },
    ],
  },
  {
    id: 'certainty', branch: 'knowledge',
    text: 'Can we know anything for certain?',
    hint: 'Not just very likely, but beyond any possible doubt.',
    options: [
      { id: 'certain', label: 'Yes: some things are certain, and the rest of knowledge rests on them', term: 'Foundationalism', axes: { y: 0.8 } },
      { id: 'fallible', label: 'No, but we still know plenty without certainty', term: 'Fallibilism', axes: { y: 0.2 } },
      { id: 'suspend', label: 'No, so the wise suspend judgement', term: 'Skepticism', axes: { y: -0.8 } },
    ],
  },
  {
    id: 'truth', branch: 'knowledge',
    text: 'What makes a statement true?',
    hint: 'When you say "snow is white" and it is true, what makes it so?',
    options: [
      { id: 'objective', label: 'It matches the facts, whoever believes it', term: 'Correspondence theory', axes: { y: 1 } },
      { id: 'works', label: 'It holds up: it works, and inquiry would end up agreeing on it', term: 'Pragmatist theory', axes: { y: -0.3 } },
      { id: 'relative', label: 'It depends: truth is relative to a culture, a person or a point of view', term: 'Relativism', axes: { y: -1 } },
    ],
  },
  {
    id: 'science', branch: 'knowledge',
    text: 'Does science tell us what the world is really like?',
    hint: 'Are electrons and genes real, or just useful ideas?',
    options: [
      { id: 'real', label: 'Yes: our best theories are roughly true, even about things we cannot see', term: 'Scientific realism', axes: { x: -0.6, y: 0.8 } },
      { id: 'models', label: 'It gives useful models that predict well, not the hidden truth', term: 'Instrumentalism', axes: { y: -0.6 } },
      { id: 'partial', label: 'Up to a point: it shows how the world behaves, not what it ultimately is', term: 'Limits of science', axes: { x: 0.5 } },
    ],
  },

  /* ---------------- mind ---------------- */
  {
    id: 'consciousness', branch: 'mind',
    text: 'What is the mind?',
    hint: 'Your thoughts, feelings and experiences: what are they, at bottom?',
    options: [
      { id: 'brain', label: 'The brain at work: thoughts and feelings are physical processes', term: 'Physicalism', axes: { x: -1 } },
      { id: 'soul', label: 'Something non-physical: a soul, or a mind that is not just the brain', term: 'Dualism', axes: { x: 1 } },
      { id: 'everywhere', label: 'Part of the basic nature of things: matter has an inner side too', term: 'Panpsychism', axes: { x: 0.2 } },
      { id: 'all', label: 'Mind is what is truly real; matter is how mind appears', term: 'Idealism', axes: { x: 0.8 } },
      { id: 'form', label: 'The life and form of the body: neither a separate ghost nor mere matter', term: 'Hylomorphism', axes: { x: 0.5, y: 0.4 } },
    ],
  },
  {
    id: 'machines', branch: 'mind',
    text: 'Could a computer or robot we build ever truly think and feel?',
    hint: 'Not just act as if it does, but really have a mind.',
    options: [
      { id: 'yes', label: 'Yes: run the right processes and you get a real mind', term: 'Functionalism', axes: { x: -1 } },
      { id: 'think', label: 'It could think, but never truly feel anything', term: 'Thought without experience', axes: { x: 0.2 } },
      { id: 'no', label: 'No: minds need something machines lack, such as a soul or a living body', term: 'Against strong AI', axes: { x: 0.7 } },
    ],
  },
  {
    id: 'self', branch: 'mind',
    text: 'What makes you the same person over time?',
    hint: 'You at five and you today share almost no cells and few memories. What links you?',
    options: [
      { id: 'psychology', label: 'Your memories, character and continuing mind', term: 'Psychological view', axes: { x: -0.3 } },
      { id: 'body', label: 'Being the same living body', term: 'Biological view', axes: { x: -0.8 } },
      { id: 'soul', label: 'A deeper fact beyond body and memory, such as having the same soul', term: 'Further-fact view', axes: { x: 1, y: 0.5 } },
      { id: 'none', label: 'Nothing lasting: the self is a stream of passing experiences', term: 'No-self view', axes: { y: -0.5 } },
    ],
  },
  {
    id: 'teleporter', branch: 'mind',
    text: 'A machine scans you, destroys your body and builds a perfect copy on Mars. Do you arrive on Mars?',
    hint: 'The copy has your body, memories and personality, down to the last atom.',
    options: [
      { id: 'survive', label: 'Yes: it is just a new way to travel', term: 'Survival', axes: { x: -0.8 } },
      { id: 'die', label: 'No: you die, and a copy who thinks it is you is born', term: 'Death', axes: { x: 0.4 } },
      { id: 'no-matter', label: 'There is no deep answer; what matters is that your life goes on', term: 'Reductionism about identity', axes: { x: -0.6, y: -0.6 } },
    ],
  },

  /* ---------------- freedom ---------------- */
  {
    id: 'determinism', branch: 'freedom',
    text: 'Is everything that happens fixed by what came before?',
    hint: 'Every event, including your choices, as the result of earlier causes.',
    options: [
      { id: 'yes', label: 'Yes: every event follows from earlier causes by the laws of nature', term: 'Causal determinism', axes: { x: -0.8 } },
      { id: 'no', label: 'No: some events, like chance or free choices, are not fixed in advance', term: 'Indeterminism' },
      { id: 'god', label: 'Everything happens as God wills it', term: 'Theological determinism', axes: { x: 1 } },
    ],
  },
  {
    id: 'freewill', branch: 'freedom',
    text: 'Do you have free will?',
    hint: 'Whatever you said about causes: can your choices still be truly yours?',
    options: [
      { id: 'compatible', label: 'Yes: acting on your own reasons, unforced, is freedom, even if it was all caused', term: 'Compatibilism', axes: { x: -0.5 } },
      { id: 'libertarian', label: 'Yes, and a free choice is not settled in advance', term: 'Libertarian free will', axes: { x: 0.6 } },
      { id: 'no', label: 'No: free will is an illusion', term: 'Hard determinism', axes: { x: -1 } },
    ],
  },

  /* ---------------- ethics ---------------- */
  {
    id: 'moral-facts', branch: 'ethics',
    text: 'Are some things right or wrong no matter what anyone thinks?',
    hint: 'Is "torturing for fun is wrong" a fact, or a human standard?',
    options: [
      { id: 'objective', label: 'Yes: some moral truths hold for everyone, like facts', term: 'Moral realism', axes: { y: 1 } },
      { id: 'culture', label: 'It depends on the culture: each society sets its own standards', term: 'Cultural relativism', axes: { y: -0.8 } },
      { id: 'feelings', label: 'Morality grows out of human feelings, not facts', term: 'Sentimentalism', axes: { x: -0.4, y: -0.5 } },
      { id: 'invented', label: 'No: there are no moral facts; humans make values up or create them', term: 'Error theory, existentialism', axes: { x: -0.6, y: -1 } },
    ],
  },
  {
    id: 'right-action', branch: 'ethics',
    text: 'What makes an action right?',
    hint: 'When you have to choose, what should decide it?',
    options: [
      { id: 'outcomes', label: 'Its results: it does the most good overall', term: 'Consequentialism', axes: { x: -0.4 } },
      { id: 'duty', label: 'Duty: some things must or must not be done, whatever the results', term: 'Deontology', axes: { y: 0.6 } },
      { id: 'character', label: 'Character: it is what a wise and good person would do', term: 'Virtue ethics', axes: { y: 0.4 } },
      { id: 'god', label: 'God\'s will: right is what God commands', term: 'Divine command theory', axes: { x: 1, y: 0.5 } },
      { id: 'agreement', label: 'What everyone could reasonably agree to', term: 'Contractualism', axes: { y: -0.4 } },
    ],
  },
  {
    id: 'trolley', branch: 'ethics',
    text: 'A runaway trolley will kill five people. A lever would send it onto a side track, where it kills one. And if the only way to save the five were pushing a large man off a bridge into its path?',
    hint: 'His body would stop the trolley. What do you do in each case?',
    options: [
      { id: 'both', label: 'Pull the lever, and push the man too: five lives outweigh one', term: 'Consequentialist answer', axes: { x: -0.4 } },
      { id: 'lever', label: 'Pull the lever, but never push: using a person as a tool is wrong', term: 'Doctrine of double effect', axes: { y: 0.5 } },
      { id: 'neither', label: 'Do neither: it is not my place to choose who dies', term: 'Non-intervention', axes: { y: 0.3 } },
    ],
  },
  {
    id: 'circle', branch: 'ethics',
    text: 'Should you care about a stranger as much as about your own family?',
    hint: 'A child drowning far away, or your own child: do they count the same?',
    options: [
      { id: 'equal', label: 'Yes: everyone\'s well-being counts equally', term: 'Impartialism' },
      { id: 'graded', label: 'No: family and friends come first, then wider circles', term: 'Graded care', axes: { y: 0.3 } },
      { id: 'self', label: 'Your own life comes first', term: 'Ethical egoism', axes: { y: -0.3 } },
    ],
  },
  {
    id: 'animals', branch: 'ethics',
    text: 'Is it wrong to eat animals?',
    hint: 'Meat, fish, and the way animals are raised for them.',
    options: [
      { id: 'fine', label: 'No: humans may use animals for food', term: 'Human priority' },
      { id: 'suffering', label: 'Only when it causes needless suffering, as in factory farming', term: 'Animal welfare' },
      { id: 'wrong', label: 'Yes: animals\' lives matter too much to use them as food', term: 'Animal rights' },
    ],
  },

  /* ---------------- god ---------------- */
  {
    id: 'god', branch: 'god',
    text: 'Does God exist?',
    hint: 'Answer what you think is true, not what you would like to be true.',
    options: [
      { id: 'theism', label: 'Yes: a personal God who created the world and cares about it', term: 'Theism', axes: { x: 1, y: 0.5 } },
      { id: 'distant', label: 'A God or gods exist, but do not act in the world', term: 'Deism', axes: { x: 0.6 } },
      { id: 'nature', label: 'Not as a person: God is nature, or an impersonal ultimate reality', term: 'Pantheism', axes: { x: 0.3 } },
      { id: 'agnostic', label: 'We cannot know', term: 'Agnosticism', axes: { y: -0.3 } },
      { id: 'atheism', label: 'No: there is no God', term: 'Atheism', axes: { x: -1 } },
    ],
  },
  {
    id: 'faith', branch: 'god',
    text: 'How should we decide whether to believe in God?',
    hint: 'By arguments, by faith, by evidence, or does it matter at all?',
    options: [
      { id: 'proof', label: 'By reason and evidence: good arguments show that God exists, so faith is not blind', term: 'Natural theology', axes: { x: 0.8, y: 0.8 } },
      { id: 'faith', label: 'By faith: it is right to believe beyond what reason can prove', term: 'Fideism', axes: { x: 1, y: -0.2 } },
      { id: 'evidence', label: 'By evidence alone, and the evidence is not enough', term: 'Evidentialism', axes: { x: -1, y: 0.3 } },
      { id: 'irrelevant', label: 'It hardly matters; how we live matters more', term: 'Practical focus' },
    ],
  },
  {
    id: 'afterlife', branch: 'god',
    text: 'What happens to you when you die?',
    options: [
      { id: 'nothing', label: 'Nothing: you simply stop existing', term: 'Annihilation', axes: { x: -1 } },
      { id: 'soul', label: 'Your soul lives on', term: 'Personal immortality', axes: { x: 1 } },
      { id: 'rebirth', label: 'You are reborn in another life', term: 'Rebirth', axes: { x: 0.8 } },
      { id: 'merge', label: 'You return to the whole: nature, the cosmos or the divine', term: 'Return to the whole', axes: { x: 0.3 } },
      { id: 'unknown', label: 'No one can know', term: 'Agnosticism about death' },
    ],
  },

  /* ---------------- society ---------------- */
  {
    id: 'human-nature', branch: 'society',
    text: 'Are people good by nature?',
    hint: 'Before upbringing and society get to work.',
    options: [
      { id: 'good', label: 'Yes: we are born with good tendencies that society nurtures or spoils', term: 'Natural goodness' },
      { id: 'selfish', label: 'No: we are self-interested and need rules to keep us in check', term: 'Natural selfishness' },
      { id: 'blank', label: 'Neither: upbringing and circumstances make us what we are', term: 'Blank slate', axes: { y: -0.4 } },
      { id: 'mixed', label: 'Both: we have good and bad tendencies and must grow the good', term: 'Mixed nature', axes: { y: 0.3 } },
    ],
  },
  {
    id: 'justice', branch: 'society',
    text: 'When is the way wealth is shared fair?',
    hint: 'Who should end up with what?',
    options: [
      { id: 'market', label: 'When it comes from free exchanges and gifts, starting from fair ownership', term: 'Libertarianism' },
      { id: 'fairness', label: 'When any inequalities also help the worst-off', term: 'Justice as fairness' },
      { id: 'need', label: 'When goods go to those who need them', term: 'Socialism' },
      { id: 'merit', label: 'When each gets what they deserve for their work and talent', term: 'Desert' },
      { id: 'welfare', label: 'When it makes people happiest overall', term: 'Utilitarian justice' },
    ],
  },
  {
    id: 'liberty', branch: 'society',
    text: 'May the state stop you from doing something that harms only yourself?',
    hint: 'Like banning a dangerous drug or a risky sport.',
    options: [
      { id: 'never', label: 'No: your life, your choice, as long as you do not harm others', term: 'Harm principle' },
      { id: 'sometimes', label: 'Only in special cases: when the choice is not informed and free, or the harm is grave and permanent', term: 'Soft paternalism' },
      { id: 'virtue', label: 'Yes: good laws should help people live well and become good', term: 'Perfectionism', axes: { y: 0.5 } },
    ],
  },
  {
    id: 'authority', branch: 'society',
    text: 'What gives a government the right to rule?',
    hint: 'Why should anyone obey the law just because the state made it?',
    options: [
      { id: 'consent', label: 'The consent of the people', term: 'Social contract', axes: { y: -0.3 } },
      { id: 'wisdom', label: 'Wisdom and virtue: the best should rule', term: 'Rule of the wise', axes: { y: 0.5 } },
      { id: 'results', label: 'Results: keeping order and making lives better', term: 'Legitimacy by results' },
      { id: 'none', label: 'Nothing: no state truly has that right; states rest on force and serve the powerful', term: 'Anarchism and radical critique' },
    ],
  },
  {
    id: 'punishment', branch: 'society',
    text: 'Why should wrongdoers be punished?',
    options: [
      { id: 'deserve', label: 'Because they deserve it', term: 'Retributivism', axes: { y: 0.6 } },
      { id: 'prevent', label: 'To protect society and deter crime', term: 'Deterrence' },
      { id: 'reform', label: 'To reform the wrongdoer and repair the harm', term: 'Rehabilitation' },
      { id: 'example', label: 'Punishment is a last resort: better to fix the causes of crime and lead by example', term: 'Prevention' },
    ],
  },

  /* ---------------- meaning ---------------- */
  {
    id: 'meaning', branch: 'meaning',
    text: 'Does life have a meaning?',
    hint: 'Not "what do you enjoy", but whether a life can matter.',
    options: [
      { id: 'given', label: 'Yes, given by God or a higher purpose; our task is to find it', term: 'Given meaning', axes: { x: 1, y: 1 } },
      { id: 'made', label: 'Not built in: we create our own meaning through our choices', term: 'Existentialism', axes: { x: -0.3, y: -1 } },
      { id: 'living', label: 'It is found in living well: love, knowledge, work that matters', term: 'Meaning in living well', axes: { x: -0.3, y: 0.5 } },
      { id: 'absurd', label: 'No, and the honest response is to live fully anyway', term: 'Absurdism', axes: { x: -0.6, y: -0.5 } },
      { id: 'none', label: 'No: meaning is an illusion', term: 'Nihilism', axes: { x: -1, y: -1 } },
    ],
  },
  {
    id: 'wellbeing', branch: 'meaning',
    text: 'What makes a life go well for the one living it?',
    options: [
      { id: 'pleasure', label: 'Pleasure, and freedom from pain', term: 'Hedonism', axes: { x: -0.6 } },
      { id: 'desire', label: 'Getting what you want', term: 'Desire satisfaction', axes: { y: -0.5 } },
      { id: 'flourishing', label: 'Flourishing: using your abilities, knowledge, friendship, achievement', term: 'Flourishing', axes: { y: 0.6 } },
      { id: 'peace', label: 'Inner calm that nothing outside can take away', term: 'Tranquillity' },
      { id: 'god', label: 'Knowing and loving God', term: 'Beatitude', axes: { x: 1, y: 0.6 } },
    ],
  },
  {
    id: 'experience-machine', branch: 'meaning',
    text: 'Would you plug into a machine that gives you a lifetime of wonderful experiences, none of them real?',
    hint: 'Once plugged in, you would never know it was a machine.',
    options: [
      { id: 'yes', label: 'Yes: if it feels wonderful, that is what counts', term: 'Plug in', axes: { x: -0.4 } },
      { id: 'no', label: 'No: I want my life to be real', term: 'Stay out', axes: { y: 0.4 } },
    ],
  },
  {
    id: 'existence', branch: 'meaning',
    text: 'On the whole, is existence a good thing?',
    options: [
      { id: 'good', label: 'Yes: being itself is good, even with the suffering in it', term: 'Optimism', axes: { x: 0.5, y: 0.6 } },
      { id: 'affirm', label: 'Say yes to all of it, suffering included, and love your fate', term: 'Love of fate', axes: { x: -0.5, y: -0.5 } },
      { id: 'suffering', label: 'Life is mostly suffering; the wise seek release from it', term: 'Pessimism', axes: { x: 0.3 } },
      { id: 'made', label: 'Neither: it is as good as we make it', term: 'Up to us', axes: { x: -0.3, y: -0.6 } },
    ],
  },

  /* ---------------- beauty ---------------- */
  {
    id: 'beauty', branch: 'beauty',
    text: 'Is beauty in the eye of the beholder?',
    hint: 'A sunset, a symphony, a face: is their beauty real?',
    options: [
      { id: 'objective', label: 'No: some things really are beautiful, whatever anyone thinks', term: 'Objectivism', axes: { y: 1 } },
      { id: 'shared', label: 'Partly: taste is personal, but good judges agree for reasons', term: 'Standard of taste', axes: { y: 0.2 } },
      { id: 'subjective', label: 'Yes: beauty is entirely in the eye of the beholder', term: 'Subjectivism', axes: { y: -1 } },
    ],
  },
];

export const questionById = Object.fromEntries(questions.map((q) => [q.id, q]));
