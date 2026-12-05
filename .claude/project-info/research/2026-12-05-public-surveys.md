# General-public surveys for the 32 quiz questions

- **Purpose:** for each quiz question, find the best robust survey of the GENERAL PUBLIC (not philosophers;
  PhilPapers 2020 already covers philosophers) giving the share of people per answer, so the results page
  can say "you are in the majority / minority of people on this question".
- **Date of research:** 2026-12-05. Question list: `.claude/tmp/questions-list.md` (32 questions).
- **Rules used:**
  - Preference: (1) large probability-sample surveys with published methods (Pew, Gallup, ISSP,
    Eurobarometer, GSS, CBOS, WVS/EVS); online opt-in panels (Ipsos Global Advisor, YouGov) allowed but
    flagged **ONLINE**; (2) large peer-reviewed cross-national studies (convenience samples flagged);
    (3) small experimental-philosophy, student or n < 1,000 samples are not proposed (see "Rejected").
  - Every number below was read in the named source during this session (PDF text, topline or page).
    Nothing is estimated. "(sum)" marks a plain addition of two published cells; "(complement)" marks
    100 minus one published share. Options without a published share say "no figure".
  - Verdict: `match` = asks essentially our question; `close` = same idea, other framing (gap stated);
    `none` = no robust survey found (what was searched is stated).
  - Mapping to our option ids only where honest; non-exclusive agree/disagree items are never presented
    as if they were a single-choice split.
  - **ISSP variable reports (GESIS)** print UNWEIGHTED row percentages of valid answers ("can't choose"
    and "no answer" excluded). Weighted national figures can differ by a point or more (example: ISSP 2018
    US "don't believe in God" = 4.8 unweighted in the GESIS report vs 4.6 in the NORC CNR 37 report).
  - Pew "median" = the median of country percentages, as printed by Pew.
- **Bottom line:** 1 `match` (`god`), 15 `close` (`purpose`, `consciousness`, `machines`, `determinism`,
  `freewill` (weak), `moral-facts`, `trolley`, `animals`, `afterlife`, `justice` (weak), `liberty`,
  `authority`, `punishment`, `meaning`, `beauty`), 16 `none`. Poland-specific figures exist for `god`,
  `afterlife`, `meaning`, `authority`.

---

## external (reality): Is there a real world outside your mind?

- **Verdict:** none.
- **Searched:** Pew 2025 spirituality topline, ISSP 2008 and 2018 Religion variable lists, Pew/YouGov polls
  on "simulation" and reality. No general-public item on realism, idealism or external-world skepticism.

## something (reality): Why is there something rather than nothing?

- **Verdict:** none.
- **Searched:** Pew 2025 spirituality topline, ISSP 2008/2018 Religion variable lists, Gallup Values and
  Beliefs topline 2024. No item asks why anything exists. (Gallup's human-origins item is used under
  `purpose`, not here: it is about how humans arose, not why there is a world.)

## purpose (reality): Do things in nature have built-in purposes?

- **Verdict:** close. Gap: the survey asks about the origin of human beings (design vs unguided
  evolution), not about purposes in nature in general. It speaks to `designed` vs (`evolved` + `none`) only.
- **Survey:** Gallup Poll Social Series, Values and Beliefs, May 1-23, 2024. Gallup.
- **Population / n / sampling:** US adults 18+, n = 1,024; telephone, random-digit-dial landline + cell,
  weighted; MoE +/-4.
- **Wording (Q34):** "Which of the following statements comes closest to your views on the origin and
  development of human beings -- 1) Human beings have developed over millions of years from less advanced
  forms of life, but God guided this process, 2) Human beings have developed over millions of years from less
  advanced forms of life, but God had no part in this process, 3) God created human beings pretty much in their
  present form at one time within the last 10,000 years or so?"
- **Shares (2024):** God guided 34 / God had no part 24 / God created in present form 37 / other, no opinion 5.
- **Mapping:** `designed` <- "God created" 37 and "God guided" 34 (both posit a designing mind; 71 sum).
  `evolved` + `none` together <- "God had no part" 24 (cannot be split). `natural`: no figure.
- **Source:** https://news.gallup.com/file/poll/647606/2024_07_22%20Creationism.pdf (topline, Q34) -
  archive: http://web.archive.org/web/20260211234551/https://news.gallup.com/file/poll/647606/2024_07_22%20Creationism.pdf

## numbers (reality): Do numbers exist?

- **Verdict:** none.
- **Searched:** polls on whether mathematics is "discovered or invented"; found only Gallup 2025 and
  YouGov 2025 items on the usefulness of math or how much is known, not on whether numbers exist.

## source (knowledge): Where does knowledge ultimately come from?

- **Verdict:** none.
- **Searched:** ISSP 2008/2018 and Pew RLS 2023-24 item lists. The nearest (Pew RLS "how important is ...
  in decisions between right and wrong": practical experience, logic and reason, science, religion) is
  about moral decisions, not the source of knowledge, and items are non-exclusive ratings.

## certainty (knowledge): Can we know anything for certain?

- **Verdict:** none.
- **Searched:** Pew, Gallup, ISSP item lists checked in this pass; no general-public item on
  foundationalism / fallibilism / skepticism.

## truth (knowledge): What makes a statement true?

- **Verdict:** none.
- **Searched:** the only robust "absolute vs relative" items found (Barna 2001; Pew RLS 2023-24) ask about
  MORAL truth, so they are used under `moral-facts`, not here.

## science (knowledge): Does science tell us what the world is really like?

- **Verdict:** none.
- **Searched:** ISSP 2008/2018 ("We trust too much in science and not enough in religious faith") and
  Pew science items. These measure trust in science, not realism vs instrumentalism.

## consciousness (mind): What is the mind?

- **Verdict:** close. Gap: asks whether people have a soul or spirit besides the body, not what the mind is.
  "Yes" covers dualism but also many hylomorphists and idealists, so it is an upper bound for `soul`.
- **Survey:** Pew Research Center, Religious Landscape Study (RLS) 2023-24, fieldwork Jul 17, 2023 -
  Mar 4, 2024.
- **Population / n / sampling:** US adults, n = 36,908; Pew probability-based national sample, answered
  mainly online and on paper, 3% by telephone.
- **Wording (SOUL):** "Do you believe people have a soul or spirit in addition to their physical body?"
- **Shares:** Yes 86 / No 12 / No answer 2.
- **Mapping:** `soul` <- Yes 86 (upper bound). `brain` <- No 12. `everywhere`, `all`, `form`: no figure.
- **Source:** https://www.pewresearch.org/wp-content/uploads/sites/20/2025/02/PR_2025.02.26_religious-landscape-study_topline.pdf
  (topline p. 27, SOUL) - archive: http://web.archive.org/web/20261122164519/https://www.pewresearch.org/wp-content/uploads/sites/20/2025/02/PR_2025.02.26_religious-landscape-study_topline.pdf
- No global figure: Pew's 2024 36-country spirituality survey did not ask this item.

## machines (mind): Could a computer or robot we build ever truly think and feel?

- **Verdict:** close. Gap: surveys ask about sentience/consciousness (= "feel"); none separates "think but
  never feel" (`think`).
- **Survey A:** AI, Morality, and Sentience (AIMS) survey, Sentience Institute; Anthis, Pauketat, Ladak,
  Manoli, "Perceptions of Sentient AI and Other Digital Minds", CHI 2025 (doi 10.1145/3706598.3713329;
  arXiv 2407.08867).
- **Population / n / sampling:** US adults 18+; main waves Nov-Dec 2021 (n = 1,232) and Apr-May 2023
  (n = 1,169), supplement May-Jul 2023 (n = 1,099). **ONLINE** panels (Ipsos iSay, Dynata, Disqo and
  others), census-balanced quotas + raking; not a probability sample.
- **Wording:** "Do you think it could ever be possible for robots/AIs to be sentient?" (sentience defined
  as "the capacity to have positive and negative experiences, such as happiness and suffering").
- **Shares (main waves, as reported):** could ever be sentient 38.2 / not sure 38.0 / never 23.8.
  Also: "Do you think any robots/AIs that currently exist (i.e., those that exist in 2023) are sentient?"
  yes 18.8 / no 42.2 / not sure 39.0.
- **Mapping:** `yes` <- 38.2. `no` <- 23.8. `think`: no figure. (38.0 not sure unmapped.)
- **Source:** https://arxiv.org/abs/2407.08867 (v3, Section 4.4 and Section 4.1.4, Figure 1) -
  archive: http://web.archive.org/web/20261202061955/https://arxiv.org/abs/2407.08867
- **Survey B (secondary):** YouGov daily question, Apr 30, 2025; US adults, n = 3,516; **ONLINE** opt-in
  panel, weighted. Wording: "How likely do you think it is that some artificial intelligence (AI) systems
  will eventually develop consciousness?" They already have 10 / Definitely will happen 17 / Probably will
  happen 28 / Probably won't happen 12 / Definitely won't happen 8 / Not sure 25.
  Mapping: `yes` <- 10 + 17 + 28 = 55 (sum); `no` <- 12 + 8 = 20 (sum); `think`: no figure.
  https://yougov.com/en-us/daily-results/20250430-dcf71-1 - archive:
  http://web.archive.org/web/20260904041517/https://yougov.com/en-us/daily-results/20250430-dcf71-1

## self (mind): What makes you the same person over time?

- **Verdict:** none.
- **Searched:** Pew, ISSP, Gallup item lists checked in this pass; personal identity appears only in small
  experimental-philosophy studies (not proposed).

## teleporter (mind): Do you arrive on Mars?

- **Verdict:** none.
- **Searched:** polls on teleportation; found only items on whether teleportation will be invented or would
  be wanted (Pew 2014 predictions, Marist 2018), not the identity question.

## determinism (freedom): Is everything that happens fixed by what came before?

- **Verdict:** close. Gap: no survey asks about causal determinism; the robust item contrasts God's control
  with human freedom (speaks to `god` only), and "fate" is about one's life course, not physical causation.
- **Survey:** Pew Research Center, American Trends Panel (ATP) Wave 96, Sept 20-26, 2021.
- **Population / n / sampling:** US adults, n = 6,485; ATP = probability panel recruited by national random
  sampling of residential addresses; online.
- **Wording (FREEWILL, asked of those who believe in God or a higher power, n = 5,868):** "Which comes closer
  to your view, even if neither is exactly right? God or a higher power directly influences everything that
  occurs in the world / Human beings are free to act in ways that go against the plans of God or a higher power".
- **Shares, all US adults (report recomputation):** God or a higher power directly influences everything 18 /
  humans free to act against God's plans 71 / do not believe in God or a higher power 9.
- **Also (BELIEVE item i):** "Fate (the course of your life is predetermined)": believe 44 / do not 54 /
  no answer 2.
- **Mapping:** `god` <- 18. `yes`, `no`: no honest figure (71 is about human freedom within a theistic frame;
  fate 44 is not causal determinism).
- **Sources:** report https://www.pewresearch.org/wp-content/uploads/sites/20/2021/11/PF_23.11.21_problem_of_evil.pdf
  (chart "Most Americans say human beings have free will against God's plans", p. 27; fate p. 14) -
  archive: http://web.archive.org/web/20260727105135/https://www.pewresearch.org/wp-content/uploads/sites/20/2021/11/PF_23.11.21_problem_of_evil.pdf ;
  topline https://www.pewresearch.org/wp-content/uploads/sites/20/2021/11/PF_11.23.21_problem_of_evil_topline.pdf
  (FREEWILL, BELIEVE) - archive: http://web.archive.org/web/20260418072236/https://www.pewresearch.org/wp-content/uploads/sites/20/2021/11/PF_11.23.21_problem_of_evil_topline.pdf
- **Secondary (ONLINE):** YouGov Death Study, UK adults 16+, Mar 19-23, 2021, n = 2,164, online. "Is life
  predetermined or do humans have free will?" (article heading; exact wording not on page): predetermined 32
  (of which cannot be changed 9, can be changed 23) / not predetermined 56.
  https://yougov.com/en-gb/articles/37383-yougov-death-study-meaning-life - archive:
  http://web.archive.org/web/20261004171644/https://yougov.com/en-gb/articles/37383-yougov-death-study-meaning-life ;
  method note: https://yougov.com/en-gb/articles/37382-yougov-death-study

## freewill (freedom): Do you have free will?

- **Verdict:** close (weak). Gap: no robust survey separates compatibilist from libertarian free will, and
  the one probability item frames freedom against God's plans.
- **Survey:** same Pew ATP Wave 96 item as under `determinism` (US adults, Sept 2021, n = 6,485).
- **Shares:** humans free to act against God's plans 71 / God directly influences everything 18 / non-believers
  not asked 9.
- **Mapping:** `compatible` + `libertarian` together (= "we have free will") <- 71, with the caveat above.
  `no`: no figure.
- **Secondary (ONLINE):** YouGov Death Study 2021 (UK): not predetermined 56 / predetermined 32 (see above).
- Larger peer-reviewed numbers exist only below the bar (Wisniewski et al. 2019, see "Rejected").

## moral-facts (ethics): Are some things right or wrong no matter what anyone thinks?

- **Verdict:** close. Gap: two-way choice; "depends on the situation" is situational relativism and cannot be
  split into our `culture` / `feelings` / `invented`.
- **Survey:** Pew Research Center, Religious Landscape Study 2023-24 (Jul 17, 2023 - Mar 4, 2024).
- **Population / n / sampling:** US adults, n = 36,908; Pew probability sample, mainly online/paper.
- **Wording (QB2d):** "Which statement comes closer to your view, even if neither is exactly right? There are
  clear and absolute standards for what is right and wrong / Whether something is right or wrong often depends
  on the situation".
- **Shares:** absolute standards 44 / depends on the situation 55 / no answer 1.
- **Mapping:** `objective` <- 44. `culture` + `feelings` + `invented` together <- 55 (not mappable to one id).
- **Source:** topline QB2d (p. 5) https://www.pewresearch.org/wp-content/uploads/sites/20/2025/02/PR_2025.02.26_religious-landscape-study_topline.pdf ;
  report https://www.pewresearch.org/religion/2025/02/26/religion-and-views-of-right-and-wrong/ - archive:
  http://web.archive.org/web/20261106214456/https://www.pewresearch.org/religion/2025/02/26/religion-and-views-of-right-and-wrong/
- **Secondary (older):** Barna Group, Oct-Nov 2001, US adults n = 1,010, telephone national random sample.
  "Do you believe that there are moral absolutes that are unchanging, or that moral truth is relative to the
  circumstances?" (or "never really thought about it"): absolute 22 / relative 64 (remaining 14 not reported).
  `objective` <- 22. https://www.barna.com/research/americans-are-most-likely-to-base-truth-on-feelings/ -
  archive: http://web.archive.org/web/20260615202406/https://www.barna.com/research/americans-are-most-likely-to-base-truth-on-feelings/

## right-action (ethics): What makes an action right?

- **Verdict:** none.
- **Searched:** Pew RLS 2023-24 "how important ... in decisions between right and wrong" (practical
  experience and common sense 93, logic and reason 92, scientific information 75, religious teachings and
  beliefs 53; % extremely/very important) and Barna 2001 "basis of moral decisions". Both are non-exclusive or
  descriptive (how people decide), not a choice between moral theories. Not proposed.

## trolley (ethics): Lever? And push the man off the bridge?

- **Verdict:** close (the dilemmas match; the sample is a convenience sample and the joint answer pattern
  that our options need is not published).
- **Study:** Awad, Dsouza, Shariff, Rahwan, Bonnefon, "Universals and variations in moral decisions made in
  42 countries by 70,000 participants", PNAS 117(5): 2332-2337, 2020 (doi 10.1073/pnas.1911517117).
- **Population / n / sampling:** about 70,000 visitors of the Moral Machine website (Classic mode), 42
  countries with at least 200 users answering all three dilemmas, 10 languages. **Self-selected ONLINE
  sample**; the authors note "a third of our participants were young, college-educated men".
  Within-subjects: each user saw Switch, Loop and Footbridge in random order.
- **Wording:** each scenario ends "What should the man in blue do?" (Switch: flip a switch to divert the
  boxcar to the side track; Footbridge: push one person off the footbridge onto the track).
- **Shares (country-level averages):** sacrifice endorsed in Switch 81, Loop 72, Footbridge 51.
- **Mapping:** `both` <- Footbridge 51 (those willing to push). `neither` <- Switch refusal 19
  (complement of 81). `lever`: not published (the paper does not report the per-person joint pattern).
- **Source:** https://pmc.ncbi.nlm.nih.gov/articles/PMC7007553/ (Results; per-country figures in Fig. 2) -
  archive: http://web.archive.org/web/20261116125822/https://pmc.ncbi.nlm.nih.gov/articles/PMC7007553/

## circle (ethics): Should you care about a stranger as much as about your own family?

- **Verdict:** none.
- **Searched:** ISSP 2019 Social Inequality list (nearest: "People in wealthy countries should make an
  additional tax contribution to help people in poor countries" - about policy, not impartial care), Pew
  and ISSP religion lists. Nothing on impartial vs graded concern.

## animals (ethics): Is it wrong to eat animals?

- **Verdict:** close. Gap: asks about the treatment and use of animals in general, not eating specifically;
  the middle option ("some protection, still appropriate to use") likely also holds many who would pick our
  `fine`.
- **Survey:** Gallup Poll Social Series, Values and Beliefs, May 6-10, 2015. Gallup.
- **Population / n / sampling:** US adults 18+, n = 1,024 (this item asked of half sample, Form A, n = 497,
  MoE +/-5); telephone, random-digit-dial landline + cell, weighted. Note: n < 1,000 for this item.
- **Wording (Q19):** "Which of these statements comes closest to your view about the treatment of animals --
  animals deserve the exact same rights as people to be free from harm and exploitation, animals deserve some
  protection from harm and exploitation, but it is still appropriate to use them for the benefit of humans, or
  animals don't need much protection from harm and exploitation since they are just animals?"
- **Shares (2015):** same rights as people 32 / some protection 62 / don't need much protection 3 / other * /
  no opinion 2. (2008: 25 / 72 / 3; 2003: 25 / 71 / 3.)
- **Mapping:** `wrong` <- 32. `suffering` <- 62. `fine` <- 3 (strict reading; see gap).
- **Sources:** topline https://faunalytics.org/wp-content/uploads/2015/06/Animal_Rights_150518.pdf (Q19) -
  archive: http://web.archive.org/web/20261010122044/https://faunalytics.org/wp-content/uploads/2015/06/Animal_Rights_150518.pdf ;
  article https://news.gallup.com/poll/183275/say-animals-rights-people.aspx - archive:
  http://web.archive.org/web/20261203100206/https://news.gallup.com/poll/183275/say-animals-rights-people.aspx
- No newer Gallup wave of this item found.

## god (god): Does God exist?

- **Verdict:** match (several surveys; pick by scope).
- **A. Global, probability samples (coarse yes/no):** Pew Research Center, Spring 2024 Global Attitudes
  Survey, report "Believing in Spirits and Life After Death Is Common Around the World" (May 6, 2025).
  36 countries (item asked in 35, not Tunisia); outside the US 41,503 adults, Jan 5 - May 22, 2024,
  nationally representative telephone (13), face-to-face (21, incl. Poland) or probability online panel
  (Australia); US from the ATP (Jul 31 - Aug 6, 2023).
  - Wording (Q27): "Do you believe in God, or not?"
  - 35-country median: yes 83. Poland: yes 83 / no 8 / DK 9 (n = 1,031, face-to-face). US: yes 78 / no 20 /
    DK 2 (n = 5,621).
  - Mapping: `theism` + `distant` + `nature` together <- yes; `atheism` + `agnostic` together <- no.
  - Sources: report https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_report.pdf
    (p. 28 "Belief in God") - archive: http://web.archive.org/web/20260630143021/https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_report.pdf ;
    topline https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_topline.pdf
    (Q27, pp. 11-12) - archive: http://web.archive.org/web/20260807221644/https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_topline.pdf
- **B. Best fit to our five options (ISSP six-category item, probability samples, UNWEIGHTED valid %):**
  - Wording: "Please indicate which statement below comes closest to expressing what you believe about God.
    1 I don't believe in God / 2 I don't know whether there is a God and I don't believe there is any way to
    find out / 3 I don't believe in a personal God, but I do believe in a Higher Power of some kind / 4 I find
    myself believing in God some of the time, but not at others / 5 While I have doubts, I feel that I do
    believe in God / 6 I know God really exists and I have no doubts about it."
  - Poland, ISSP 2008 Religion III (V33, Q16; about 1,260 valid answers): 3.3 / 5.6 / 5.6 / 9.0 / 13.5 / 62.9.
  - US, ISSP 2018 Religion IV (v20, Q13; n = 1,175, valid 1,151): 4.8 / 6.5 / 12.5 / 3.1 / 18.9 / 54.2.
  - Mapping: `atheism` <- 1; `agnostic` <- 2; `distant` + `nature` together <- 3; `theism` <- 4 + 5 + 6
    (Poland 85.4, US 76.2, sums). (The item does not ask whether God acts in the world.)
  - Sources: ISSP 2008 variable report (GESIS ZA4950) https://access.gesis.org/dbk/45997 - archive:
    http://web.archive.org/web/20250804225040/https://access.gesis.org/dbk/45997 ; ISSP 2018 variable report
    (GESIS ZA7570) https://access.gesis.org/dbk/69690 - archive: http://web.archive.org/web/20250419200711/https://access.gesis.org/dbk/69690 .
    Cross-check, weighted: Smith 2012 NORC GSS Cross-National Report 32 (ISSP 2008: Poland atheists 3.3,
    US 3.0) and Smith & Schapiro 2021 NORC CNR 37 (ISSP 2018, 48 countries, "don't believe" only: US 4.6)
    https://gss.norc.org/Documents/reports/cross-national-reports/CNR%2037%20-%20Secularization%20Around%20the%20World.pdf (Table 3; no Wayback copy found).
    Poland did not take part in ISSP 2018.
- **C. Multi-country with a "higher power" option (ONLINE):** Ipsos Global Advisor, Global Religion 2023;
  26 countries, Jan 20 - Feb 3, 2023, 19,731 online adults under 75 (about 1,000 per country in 10 countries,
  500+ in 15 incl. Poland; India 2,200 mixed). Samples in 9 countries are more urban/educated than the
  population (not Poland, not the US).
  - Wording: "Which of these statements is closest to your beliefs?"
  - 26-country average: I believe in God as described in holy scriptures 40 / I believe in a higher power or
    spirit, but not in God as described in holy scriptures 20 / I do not believe in God or in a higher power or
    spirit of any kind 21 / Not sure 12 / Prefer not to say 7.
  - Poland: 52 / 12 / 14 / 15 / 8. US: 51 / 22 / 12 / 10 / 5. (Read from the per-country chart; every row
    re-checked against the printed "net believe" total.)
  - Mapping: `theism` <- scripture God; `distant` + `nature` together <- higher power; `atheism` <- do not
    believe; `agnostic` <- not sure (loose).
  - Source: https://www.ipsos.com/sites/default/files/ct/news/documents/2023-05/Ipsos%20Global%20Advisor%20-%20Religion%202023%20Report%20-%2026%20countries.pdf
    (slides "Belief in God or a higher power: 26-country average" and "... by country"; methodology p. 39) -
    archive: http://web.archive.org/web/20261125064033/https://www.ipsos.com/sites/default/files/ct/news/documents/2023-05/Ipsos%20Global%20Advisor%20-%20Religion%202023%20Report%20-%2026%20countries.pdf
- **D. Europe incl. Poland (older):** Special Eurobarometer 341 "Biotechnology" (wave 73.1), fieldwork
  Jan-Feb 2010, TNS Opinion & Social; EU27 + others, 26,671 interviews in EU27, face-to-face, multi-stage
  random probability samples, 15+.
  - Wording (QB32): "Which of these statements comes closest to your beliefs? You believe there is a God / You
    believe there is some sort of spirit or life force / You don't believe there is any sort of spirit, God or
    life force / DK".
  - EU27: God 51 / spirit or life force 26 / neither 20. Poland: 79 / 14 / 5. (DK column not legible in the
    text extraction.)
  - Mapping: `theism` + `distant` <- God; `nature` <- spirit or life force (closest); `atheism` <- neither.
  - Source: http://ec.europa.eu/public_opinion/archives/ebs/ebs_341_en.pdf (text pp. 203-205; annex table QB32) -
    archive: http://web.archive.org/web/20170404042216/http://ec.europa.eu/public_opinion/archives/ebs/ebs_341_en.pdf
- **E. US (older):** Pew ATP, Dec 4-18, 2017, n = 4,729: God as described in the Bible 56 / some other higher
  power or spiritual force "one-third" (23 + 9) / no higher power or spiritual force at all 10.
  https://www.pewresearch.org/religion/2018/04/25/when-americans-say-they-believe-in-god-what-do-they-mean/ -
  archive: http://web.archive.org/web/20261128122955/https://www.pewresearch.org/religion/2018/04/25/when-americans-say-they-believe-in-god-what-do-they-mean/

## faith (god): How should we decide whether to believe in God?

- **Verdict:** none.
- **Searched:** ISSP 2008/2018 Religion and Pew RLS 2023-24 item lists. Nearest is ISSP "We trust too much in
  science and not enough in religious faith" (agree/disagree): about trust, not about how to decide on God.
  Not proposed.

## afterlife (god): What happens to you when you die?

- **Verdict:** close. Gap: surveys split "some life after death" vs "none" and ask reincarnation as a separate
  yes/no item; nobody offers our five-way choice, and "no one can know" is not offered.
- **Survey:** Pew Spring 2024 Global Attitudes Survey (same as `god` A); US from ATP Wave 143 (Feb 13-25, 2024).
  - Wording (Q28): "Which of the following options comes closest to your views about life after death?"
    There is definitely / probably / probably no / definitely no life after death.
  - 35-country median: definitely or probably life after death 64.
  - Poland (n = 1,031): definitely/probably yes 64 (27 + 37) / definitely/probably no 22 (15 + 7) / DK 14.
  - US (n = 12,693): yes 70 (43 + 27) / no 28 (20 + 9) / DK 2.
  - Wording (Q30c): "Do you believe ... in reincarnation - that people will be reborn in this world again and
    again?" 35-country median 33; Poland 12; US 31.
  - Mapping: `nothing` <- definitely/probably no (Poland 22, US 28). `soul` + `rebirth` + `merge` together <-
    definitely/probably yes (median 64). `rebirth` <- reincarnation (median 33; overlapping item, not exclusive).
    `unknown`: no figure (DK/refused is not the same answer).
  - Sources: report (p. 47 "Belief in life after death" chart; p. 56 reincarnation) and topline (Q28 pp. 13-15,
    Q30c) - URLs and archives as under `god` A; chapter page
    https://www.pewresearch.org/religion/2025/05/06/beliefs-about-the-afterlife/ - archive:
    http://web.archive.org/web/20261101025247/https://www.pewresearch.org/religion/2025/05/06/beliefs-about-the-afterlife/
- **US detail:** Pew ATP Wave 96, Sept 20-26, 2021, n = 6,485: heaven 73, hell 62 (yes/no items); believe in
  heaven or hell or both 74; believe in another kind of afterlife 7; do not believe in any afterlife 17;
  reincarnation 33. Topline AFTLIFE1 / BELIEVE (link under `determinism`); report
  https://www.pewresearch.org/religion/2021/11/23/few-americans-blame-god-or-say-faith-has-been-shaken-amid-pandemic-other-tragedies/ -
  archive: http://web.archive.org/web/20261129025626/https://www.pewresearch.org/religion/2021/11/23/few-americans-blame-god-or-say-faith-has-been-shaken-amid-pandemic-other-tragedies/
- **Poland detail (UNWEIGHTED):** ISSP 2008 V35 "Do you believe in ... Life after death?": yes definitely
  33.7 / yes probably 37.9 / no probably not 17.7 / no definitely not 10.7 (can't choose excluded). V39
  reincarnation: 5.2 / 17.5 / 38.9 / 38.4. ISSP 2008 variable report (link under `god` B).
- **UK (ONLINE):** YouGov Death Study 2021 (n = 2,164): believe in an afterlife 33 / don't 42; among believers:
  heaven or similar 43, reincarnation 16, become a spirit 6, something but unsure what 22.
  https://yougov.com/en-gb/articles/37398-yougov-death-study-britons-life-after-death - archive:
  http://web.archive.org/web/20260922084008/https://yougov.com/en-gb/articles/37398-yougov-death-study-britons-life-after-death

## human-nature (society): Are people good by nature?

- **Verdict:** none.
- **Searched:** GSS "WORLD4" (1-7 scale, "Human nature is basically good" vs "fundamentally perverse and
  corrupt"): last asked 1998, only raw counts seen, no published shares. YouGov 2016 (Britain/US, "cooperative"
  52 vs "self-serving" 32): no wording, n or method on the page. YouGov 2015 US "more good people than bad":
  about people around us, not nature. None meets the bar.

## justice (society): When is the way wealth is shared fair?

- **Verdict:** close (weak). Gap: importance ratings of pay criteria, not a choice between theories of
  justice; not usable for "majority/minority".
- **Survey:** ISSP 2019 Social Inequality V (GESIS ZA7600), US sample (n = 1,852), national probability
  sample. Poland did not take part. UNWEIGHTED valid %.
- **Wording (Q14):** "In deciding how much people ought to earn, how important should each of these things be,
  in your opinion..." d. "How well he or she does the job"; c. "Whether the person has children to support".
- **Shares, US:** (d) essential 43.4 / very important 45.3 / fairly 9.7 / not very 1.4 / not at all 0.3.
  (c) 5.3 / 14.0 / 23.8 / 31.5 / 25.4.
- **Mapping:** `merit` ~ (d); `need` ~ (c). `market`, `fairness`, `welfare`: no figure.
- **Source:** https://access.gesis.org/dbk/73336 (v47 Q14d, v46 Q14c) - archive:
  http://web.archive.org/web/20260210014935/https://access.gesis.org/dbk/73336

## liberty (society): May the state stop you from doing something that harms only yourself?

- **Verdict:** close. Gap: two-way choice; cannot split `sometimes` from `virtue`.
- **Survey:** Pew Research Center, ATP Wave 107, Apr 25 - May 1, 2022 (also Jul 8-18, 2021).
- **Population / n / sampling:** US adults, n = 5,074 (item asked of Form 1, n = 2,524); probability panel,
  online.
- **Wording (GOVPROTCT):** "It's not the government's job to protect people from themselves" vs "Sometimes laws
  to protect people from themselves are necessary".
- **Shares (2022):** not the government's job 39 / sometimes laws necessary 59 / no answer 2. (2021: 38 / 60 / 2.)
- **Mapping:** `never` <- 39. `sometimes` + `virtue` together <- 59.
- **Source:** topline https://www.pewresearch.org/wp-content/uploads/sites/20/2022/06/PP_2022.06.06_views-of-government_TOPLINE.pdf
  (GOVPROTCT, p. 5) - archive: http://web.archive.org/web/20250830143905/https://www.pewresearch.org/wp-content/uploads/sites/20/2022/06/PP_2022.06.06_views-of-government_TOPLINE.pdf ;
  report https://www.pewresearch.org/politics/2022/06/06/americans-views-of-government-decades-of-distrust-enduring-support-for-its-role/ (no Wayback copy found).

## authority (society): What gives a government the right to rule?

- **Verdict:** close. Gap: respondents rate each system as a good or bad way to govern (not exclusive), and
  the items are about forms of government, not about what grounds legitimacy.
- **Survey:** Pew Research Center, Spring 2017 Global Attitudes Survey, Feb 16 - May 8, 2017.
- **Population / n / sampling:** 38 countries, 41,953 respondents; national samples, telephone and
  face-to-face.
- **Wording (Q29a-e):** "I'm going to describe various types of political systems and ask what you think about
  each as a way of governing our country. For each one, would it be a very good, somewhat good, somewhat bad or
  very bad way of governing this country?" b. "A democratic system where representatives elected by citizens
  decide what becomes law"; d. "Experts, not elected officials, make decisions according to what they think is
  best for the country"; c. "A system in which a strong leader can make decisions without interference from
  parliament or the courts"; a. direct democracy; e. "The military rules the country".
- **Global medians (good / bad):** representative democracy 78 / 17; direct democracy 66 / 30; rule by experts
  49 / 46; strong leader 26 / 71; military 24 / 73.
- **Poland (very good, somewhat good, somewhat bad, very bad, DK):** representative 20, 57, 12, 3, 9; experts 9,
  41, 25, 9, 16; strong leader 2, 13, 32, 44, 9. **US:** representative 48, 38, 8, 5, 1; experts 9, 31, 27, 31, 2;
  strong leader 5, 17, 21, 55, 2.
- **Mapping (loose):** `consent` ~ representative democracy "good"; `wisdom` ~ rule by experts "good".
  `results`, `none`: no figure.
- **Source:** https://www.pewresearch.org/wp-content/uploads/sites/2/2017/10/Pew-Research-Center_Democracy-Report_2017.10.16.pdf
  (charts Q29a-e; topline Q29a-e; country rows read in raw text order) - no Wayback copy found; page
  https://www.pewresearch.org/global/2017/10/16/globally-broad-support-for-representative-and-direct-democracy/ -
  archive: http://web.archive.org/web/20261126091025/https://www.pewresearch.org/global/2017/10/16/globally-broad-support-for-representative-and-direct-democracy/

## punishment (society): Why should wrongdoers be punished?

- **Verdict:** close. Gap: asks the primary purpose of prisons; only the top three shares are published;
  exact wording not in the published summary; registered voters only.
- **Survey:** Pew Center on the States (The Pew Charitable Trusts), "National Research of Public Attitudes on
  Crime and Punishment" (summary, September 2010), fieldwork Mar 7-14, 2010, by Public Opinion Strategies.
- **Population / n / sampling:** US registered voters, n = 1,200 (1,080 landline, 120 cell-only), telephone,
  MoE +/-2.83.
- **Shares:** primary purpose of prisons: protect society 31 / rehabilitate 25 / punish offenders 20 (rest not
  given).
- **Mapping:** `prevent` <- protect society 31 (deterrence not shown separately). `reform` <- 25.
  `deserve` <- 20. `example`: no figure.
- **Source:** https://www.pew.org/-/media/assets/2010/09/14/summarynationalresearchpublicattitudescrimepunishment2010.pdf
  (p. 1 bullets; methodology box) - archive: http://web.archive.org/web/20250714160911/https://www.pew.org/-/media/assets/2010/09/14/summarynationalresearchpublicattitudescrimepunishment2010.pdf
- **Secondary (older, advocacy-commissioned):** ACLU poll by Belden, Russonello & Stewart, January 2001, 2,000
  US adults, telephone random sample: main purpose of prison rehabilitation 40 / punishment 20 / deterrence 10
  (protection of society not reported in the release; Q.14 wording not available).
  https://www.aclu.org/press-releases/new-poll-shows-surprisingly-forgiving-attitude-toward-crime-and-punishment-most -
  archive: http://web.archive.org/web/20260316211736/https://www.aclu.org/press-releases/new-poll-shows-surprisingly-forgiving-attitude-toward-crime-and-punishment-most
- No CBOS (Poland) item on the purpose of punishment found.

## meaning (meaning): Does life have a meaning?

- **Verdict:** close. Gap: three separate agree/disagree statements (not exclusive), no item for `living`;
  `absurd` and `none` both fall under "life does not serve any purpose".
- **Survey:** ISSP Religion modules, national probability samples; UNWEIGHTED valid %.
  - Wording: "Do you agree or disagree with the following? c. To me, life is meaningful only because God exists.
    d. In my opinion, life does not serve any purpose. e. Life is only meaningful if you provide the meaning
    yourself." (strongly agree / agree / neither / disagree / strongly disagree)
  - **US, ISSP 2018** (n = 1,175; v29-v31): c. 21.9 / 22.8 / 19.5 / 20.7 / 15.0 (agree 44.7, sum);
    d. 1.0 / 1.9 / 5.8 / 34.2 / 57.1 (agree 2.9); e. 15.3 / 33.0 / 13.7 / 25.7 / 12.2 (agree 48.3).
  - **Poland, ISSP 2008** (V44-V46): c. 11.0 / 27.3 / 25.0 / 29.7 / 7.0 (agree 38.3); d. 1.5 / 5.5 / 9.9 / 55.5 /
    27.6 (agree 7.0); e. 21.4 / 49.5 / 15.1 / 11.6 / 2.5 (agree 70.9).
  - Mapping: `given` ~ agree with c; `made` ~ agree with e; `absurd` + `none` together ~ agree with d;
    `living`: no figure.
  - Sources: ISSP 2018 and 2008 variable reports (links under `god` B).
- **Secondary (ONLINE):** YouGov Death Study, UK 2021 (n = 2,164): life has meaning 59 / does not 26.
  `given` + `made` + `living` together <- 59; `absurd` + `none` together <- 26. (URL under `determinism`.)

## wellbeing (meaning): What makes a life go well for the one living it?

- **Verdict:** none.
- **Searched:** Pew, ISSP, Ipsos item lists checked in this pass; happiness and life-satisfaction items measure
  how well people's lives go, not which theory of well-being they hold.

## experience-machine (meaning): Would you plug into the experience machine?

- **Verdict:** none.
- **Searched:** only experimental-philosophy samples exist (Weijers 2014; Hindriks and Douven 2018; De Brigard
  2010 with 72 undergraduates); none is a general-population survey. Not proposed.

## existence (meaning): On the whole, is existence a good thing?

- **Verdict:** none.
- **Searched:** Pew, ISSP and YouGov items checked in this pass; nothing on optimism vs pessimism about existence
  as such (life-satisfaction items are personal, not philosophical).

## beauty (beauty): Is beauty in the eye of the beholder?

- **Verdict:** close (ONLINE). Gap: asks about physical (human) beauty, not beauty in general.
- **Survey A:** YouGov US, fieldwork Apr 26-27, 2021; n = 1,302 US respondents 16+; **ONLINE**, weighted.
  Published: 68% "believe that physical beauty is subjective rather than objective" (other shares not on page).
  https://yougov.com/en-us/articles/36102-body-image-romantic-partners-body - archive:
  http://web.archive.org/web/20260603171011/https://yougov.com/en-us/articles/36102-body-image-romantic-partners-body
- **Survey B:** YouGov GB, published Aug 5, 2021 (n and fieldwork not on page; **ONLINE**): physical beauty
  mostly subjective 69 / more objective 18.
  https://yougov.com/en-gb/articles/35834-physical-appearance-todays-society - archive:
  http://web.archive.org/web/20260611075035/https://yougov.com/en-gb/articles/35834-physical-appearance-todays-society
- **Mapping:** `subjective` <- 68 (US) / 69 (GB). `objective` <- 18 (GB). `shared`: no figure.

---

## Rejected sources

- **Wisniewski, Deutschlaender, Haynes 2019, PLOS ONE** (free will / determinism / dualism beliefs): n = 900 US +
  900 Singapore, ResearchNow online panel, summer 2016, quotas on sex and age. Below the bar (n < 1,000 per
  country, online). Reports US: free will belief 82.33%, determinism 30.77%, dualism 75.77% (scale-based).
  https://pmc.ncbi.nlm.nih.gov/articles/PMC6738589/
- **Sarkissian et al. 2010** (free will across cultures): small university samples; excluded by the brief's
  n < 1,000 / students rule (not re-opened in this pass).
- **Scientific American and IEET reader polls on free will:** self-selected website polls.
- **PhilPapers 2020:** philosophers, not the public (already used elsewhere).
- **Experience-machine x-phi** (Weijers 2014; Hindriks and Douven 2018; De Brigard 2010): small, non-general samples.
- **GSS WORLD1-4 "images of the world and human nature"** (1985-1998): no published shares; last asked 1998.
- **YouGov 2016 "faith in human nature"** and **YouGov 2015 "more good people than bad":** no n, wording or
  method on the page.
- **Pew Global 2019 "necessary to believe in God to be moral":** different question (God and morality).
- **Pew RLS 2023-24 "factors in decisions between right and wrong"** and **Barna 2001 "basis of moral
  decisions":** descriptive, non-exclusive; not a choice between moral theories.
- **Ipsos Global Religion 2023 "Do you believe each of the following exist(s)?" (heaven 52 average, etc.):**
  heaven is narrower than our afterlife question; Pew 2025 probability samples preferred.
- **ISSP "There is little that people can do to change the course of their lives" (fatalism):** about agency
  and life chances, not determinism or free will.
- **ISSP "We trust too much in science and not enough in religious faith":** trust, not how to decide about God.
- **ISSP 2019 "People in wealthy countries should make an additional tax contribution...":** policy, not
  impartial care.
- **Pew 2014 future-technology predictions (teleportation), Marist 2018:** about technology, not identity.
- **Pew 2021 "What makes life meaningful" (17 advanced economies), Gallup / Eurobarometer animal-welfare and
  vegetarian-share items, ACLU 2001 full questionnaire:** not opened or not matching in this pass; may be worth
  a later look (Pew 2021 for `living` under `meaning`).
