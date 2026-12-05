# Competitors: philosophy quizzes and tools (research, 2026-12-05)

Scope: what already exists around "which philosopher am I / what is my philosophy / test filozoficzny". Patterns to learn
only; nothing here is to be copied (no question text, no result copy, no visuals).

Method: WebSearch (US-centric index, so Polish coverage is thinner than real Polish Google), direct page fetches for
`<title>`, meta description, JSON-LD types and tracking/ad scripts (raw HTML grep for `adsbygoogle`, `googletagmanager`
etc.), public autocomplete (Google suggest, DuckDuckGo). Titles and descriptions below are as served on 2026-12-05;
character counts in brackets. "Ads" means AdSense/DoubleClick script found in the HTML, not a visual check.

## At a glance

| # | Product | Lang | Questions | Result model | Data-backed? | Ads / walls |
|---|---|---|---|---|---|---|
| 1 | Clearer Thinking "What Philosophy Am I?" | EN | long (~25 min) | positions per puzzle + comparison with philosophers and users + personality links | yes (Yaden & Anderson; PhilPapers-style items) | no ads; GTM |
| 2 | PhilosophyExperiments.com (Battleground God and 28 more) | EN | 5-17 per activity | consistency "hits"/"bitten bullets", % of other players | own response pool (3.6 M responses) | AdSense |
| 3 | IDRlabs philosophy family | EN + 19 UI langs incl. PL | 35-40 Likert | one of 7 philosophers / 8 schools, % bars | no | GTM; no AdSense script in the test-page HTML |
| 4 | myPolitics "Test filozoficzny" | PL | ~14 min | dichotomy axes | no (port of Dichotomy Tests) | none seen |
| 5 | Dichotomy Tests (philosophy test) | EN | long | many binary axes | no | not checked (403 to bots) |
| 6 | "What's Your Life Philosophy?" (jacoblum22, GitHub Pages) | EN | 50 scenarios | 9 ethics dimensions, "Wrapped"-style reveal | no | none |
| 7 | PhilPapers Survey 2020 site + PhilPeople profiles | EN | 100 (40 main) | distributions; "people with similar views" (account) | it IS the data | account needed to compare |
| 8 | JobCannon "Which Philosopher Are You?" | EN + PL | 12 | 1 of 6 thinkers + share card | no ("not validated") | sign-up nudges, career-test funnel |
| 9 | Life Note "Which Philosopher Are You?" | EN | 12 | 1 of 12 + runner-up + journal prompts | no | funnel to AI journaling app |
| 10 | The Platonist "Which Ancient Philosopher Are You?" | EN | 8 | 1 of 4 | no | AdSense |
| 11 | Ad-listicle quizzes (Quizondo, BrainFall, me.bot, tryinteract) | EN | 8-15 | 1 of N | no | AdSense-heavy |
| 12 | Political compasses (Political Compass, 8values, 9Axes/AltValues, myPolitics main) | EN/PL | 36-600+ | 2D plot or axis bars + nearest ideology | no / partial | 8values has AdSense |
| 13 | Knowledge quizzes (Philosophy Now, OUP blog, Britannica, infor.pl, ZPE, Quizizz, JetPunk) | EN/PL | 10-20 | score | n/a | mixed |

No competitor found that does all four of: (a) accessible questions, (b) many philosophers across traditions incl.
non-Western, (c) professional-agreement data per answer, (d) PL + EN. That gap is the product's position.

## Details

### 1. Clearer Thinking: "What Philosophy Am I?" (closest analogue in EN)
- URL: https://www.clearerthinking.org/post/discover-your-philosophical-beliefs-with-our-new-quiz (landing post),
  tool at https://programs.clearerthinking.org/philosophical_beliefs.html (GuidedTrack app, JS only).
- Title [62]: "What Philosophy Am I? Find out with our Philosophy Test (Quiz)".
  Desc [133]: "Learn what philosophical beliefs you hold, and discover whether these beliefs are predicted by your psychological
  traits. It is free!". The tool page desc [111] literally says "Find your direction in life with our philosophical
  compass, a tool to explore your beliefs, values and purpose!" (they already use the phrase "philosophical compass").
- What it does: walks you through classic puzzles, shows your views vs professional philosophers and vs other users,
  then shows research-backed correlations with personality (built with academics D. B. Yaden and D. Anderson, 2021).
- Results: per-question comparison, then a psychology section.
- Good: credibility through named researchers and real data; frames the question "what philosophy am I" exactly as
  people type it (autocomplete has "what philosophy am i quiz"); no ads.
- Weak: long (third-party descriptions say ~25 min); the landing page is a thin 2021 blog post on Wix, the tool is a
  separate JS app with a 54-char title and no indexable content, so none of the results or explanations rank; no
  philosopher matching, no non-Western thinkers, EN only; the personality angle dilutes the philosophy.
- Lesson: the "your answer vs what professionals think" frame is valued enough that a research org built it; we can
  do it with crawlable explanation pages around it, which they do not have.

### 2. PhilosophyExperiments.com (Battleground God etc.), sister of The Philosophers' Magazine
- URL: https://www.philosophyexperiments.com/ ; Battleground God: https://www.philosophyexperiments.com/god
- Home title [22] "Philosophy Experiments"; desc [148] "Explore 29 interactive philosophy experiments that challenge
  your moral intuitions, test your logical reasoning, and probe the boundaries of belief." Battleground God page reuses
  the same `<title>` (only og:title differs) and declares JSON-LD `Quiz`.
- What it does: 29 short interactive experiments (trolley, drowning child, Wason test, Monty Hall, personal identity),
  each ~2-10 min, plus an iPhone app ("Think Again"). Battleground God: true/false statements about God; you take
  "hits" (contradiction) or "bite bullets" (consistent but costly). Also a "Philosophical Health Test" (consistency).
- Results: your choices vs % of all other players; tension/consistency analysis; social proof "3,637,225 responses".
- Good: the consistency mechanic is the signature (it argues back); each experiment is its own URL with a time
  estimate; categories (Ethics, Mind & Identity, Logic, Religion); counts of responses as social proof.
- Weak: AdSense; dated UX for decades; same `<title>` on sub-pages (SEO leak); no synthesis across experiments, no
  "who you think like"; EN only.
- Lesson: "tension detection" (you said X here and not-X there) is the most memorable pattern in the field. A light
  version on our results page ("two of your answers pull against each other; here is how philosophers handle that")
  would be honest and distinctive. Each thought experiment as its own URL works.

### 3. IDRlabs philosophy family (also mirrored on celebritytypes.com)
- URLs: https://www.idrlabs.com/philosopher-personality/test.php (35 Likert items, 7 philosophers),
  https://www.idrlabs.com/what-philosophical-school-are-you/test.php (40 items, 8 schools: Stoicism, Existentialism,
  Utilitarianism, Nihilism, Absurdism, Confucianism, Epicureanism, Aristotelianism), plus Presocratic, Modern
  Philosophers, Stoic, Nihilism and an "Existential Compass" test; tag page https://www.idrlabs.com/tag/philosophy.php
- Titles: "Philosopher Personality Test" [28] / desc [90] "Philosopher Personality Test, measuring which of seven
  philosophers you resemble the most."; school test title [41] uses curly quotes "“What Philosophical School are
  You?” Test".
- Results: a percentage bar per philosopher/school, shareable result URL encoding the scores in the path
  (e.g. `/philosopher-personality/30-60-35-30-50-55-40/result.php`).
- Good: huge domain authority (Google autocomplete offers "philosophy test idrlabs"); one-statement-per-screen
  Disagree-Agree scale; result URLs are shareable without accounts; interface switcher with ~20 languages incl.
  Polish (whether the test items themselves are translated was not checked).
- Weak: personality-flavoured statements, not philosophical positions; descriptions are breezy and sometimes off
  ("No God, no rules", "bad Wi-Fi" jokes in the school test copy); 7-8 outcomes only; no data on what philosophers
  think; generic test-factory look.
- Lesson: encode results in the URL (static-site friendly, no accounts) and show all scores as bars, not only the
  winner. Avoid the jokey tone; it reads as low-effort.

### 4. myPolitics "Test filozoficzny" (Poland's likely leader for "test filozoficzny")
- URL: https://mypolitics.pl/quizzes/yH_h8rnNix ; list https://mypolitics.pl/quizzes
- Title [30] "Test filozoficzny | myPolitics"; desc [113] "Sprawdź wyniki w teście Test filozoficzny! Test jest polską
  wersją testu filozoficznego ze strony Dichotomy Tests". Quiz list title: "Quizy polityczne i filozoficzne".
  Card copy: "Jaka filozofia Cię reprezentuje?", "Serce czy rozum? Indywidualizm czy poświęcenie na rzecz innych?
  Walka czy praca?", "14 min".
- Evidence of rank: Google autocomplete for "test filozoficzny" suggests "test filozoficzny mypolitics" as the 2nd
  entry. myPolitics claims "+4 000 000" users of its worldview quizzes; strong Polish media coverage of its
  election quizzes.
- Good: Polish-native, no ads seen, "porównaj ze znajomymi" (compare with friends) social loop, time estimate on card.
- Weak: a translated port of an English dichotomy test; axes are vague life-attitude binaries, not philosophical
  positions; the test page is JS-rendered with almost no indexable text; no philosophers, no explanations.
- Lesson: in Polish the word that ranks is "test" more than "quiz" ("test filozoficzny", "test poglądów
  filozoficznych", "test na nurt filozoficzny"). A Polish-first, genuinely philosophical test has an open lane.

### 5. Dichotomy Tests (philosophy test)
- URL: https://www.dichotomytests.com/ (returns 403 to non-browser clients); code
  https://github.com/conormccauley1999/DichotomyTests
- What it does: "tests that show how inclined you are toward certain philosophical, psychological or political views",
  positioning you on many binary axes.
- Good: open source; axis framing is clear. Weak: binaries flatten positions; no data, no philosophers.
- Lesson: axes are good for a 2D compass but should be derived from positions, not be the positions.

### 6. "What's Your Life Philosophy?" (jacoblum22.github.io/philosophy-quiz)
- Title [28] "What's Your Life Philosophy?"; no meta description; static GitHub Pages.
- What it does: 50 scenarios (10-15 min), progress autosaved; results across 9 ethics-centred dimensions (normative
  ethics, metaethics, constraints, moral authority, scope of moral concern, individual vs collective, value structure,
  "human problem", free will), with a "Wrapped"-style animated reveal and "Replay Wrapped".
- Good: scenario-based questions ("what should be done", explicitly not "what you would do"); honest disclaimer
  ("a starting point for reflection, not a definitive label"); autosave; staged reveal makes results feel earned.
- Weak: ethics-only; no data comparison; no SEO (no description, one page).
- Lesson: (1) tell people to answer what is right/true, not what they would do; (2) a staged, one-dimension-at-a-time
  reveal is a strong pattern for 9 branches; (3) save progress locally.

### 7. PhilPapers Survey 2020 (survey2020.philpeople.org) and PhilPeople "my views"
- Title [22] "PhilPapers Survey 2020" on every page (home and results share title and description); desc [228] too
  long to display.
- What it does: the source data (1,785 philosophers, 100 questions). Anyone can take the survey with a PhilPeople
  account; profile holders get "my philosophical views" and "people with similar views" (commenters report bugs).
  Individual philosophers' answers are public on profiles (e.g. philpeople.org/profiles/.../views).
- Good: authoritative, rich crosstabs. Weak: questions use specialist labels; account wall to compare; one title for
  all pages means it does not compete for long-tail search.
- Lesson: we are a layperson bridge to this data. Cite it precisely (question wording, "accept or lean toward",
  sample), link to it, never overstate. Autocomplete shows people search "philpapers survey 2020/results/free will".

### 8. JobCannon "Which Philosopher Are You?" (EN + PL)
- EN https://jobcannon.io/tests/philosopher-personality-test : title [48] "Which Philosopher Are You? Free Quiz ·
  JobCannon"; desc [143] "Which philosopher thinks like you? 12 questions match you to Socrates, Nietzsche, Simone de
  Beauvoir, Confucius and more. Free, instant result."
- PL https://jobcannon.io/pl/tests/philosopher-personality-test : title [46] "Który Filozof Jesteś? Darmowy Quiz ·
  JobCannon"; desc [148] "Jaki filozof myśli jak ty? Dwanaście pytań dopasuje cię do Sokratesa, Nietzschego, Simone
  de Beauvoir, Konfucjusza i innych. Darmowy, wynik od razu." H1 "Jaki Jesteś Filozof? Darmowy Quiz Osobowości"
  (title-case and phrasing read machine-translated).
- Results: 1 of 6 thinkers, "shareable result card for social media". 12 questions, 2 min.
- Good: textbook search copy: question in title, count + names + "free, instant" in description; heavy JSON-LD
  (FAQPage, HowTo, BreadcrumbList, LearningResource); explicit honesty ("we have not validated it").
- Weak: shallow (one habit per thinker); career-test funnel and sign-up nudges; PL copy unnatural.
- Lesson: "Which philosopher thinks like you?" is a strong phrasing that matches our "think most like you". The
  description formula (count + named examples + free/instant) works; our version can add "no sign-up, no ads".

### 9. Life Note "Which Philosopher Are You?" (blog.mylifenote.ai)
- Title [43] "Which Philosopher Are You? 12-Question Quiz"; desc [145] "Take the free which philosopher are you quiz:
  12 questions, 12 thinkers from Marcus Aurelius to Beauvoir, plus 3 journal prompts for your result."
- Results: 1 of 12 + runner-up; journal prompts; the author explains the scoring (2 points / 1 point to neighbours)
  and says every result is reachable 5-12 % of the time in simulation.
- Good: transparency about scoring and outcome balance is a real trust pattern; "nothing you pick is saved or sent".
- Weak: the quiz is a funnel to an AI journaling app ("talk with" philosopher mentors), i.e. AI fluff; life-hack
  framing.
- Lesson: publish a short "how scoring works" note and test that every philosopher is reachable; we can do the
  simulation check in CI.

### 10. The Platonist "Which Ancient Philosopher Are You?"
- https://theplatonist.com/which_philosopher_are_you : title [64] "Which Ancient Philosopher Are You? Take the Quiz |
  The Platonist"; desc [136] names the 4 outcomes and "8-question personality quiz". JSON-LD `Quiz`. AdSense.
- Good: one-line temperament per outcome; "Take it again / Share your result / Read more" trio.
- Weak: 4 outcomes, 8 questions; ads.

### 11. Ad-listicle quizzes (Quizondo, BrainFall, me.bot, tryinteract)
- Quizondo https://quizondo.com/which-philosopher-are-you/ title [63] "Which Philosopher Are You Most Like? Find Your
  Match - Quizondo"; BrainFall "What School of Philosophy Are You? | BrainFall"; me.bot "Which Modern Philosopher Are
  You?" (10 questions, "Advertisement" blocks, an unattributed testimonial).
- Pattern: 500-1,000 words of generic SEO preamble above the quiz, "Questions preview", AdSense.
- Weak: sloppy preamble (Quizondo introduces Socrates, Aristotle, Marx and Nietzsche as "the leading logicians"; its
  Nietzsche summary is garbled), me.bot shows an unattributed testimonial, ads, no depth.
- Lesson: they rank on the exact-match phrase with thin pages, so the head term is winnable with quality, but do not
  imitate the preamble-before-quiz layout; put the quiz first and the explanation below.

### 12. Political compasses with philosophy flavour
- The Political Compass https://www.politicalcompass.org/test (title [21] "The Political Compass"), 8values
  https://8values.github.io/ (70 questions, 4 axes, AdSense, no description), 9Axes / AltValues (adds philosophical
  axes), myPolitics main test (title "myPolitics – Test poglądów politycznych"; desc "Test i kompas polityczny ukazujący
  Twoje poglądy - 7 osi, najbliższa partia i ideologia.").
- Good: the 2D plot is instantly legible and screenshot-friendly; "nearest ideology/party" is the hook; open-source
  clones spread the format; myPolitics adds "compare with friends".
- Weak: axes are contested; results reduce people to quadrants; meme culture around them.
- Lesson: our 2D compass is the shareable image, but label axes in plain words and show the philosophers as dots
  around you (the Daily Nous post below asked for exactly this). In PL, "kompas" is already understood from
  "kompas polityczny" ("test poglądów politycznych kompas" is a DDG suggestion).

### 13. Knowledge quizzes (not view-matching)
- Philosophy Now "Grand Philosophy Quiz" (title [48] "Grand Philosophy Quiz | Issue 5 | Philosophy Now"), OUP blog
  quote quizzes, Britannica quizzes, infor.pl "Wielki QUIZ z filozofii. 20/20 tylko dla prawdziwych myślicieli"
  (20 questions; the page's `<title>` is a generic section title, so it is weak), ZPE (zpe.gov.pl, the state
  e-textbook platform with short timed school quizzes), Quizizz/Wayground, JetPunk "cytaty filozofów".
- Relevance: these own "filozofia quiz", "quiz filozofia antyczna", "filozofia test" in PL (school intent).
  Not our audience for the main quiz, but the glossary and question explainers can catch students.

### Demand signal: Daily Nous, "Building A Better 'Which Philosopher Are You Most Similar To?' Quiz" (2021)
- https://dailynous.com/2021/04/02/building-a-better-which-philosopher-are-you-most-similar-to-quiz/
- The leading philosophy-profession blog asked for an economist-quiz-style tool: one dot per visitor plotted among
  famous thinkers, using survey data, with questions "more accessible to non-experts than the questions on the
  PhilPapers surveys". Commenters raised: disagreement about what historical figures held, letting users weight
  topics, nested quizzes going deeper. This is close to our concept and to the objections we must answer on the site
  (how we assign positions to dead philosophers; sources per philosopher).

## The 3 lessons that matter most
1. **Data is the moat, and nobody uses it well.** Only Clearer Thinking compares you with professionals, and it hides
   everything inside a JS app. Showing "62 % of philosophers agree with you" per branch, with honest sourcing, plus
   crawlable explanation pages, is a position no competitor holds in EN, and nobody in PL.
2. **Show the whole profile, then one sharp sentence.** Weak quizzes give one name; good ones show all scores
   (IDRlabs bars), a runner-up (Life Note), a staged reveal (jacoblum22), tensions in your answers
   (PhilosophyExperiments), and a 2D map (compasses). Our results page should combine: top matches with reasons, per-
   branch positions with agreement %, one detected tension, and the compass image for sharing.
3. **Trust signals are cheap and rare.** Say how scoring works, that every philosopher is reachable, that answers stay
   in the browser, no ads, no sign-up, and where each philosopher's positions come from. Competitors are ad-funded,
   funnel to apps or careers, or are jokey. In Polish the bar is lower still (translated ports, machine-translated
   titles), so native Polish copy is itself a differentiator.

## Smaller patterns worth adopting
- Time estimate and question count on the start button area ("32 pytania · ok. 8 min").
- Result encoded in the URL (shareable, cacheable, no accounts), as IDRlabs does.
- "Answer what you think is true/right, not what you would do in the moment" instruction (jacoblum22).
- One statement per screen, keyboard-friendly, with a back button.
- "Retake / Share / Read more about your match" trio on results.
- Per-experiment URLs with categories and minutes (PhilosophyExperiments).

## Patterns to avoid
- SEO preamble above the quiz; AdSense; testimonials; "talk to the philosopher" AI chat; jokey summaries of schools;
  4-8 outcome typologies; same `<title>` on every page; JS-only result pages with no indexable text; machine-
  translated Polish.

Not covered: BBC, School of Life, Big Think and BuzzFeed "which philosopher" quizzes did not surface in search
(autocomplete does show "which philosopher are you buzzfeed / gotoquiz / know soda", so user-generated quiz platforms
host some; not inspected). Dichotomy Tests and Clearer Thinking quiz internals (exact question counts, result
screens) not seen first-hand because they are JS apps or block bots. No visual screenshots of competitors were taken.
Polish user-generated platforms (samequizy.pl, quizme) not inspected; Google autocomplete only shows "test poglądów
politycznych samequizy", not a philosophy quiz there. Traffic and ranking positions are not measured, only inferred
from autocomplete and search-result presence.
