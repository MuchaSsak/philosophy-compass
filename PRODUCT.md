# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 + Svelte 5 + Tailwind 4, fully static (no server code), deployed on Vercel at
philosophy.muszarski.com; same stack as the sister site Denomination Compass (owner's answer, 2026-12-05).
English and Polish, every page under `/en/...` and `/pl/...`.

## Users

The curious public first (owner's answer): teenagers and adults who are new to philosophy, often on a
phone, who want to find out where they stand on the big questions and which famous thinkers agree with
them, then read a little more. Students and teachers are welcome but are not the primary reader.

## Product Purpose

A short philosophy quiz (about 32 questions across reality, knowledge, mind, freedom, ethics, God,
society, meaning and beauty) that shows where you stand, which of about 47 great philosophers think most
like you, and how your answers compare with professional philosophers. Around it: philosopher profiles,
the big questions explained, schools of thought, famous thought experiments and a glossary. Success: people
finish the quiz, understand their result, share it, and come back to read.

## Positioning

Accurate and researched rather than a personality-test toy: every philosopher stance is sourced, the
"what professional philosophers think" figures come from the 2020 PhilPapers Survey, and every term has a
plain definition. No AI feature: the owner prefers people to read and look things up themselves.

## Operating Context

Visitors arrive from search or shared result links, mostly on phones. The quiz must be quick to answer
(tap, auto-advance, keyboard shortcuts on desktop) and resumable; results live in localStorage and can be
shared as a link that encodes the answers. No accounts, no ads, no tracking beyond what Vercel itself does.

## Capabilities and Constraints

- Static pages per language; only the quiz and results hydrate.
- Every user-visible string ships in English and Polish.
- Content stays neutral: describe each philosopher and school as fairly as their best interpreters would; no verdicts on who is right.
- Plain language for a 16-year-old; technical terms get a tooltip with a simple definition and, where it helps, an everyday analogy.
- No em dash character anywhere in shipped text (owner's standing rule from the sister site).
- Short copy: less is more (owner's standing rule from the sister site).

## Brand Commitments

- Name: Philosophy Compass (Polish name to be settled with the translation).
- A sister of Denomination Compass (denoms.muszarski.com): related in concept, SEO and structure, but with its own look. Owner's direction for the look: "a blue tint over a subtle brown"; best-in-class fonts; no sloppy UI patterns. Denomination Compass is not the quality ceiling.
- Author: Mateusz Muszarski (muszarski.com), credited in the footer and in structured data, as on the sister site.

## Evidence on Hand

- Research files in `.claude/project-info/research/` (stances with sources, PhilPapers 2020 figures, glossary, schools, thought experiments).
- No testimonials, user counts or press exist; none may be invented.

## Product Principles

1. Accuracy over cleverness: a blank beats a guessed stance or a misattributed quote.
2. Plain words first, depth on demand.
3. Fair to every tradition: Western, Chinese, Indian, Islamic; ancient to living.
4. Fast and calm to answer; rewarding to finish.
5. Less is more on every screen.

## Accessibility & Inclusion

WCAG 2.2 AA: keyboard operable quiz, visible focus, real contrast in light and dark, reduced-motion support, works at 320 px wide.
