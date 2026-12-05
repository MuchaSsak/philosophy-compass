import { questions } from './questions';
import glossary from './gen/glossary.json';

/**
 * Which glossary entry explains each quiz answer ("questionId.optionId" → glossary id), for links on the
 * results page. Most come from the answer's term matching a glossary term; EXTRA covers terms worded
 * differently from their entry. Answers with no fitting entry (Hylomorphism, Justice as fairness...)
 * have none: the results page links them to their explanation on the question page instead.
 */
const EXTRA: Record<string, string> = {
  'external.doubt': 'skepticism',
  'something.necessary': 'necessary-being',
  'purpose.natural': 'teleology',
  'purpose.designed': 'argument-from-design',
  'source.insight': 'mysticism',
  'truth.works': 'pragmatist-theory-of-truth',
  'machines.no': 'strong-ai',
  'self.psychology': 'psychological-continuity',
  'self.body': 'animalism',
  'self.none': 'bundle-theory',
  'determinism.yes': 'determinism',
  'freewill.libertarian': 'libertarianism-free-will',
  'moral-facts.invented': 'error-theory',
  'trolley.both': 'consequentialism',
  'afterlife.rebirth': 'samsara',
  'human-nature.blank': 'tabula-rasa',
  'justice.market': 'libertarianism-politics',
  'justice.welfare': 'utilitarianism',
  'liberty.sometimes': 'paternalism',
  'authority.none': 'anarchism',
  'wellbeing.flourishing': 'eudaimonia',
  'wellbeing.peace': 'ataraxia',
  'existence.affirm': 'amor-fati',
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
const byName = new Map<string, string>();
for (const g of glossary as { id: string; term: string }[]) {
  byName.set(norm(g.term), g.id);
  byName.set(norm(g.id.replace(/-/g, ' ')), g.id);
}

export const optionGlossary: Record<string, string> = Object.fromEntries(
  questions.flatMap((q) =>
    q.options.flatMap((o) => {
      const key = `${q.id}.${o.id}`;
      const id = EXTRA[key] ?? (o.term ? byName.get(norm(o.term)) : undefined);
      return id ? [[key, id]] : [];
    }),
  ),
);
