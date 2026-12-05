# Project brief

## One-liner
A short philosophy quiz (32 questions) that shows where you stand on the big questions, which of 47
great thinkers agree with you most, and how 1,785 professional philosophers answered. Live at
https://philosophy.muszarski.com [user].

## Problem and why now
Online "which philosopher are you" quizzes are personality-test toys with unsourced claims. This site is
the researched alternative: every stance is read from the thinkers' works and standard references, the
survey figures come from the 2020 PhilPapers Survey, and every term is defined simply [user, research].
It is the sister of Denomination Compass (https://denoms.muszarski.com): same concept, structure, SEO
approach and stack, different look [user].

## Goal and success metrics
| metric | target | by when | source |
| --- | --- | --- | --- |
| people finish the quiz and understand the result | Unknown (no analytics) | Unknown | [user] |
| accuracy: every thinker ranks first on their own answers | 47/47 on every data change | always | `npm run validate` |

## Scope
- In: quiz + results (pile, compass, series answers next to PhilPapers figures, share link, history);
  47 philosopher profiles; 32 question explainers; 28 schools; 23 thought experiments; 197-term
  glossary; survey page; method page; privacy and terms. English and Polish.
- Out: AI features of any kind (owner: people should read and look things up themselves), accounts,
  ads, tracking cookies, server code. Allowed since 2026-12-05 (owner's request): a copyable prompt the
  reader pastes into their own chatbot (`/voice`); the site itself still calls no AI and receives nothing.

## Constraints
- Same stack as Denomination Compass: Astro + Svelte + Tailwind, static, Vercel [user].
- EN + PL, every user-visible string in both [user].
- Accuracy first; neutral descriptions; plain language for a 16-year-old [user].
- Owner's standing content rules: `brand.md`.

## Stakeholders and decision rights
- Owner (Mateusz Muszarski): picks the look, approves content and claims, pushes to GitHub
  (`MuchaSsak/philosophy-compass`), which deploys on Vercel.
- Claude: builds, researches, commits locally; never pushes.

## Risks
- A misread stance or mistranslated quote undermines the "accurate" promise: sources in
  `.claude/project-info/research/`, `npm run validate`, open doubts in `open-questions.md`.
