<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { rankAll, strongest, compassFromAnswers, type Answers, type MatchResult } from '../lib/scoring';
  import { decodeAnswers, encodeAnswers, loadHistory, latestResult, clearHistory, clearProgress, type HistoryEntry } from '../lib/storage';
  import type { ResultThinker, ResultQuestion, QuizBranch } from '../lib/view-types';
  import type { Question } from '../data/questions';
  import SisterNote from './SisterNote.svelte';

  interface Props {
    lang: string;
    thinkers: ResultThinker[];
    questions: ResultQuestion[];
    branches: QuizBranch[];
    quizUrl: string;
    methodUrl: string;
    surveyUrl: string;
    pubSources: { label: string; url: string }[];
    /** Brand marks for the share row (Simple Icons, CC0): 24x24 path data. */
    icons: Record<string, string>;
    /** Headline questions for "Your camps", with a short topic label each. */
    camps: { q: string; label: string }[];
    /** Card pointing to Denomination Compass, shown only to theists (owner's rule). */
    sister: { url: string; title: string; text: string; cta: string; close: string; frameTitle: string };
    ui: Record<string, string>;
  }
  let { lang, thinkers, questions, branches, quizUrl, methodUrl, surveyUrl, pubSources, icons, camps, sister, ui }: Props = $props();

  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
  const pctFmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  const dateFmt = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' });
  const byId = Object.fromEntries(thinkers.map((t) => [t.id, t]));
  const qById = Object.fromEntries(questions.map((q) => [q.id, q]));
  const brById = Object.fromEntries(branches.map((b) => [b.id, b]));
  const qs = questions as unknown as Question[];

  let ready = $state(false);
  let answers = $state<Answers | null>(null);
  let code = $state('');
  let selected = $state<string | null>(null);
  let showAll = $state(false);
  let copied = $state(false);
  let copyFailed = $state(false);
  let history = $state<HistoryEntry[]>([]);
  let confirmDelete = $state(false);
  let book: HTMLElement | undefined = $state();

  const ranking = $derived<MatchResult[]>(answers ? rankAll(thinkers, qs, answers) : []);
  const answeredCount = $derived(answers ? Object.values(answers).filter((a) => a && a !== 'skip').length : 0);
  const current = $derived(ranking.find((r) => r.id === selected) ?? ranking[0]);
  const currentRank = $derived(current ? ranking.indexOf(current) + 1 : 0);
  const visible = $derived(showAll ? ranking : ranking.slice(0, 10));
  const me = $derived(answers ? compassFromAnswers(qs, answers) : { x: 0, y: 0 });

  function load() {
    const m = location.hash.match(/[#&]a=([0-9a-z_]+)/);
    let c = m?.[1] ?? '';
    if (!c) {
      c = latestResult()?.code ?? '';
      if (c) history_replace(c);
    }
    const decoded = c ? decodeAnswers(c, questions) : null;
    answers = decoded;
    code = decoded ? encodeAnswers(decoded, questions) : '';
    selected = null;
    showAll = false;
    history = loadHistory();
    ready = true;
  }
  function history_replace(c: string) {
    window.history.replaceState(null, '', `${location.pathname}#a=${c}`);
  }

  onMount(() => {
    load();
    const onHash = () => load();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  });

  async function pick(id: string) {
    selected = id;
    await tick();
    if (book && matchMedia('(max-width: 900px)').matches) book.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const shareLink = () => `${location.origin}${location.pathname}#a=${code}`;
  const shareText = () => (ranking[0] ? fill(ui.shareText, { pct: ranking[0].percent, name: byId[ranking[0].id].name }) : '');
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareLink());
      copied = true;
    } catch {
      // Clipboard blocked: the address bar already holds the share link.
      copyFailed = true;
    }
    setTimeout(() => { copied = false; copyFailed = false; }, 3500);
  }
  /** The device's own share sheet where there is one (phones), otherwise copy the link. */
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: ui.shareTitle, text: shareText(), url: shareLink() });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    copyLink();
  }
  /** Plain links to each site's own share page: no scripts, no trackers on ours. */
  const targets = $derived.by(() => {
    if (!ready || !code) return [];
    const u = encodeURIComponent(shareLink());
    const tx = encodeURIComponent(shareText());
    return [
      { id: 'x', name: 'X', href: `https://x.com/intent/post?text=${tx}&url=${u}` },
      { id: 'facebook', name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
      { id: 'whatsapp', name: 'WhatsApp', href: `https://wa.me/?text=${tx}%20${u}` },
      { id: 'telegram', name: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${tx}` },
      { id: 'reddit', name: 'Reddit', href: `https://www.reddit.com/submit?url=${u}&title=${tx}` },
      { id: 'bluesky', name: 'Bluesky', href: `https://bsky.app/intent/compose?text=${tx}%20${u}` },
      { id: 'email', name: ui.email, href: `mailto:?subject=${encodeURIComponent(ui.shareTitle)}&body=${tx}%0A${u}` },
    ];
  });

  function topOf(entryCode: string) {
    const a = decodeAnswers(entryCode, questions);
    if (!a) return null;
    const r = rankAll(thinkers, qs, a)[0];
    return r ? { name: byId[r.id].name, percent: r.percent } : null;
  }

  function wipe() {
    clearHistory();
    clearProgress();
    delete document.documentElement.dataset.result;
    history = [];
    confirmDelete = false;
  }

  const optLabel = (q: ResultQuestion, id: string) => {
    const o = q.options.find((x) => x.id === id);
    return o ? o.term ?? o.label : '';
  };
  /**
   * Where an answer stands among the figures for its question: held by more than half ("majority"),
   * the top figure but under half ("plurality"), or neither ("minority"). Figures are "accept or lean"
   * shares, several answers allowed, so they can add up to more than 100.
   */
  type Side = 'majority' | 'plurality' | 'minority';
  function sideOf(figs: Record<string, { pct: number }> | undefined, a: string): Side | undefined {
    const f = figs?.[a];
    if (!f) return undefined;
    if (f.pct > 50) return 'majority';
    return f.pct >= Math.max(...Object.values(figs!).map((x) => x.pct)) ? 'plurality' : 'minority';
  }
  type Pub = NonNullable<ResultQuestion['pub']>;
  /** The public figure for an answer: its own group, or (for an answer the largest group rules out) that group. */
  function pubFor(p: Pub | undefined, a: string): { pct: number; label: string; side?: Side } | undefined {
    if (!p) return undefined;
    const max = Math.max(...p.groups.map((g) => g.pct));
    const g = p.groups.find((x) => x.ids.includes(a));
    if (g) return { pct: g.pct, label: g.label, side: g.tag === false ? undefined : g.pct > 50 ? 'majority' : g.pct >= max ? 'plurality' : 'minority' };
    const top = p.groups.find((x) => x.pct === max)!;
    if (p.rest?.includes(a) && max > 50) return { pct: top.pct, label: top.label, side: 'minority' };
    return undefined;
  }
  const pubSides = $derived.by(() => {
    const n = { majority: 0, plurality: 0, minority: 0 };
    if (!answers) return { ...n, total: 0 };
    for (const q of questions) {
      const a = answers[q.id];
      const s = a && a !== 'skip' ? pubFor(q.pub, a)?.side : undefined;
      if (s) n[s]++;
    }
    return { ...n, total: n.majority + n.plurality + n.minority };
  });
  const sideName = (s: Side) => (s === 'majority' ? ui.sideMajority : s === 'plurality' ? ui.sidePlurality : ui.sideMinority);
  const ppSides = $derived.by(() => {
    const n = { majority: 0, plurality: 0, minority: 0 };
    if (!answers) return { ...n, total: 0 };
    for (const q of questions) {
      const a = answers[q.id];
      const s = a && a !== 'skip' ? sideOf(q.pp, a) : undefined;
      if (s) n[s]++;
    }
    return { ...n, total: n.majority + n.plurality + n.minority };
  });
  const theirView = (q: ResultQuestion, t: ResultThinker) => strongest(t.stances[q.id]).map((o) => optLabel(q, o)).join(' / ');
  const verdict = (s: number) => (s >= 0.99 ? 'agree' : s >= 0.4 ? 'partly' : 'differ');
  const tally = $derived.by(() => {
    const n = { agree: 0, partly: 0, differ: 0 };
    for (const b of current?.breakdown ?? []) n[verdict(b.score)]++;
    return n;
  });
  const optOf = (q: ResultQuestion, id: string) => q.options.find((x) => x.id === id);

  /** The camp card whose info box is open. */
  let openCamp = $state<string | null>(null);
  function closeCamp(e: MouseEvent | KeyboardEvent) {
    if (!openCamp) return;
    if (e instanceof KeyboardEvent ? e.key === 'Escape' : !(e.target as Element).closest?.('.cards li')) openCamp = null;
  }
  /** The answer you gave on each headline question, for the camp cards (skipped ones drop out). */
  const campList = $derived(
    answers
      ? camps.flatMap((c) => {
          const q = qById[c.q];
          const a = answers?.[c.q];
          const o = q && a && a !== 'skip' ? optOf(q, a) : undefined;
          return q && o ? [{ ...c, o, color: brById[q.branch]?.color }] : [];
        })
      : [],
  );
  const lean = (v: number) => (v > 0.15 ? 'pos' : v < -0.15 ? 'neg' : 'mid');
</script>

<svelte:window onclick={closeCamp} onkeydown={closeCamp} />

{#snippet mark(v: string)}
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    {#if v === 'agree'}<circle cx="8" cy="8" r="7.25" fill="currentColor" /><path d="m4.8 8.2 2.2 2.2 4.2-4.6" fill="none" stroke="var(--paper)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    {:else if v === 'partly'}<circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
    {:else}<circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />{/if}
  </svg>
{/snippet}

{#if !ready}
  <div class="wrap loading" aria-busy="true"></div>
{:else if !answers || answeredCount === 0}
  <section class="wrap empty">
    <h1 class="display">{ui.emptyTitle}</h1>
    <p>{ui.emptyText}</p>
    <a class="btn btn-primary" href={quizUrl}>{ui.start}</a>
  </section>
{:else}
  {#if answers.god === 'theism'}<SisterNote {...sister} storageKey="pc:denoms-note:v1" />{/if}
  <section class="res">
    <div class="wrap in">
      <h1 class="display">{ui.title}</h1>
      <p class="sub">{fill(ui.sub, { n: answeredCount, total: questions.length })}</p>

      <div class="stack">
        {#if current}
          {@const t = byId[current.id]}
          <article class="book" bind:this={book} style:--c={t.color} aria-live="polite">
            <div class="band caps top"><span>{t.era}</span><span>{fill(ui.no, { n: currentRank })}</span></div>
            {#if t.pic}<img class="plate" src={t.pic.full} alt={fill(ui.portrait, { name: t.name })} style:object-position={t.pic.focus} width="300" height="210" />{/if}
            <div class="mid">
              <strong>{current.percent}<small>%</small></strong>
              <h2>{t.name}</h2>
              <p class="dates">{t.dates}</p>
              <p class="tl">{t.tagline}</p>
              <p class="shared">{fill(ui.shared, { n: current.shared })}</p>
            </div>
            <a class="band bot" href={t.url}>{ui.profile}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
          </article>
        {/if}

        <div>
          <ol class="pile" aria-label={ui.pileLabel} style:--max={ranking[0]?.percent || 100}>
            {#each visible as r, i (r.id)}
              {@const t = byId[r.id]}
              <li>
                <button class="spine" style:--c={t.color} style:--p={r.percent} aria-pressed={current?.id === r.id} onclick={() => pick(r.id)}>
                  <span class="rk" aria-hidden="true">{i + 1}</span>
                  {#if t.pic}<img class="th" src={t.pic.small} alt="" style:object-position={t.pic.focus} width="34" height="42" loading={i < 10 ? 'eager' : 'lazy'} />{:else}<span class="th" aria-hidden="true"></span>{/if}
                  <span class="nm">{t.name}</span>
                  <span class="yr">{t.dates}</span>
                </button>
                <span class="pc">{r.percent}<small>%</small></span>
              </li>
            {/each}
          </ol>
          {#if ranking.length > 10}
            <button class="more" onclick={() => (showAll = !showAll)} aria-expanded={showAll}>
              {showAll ? ui.fewer : fill(ui.all, { n: ranking.length })}
            </button>
          {/if}
        </div>
      </div>

      {#if current}
        {@const t = byId[current.id]}
        <details class="cmp">
          <summary>
            <span>{fill(ui.compare, { name: t.short })}</span>
            <span class="tally">
              <span class="mk agree">{@render mark('agree')}{tally.agree}<span class="sr"> {ui.agree}</span></span>
              <span class="mk partly">{@render mark('partly')}{tally.partly}<span class="sr"> {ui.partly}</span></span>
              <span class="mk differ">{@render mark('differ')}{tally.differ}<span class="sr"> {ui.differ}</span></span>
            </span>
          </summary>
          <p class="key">
            <span class="mk agree">{@render mark('agree')}{ui.agree}</span>
            <span class="mk partly">{@render mark('partly')}{ui.partly}</span>
            <span class="mk differ">{@render mark('differ')}{ui.differ}</span>
          </p>
          <div class="cg-all">
            {#each branches as br (br.id)}
              {@const rows = current.breakdown.filter((b) => qById[b.questionId]?.branch === br.id)}
              {#if rows.length}
                <section class="cg" style:--c={br.color}>
                  <h3 class="band caps">{br.name}</h3>
                  <ul>
                    {#each rows as b (b.questionId)}
                      {@const q = qById[b.questionId]}
                      {@const v = verdict(b.score)}
                      <li>
                        <span class="mk {v}">{@render mark(v)}<span class="sr">{ui[v]}</span></span>
                        <div>
                          <a class="q" href={q.more}>{q.text}</a>
                          <p class="ab"><span><i>{ui.you}</i> {optLabel(q, b.answer)}</span><span><i>{t.short}</i> {theirView(q, t)}</span></p>
                        </div>
                      </li>
                    {/each}
                  </ul>
                </section>
              {/if}
            {/each}
          </div>
        </details>
      {/if}

      <div class="actions">
        <button class="btn btn-primary share" onclick={share}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
          {copied ? ui.copied : copyFailed ? ui.copyFail : ui.shareBtn}
        </button>
        <a class="btn btn-ghost" href={quizUrl}>{ui.retake}</a>
        <a class="link method" href={methodUrl}>{ui.method}</a>
      </div>
      <div class="socials" role="group" aria-label={ui.shareOn}>
        <button class="so" onclick={copyLink} aria-label={ui.share} title={ui.share}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg>
        </button>
        {#each targets as tg (tg.id)}
          <a class="so" href={tg.href} target="_blank" rel="noopener noreferrer" aria-label={fill(ui.shareVia, { name: tg.name })} title={tg.name}>
            {#if icons[tg.id]}
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icons[tg.id]} /></svg>
            {:else}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
            {/if}
          </a>
        {/each}
      </div>
      <p class="sr" aria-live="polite">{copied ? ui.copied : copyFailed ? ui.copyFail : ''}</p>
    </div>
  </section>

  <section class="wrap block camps" aria-labelledby="camps-h">
    <h2 id="camps-h" class="display h2">{ui.campsTitle}</h2>
    <p class="char">{ui['charX_' + lean(me.x)]} {ui['charY_' + lean(me.y)]}</p>
    <ul class="cards">
      {#each campList as c (c.q)}
        {@const nm = c.o.term ?? c.o.label}
        <li style:--c={c.color} class:open={openCamp === c.q}>
          <a class="cl" href={c.o.href}>
            <span class="tp">{c.label}</span>
            <b>{nm}</b>
          </a>
          <button class="inf" type="button" aria-expanded={openCamp === c.q} aria-controls={`camp-${c.q}`} aria-label={fill(ui.whatIs, { term: nm })} onclick={() => (openCamp = openCamp === c.q ? null : c.q)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M12 11v6M12 7.5v.01" /></svg>
          </button>
          {#if openCamp === c.q}
            <div class="pop" id={`camp-${c.q}`}>
              <p class="lb">{c.o.label}</p>
              {#if c.o.def}<p>{c.o.def}</p>{/if}
              <a href={c.o.href}>{c.o.def ? ui.inGlossary : ui.moreOnQuestion}</a>
            </div>
          {/if}
        </li>
      {/each}
    </ul>
  </section>

  <section class="wrap block" aria-labelledby="by-series">
    <h2 id="by-series" class="display h2">{ui.bySeries}</h2>
    <div class="tallies">
      {#if ppSides.total}
        <p><span class="who">{fill(ui.tallyPhil, { n: ppSides.total })}</span>
          <span class="side majority"><b>{ppSides.majority}</b> {ui.sideMajority}</span>
          <span class="side plurality"><b>{ppSides.plurality}</b> {ui.sidePlurality}</span>
          <span class="side minority"><b>{ppSides.minority}</b> {ui.sideMinority}</span></p>
      {/if}
      {#if pubSides.total}
        <p><span class="who">{fill(ui.tallyPub, { n: pubSides.total })}</span>
          <span class="side majority"><b>{pubSides.majority}</b> {ui.sideMajority}</span>
          {#if pubSides.plurality}<span class="side plurality"><b>{pubSides.plurality}</b> {ui.sidePlurality}</span>{/if}
          <span class="side minority"><b>{pubSides.minority}</b> {ui.sideMinority}</span></p>
      {/if}
    </div>
    <div class="series">
      {#each branches as br (br.id)}
        {@const bq = questions.filter((q) => q.branch === br.id)}
        <div class="box" style:--c={br.color}>
          <h3 class="band caps">{br.name}</h3>
          <ul>
            {#each bq as q (q.id)}
              {@const a = answers[q.id]}
              <li>
                <a class="q" href={q.more}>{q.text}</a>
                {#if a && a !== 'skip'}
                  {@const o = optOf(q, a)}
                  <a class="ans" class:gl={!!o?.def} href={o?.href ?? q.more} data-def={o?.def}>{optLabel(q, a)}</a>
                  {@const pf = pubFor(q.pub, a)}
                  {#if q.pp?.[a] || pf}
                    <span class="figs">
                      {#if q.pp?.[a]}
                        {@const sd = sideOf(q.pp, a)}
                        <span class="side {sd}" title={fill(ui.ppLine, { pct: pctFmt.format(q.pp[a].pct), label: q.pp[a].label })}>{fill(ui.chipPhil, { pct: Math.round(q.pp[a].pct) })}{#if sd}<span class="sr">, {sideName(sd)}</span>{/if}</span>
                      {/if}
                      {#if pf && q.pub}
                        <span class="side {pf.side ?? 'none'}" title={fill(ui.pubLine, { pct: pctFmt.format(pf.pct), who: q.pub.who, label: pf.label })}>{fill(ui.chipPub, { pct: Math.round(pf.pct) })}{#if pf.side}<span class="sr">, {sideName(pf.side)}</span>{/if}</span>
                      {/if}
                    </span>
                  {/if}
                {:else}
                  <b class="skip">{ui.notSure}</b>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
    <p class="fine">{ui.ppNote} <a class="link" href={surveyUrl}>{ui.ppMore}</a></p>
    {#if pubSides.total}
      <p class="fine">{ui.pubNote} {#each pubSources as s, i (s.url)}<a class="link" href={s.url} rel="noopener" target="_blank">{s.label}</a>{i < pubSources.length - 1 ? '; ' : '.'} {/each}</p>
    {/if}
    <p class="fine">{ui.chipHelp}</p>
  </section>


  {#if history.length > 0}
    <section class="wrap block hist" aria-labelledby="hist-h">
      <h2 id="hist-h" class="caps h3">{ui.history}</h2>
      <ul>
        {#each history as h (h.code)}
          {@const top = topOf(h.code)}
          <li>
            <a href={`#a=${h.code}`} aria-current={h.code === code ? 'true' : undefined}>
              <span>{dateFmt.format(h.finishedAt)}</span>
              {#if top}<span class="hn">{top.name} {top.percent}%</span>{/if}
            </a>
          </li>
        {/each}
      </ul>
      <p class="del">
        {#if confirmDelete}
          <span>{ui.deleteSure}</span>
          <button onclick={wipe}>{ui.yes}</button>
          <button onclick={() => (confirmDelete = false)}>{ui.no2}</button>
        {:else}
          <button onclick={() => (confirmDelete = true)}>{ui.delete}</button>
        {/if}
      </p>
    </section>
  {/if}
{/if}

<style>
  .loading { min-height: 70vh; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .empty { padding-block: 72px 96px; max-width: 640px; }
  .empty h1 { font-size: clamp(2.2rem, 1.4rem + 3vw, 3.6rem); margin: 0; }
  .empty p { font-size: 18px; color: var(--muted); margin: 16px 0 28px; line-height: 1.55; }

  .res { background: var(--paper); border-bottom: 1px solid var(--line); }
  .in { padding-block: 56px 48px; }
  .res h1 { font-size: clamp(2.3rem, 1.4rem + 3.2vw, 4rem); margin: 0; }
  .sub { margin: 12px 0 34px; color: var(--muted); font-size: 16.5px; }

  .stack { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 44px; align-items: start; }
  .book { background: var(--kraft); border-radius: 2px; overflow: hidden; box-shadow: 0 30px 50px -28px rgb(40 30 15 / .6); }
  .book .top { display: flex; justify-content: space-between; gap: 10px; padding: 12px 18px; font-size: 13px; }
  .book .plate { display: block; width: 100%; height: 210px; object-fit: cover; background: var(--kraft-2); }
  .book .mid { background: var(--paper); padding: 26px 22px 24px; text-align: center; }
  .book strong { display: block; font-size: 68px; font-weight: 500; line-height: 1; font-variant-numeric: tabular-nums; }
  .book strong small { font-size: .45em; color: var(--muted); margin-left: 2px; }
  .book h2 { margin: 16px 0 4px; font-size: 29px; font-weight: 600; line-height: 1.15; }
  .book .dates { margin: 0; font-family: var(--font-grot); font-size: 14px; color: var(--muted); }
  .book .tl { margin: 14px 0 0; font-size: 15.5px; line-height: 1.5; }
  .book .shared { margin: 12px 0 0; font-family: var(--font-grot); font-size: 13px; color: var(--muted); }
  .book .bot { display: flex; align-items: center; justify-content: center; gap: 8px; height: 58px; font-family: var(--font-grot); font-size: 14px; font-weight: 650; letter-spacing: .02em; text-decoration: none; }
  .book .bot:hover { filter: brightness(1.1); }

  .pile { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
  .pile li { display: flex; align-items: center; gap: 14px; }
  .spine { display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 16px; width: calc((100% - 5.5rem) * var(--p) / var(--max, 100)); min-width: max-content; background: var(--c); color: #f7f3eb; border: 0; border-radius: 2px; cursor: pointer; text-align: left; font: inherit; animation: slide .9s cubic-bezier(.16, 1, .3, 1) both; }
  .spine:hover { filter: brightness(1.1); }
  .spine[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--paper), 0 0 0 4px var(--ink); }
  @keyframes slide { from { width: 0; min-width: 0; } }
  @keyframes grow { from { width: 0; } }
  .rk { font-family: var(--font-grot); font-size: 12px; font-weight: 700; opacity: .75; width: 1.3em; font-variant-numeric: tabular-nums; }
  .th { flex: none; width: 34px; height: 42px; object-fit: cover; border-radius: 2px; background: color-mix(in srgb, #000 18%, transparent); box-shadow: 0 0 0 1px rgb(255 255 255 / .18); }
  .nm { font-family: var(--font-grot); font-weight: 700; font-stretch: 88%; font-size: 18.5px; white-space: nowrap; }
  .yr { margin-left: auto; padding-left: 10px; font-family: var(--font-grot); font-size: 13px; opacity: .85; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .pc { flex: none; font-size: 25px; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1; min-width: 3.4rem; }
  .pc small { font-size: .6em; font-weight: 500; color: var(--muted); margin-left: 1px; }
  .more { margin-top: 12px; background: none; border: 0; padding: 10px 0; font-family: var(--font-grot); font-size: 14.5px; font-weight: 600; color: var(--ink); cursor: pointer; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--line); }

  .cmp { margin-top: 30px; border-top: 1px solid var(--line); }
  .cmp summary { cursor: pointer; padding: 16px 0; font-family: var(--font-grot); font-weight: 650; font-size: 15.5px; list-style: none; display: flex; align-items: center; gap: 12px; }
  .cmp summary::-webkit-details-marker { display: none; }
  .cmp summary::before { content: ''; flex: none; width: 7px; height: 7px; margin-left: 2px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(-45deg); transition: transform .2s; }
  .cmp[open] summary::before { transform: rotate(45deg) translate(-2px, -2px); }
  .cmp summary > span:first-child { margin-right: auto; }
  .tally { display: inline-flex; gap: 14px; font-variant-numeric: tabular-nums; }
  .cmp { --ok: #2f7a55; --mid: #b07a1c; --no: #a9473a; }
  :global(.dark) .cmp { --ok: #6fc29a; --mid: #e0b25a; --no: #e48b7d; }
  .mk { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-grot); font-weight: 700; }
  .mk svg { flex: none; }
  .mk.agree { color: var(--ok); } .mk.partly { color: var(--mid); } .mk.differ { color: var(--no); }
  .key { display: flex; flex-wrap: wrap; gap: 8px 18px; margin: 0 0 16px; font-size: 13.5px; }
  .key .mk { font-weight: 600; }
  .cg-all { columns: 2; column-gap: 14px; padding-bottom: 8px; }
  .cg { break-inside: avoid; margin-bottom: 14px; background: var(--paper); border-radius: 2px; overflow: hidden; box-shadow: 0 1px 1px rgb(40 30 15 / .12); }
  .res .cg { background: var(--kraft); }
  .cg h3 { margin: 0; padding: 8px 14px; font-size: 12px; letter-spacing: .07em; }
  .cg ul { list-style: none; margin: 0; padding: 2px 14px 6px; }
  .cg li { display: flex; gap: 10px; padding: 10px 0; border-top: 1px solid var(--line); }
  .cg li:first-child { border-top: 0; }
  .cg li > .mk { margin-top: 2px; }
  .cg .q { display: block; color: inherit; font-size: 15px; font-weight: 500; line-height: 1.38; text-decoration: none; }
  .cg .q:hover { text-decoration: underline; text-underline-offset: 3px; }
  .ab { display: flex; flex-wrap: wrap; gap: 2px 14px; margin: 4px 0 0; font-family: var(--font-grot); font-size: 13.5px; line-height: 1.4; }
  .ab i { font-style: normal; font-weight: 700; color: var(--muted); margin-right: 2px; }
  .ab i::after { content: ':'; }

  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 14px; margin-top: 34px; }
  .method { font-family: var(--font-grot); font-size: 14.5px; margin-left: 6px; }
  .btn.share { display: inline-flex; align-items: center; gap: 8px; }
  .socials { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
  .so { display: grid; place-items: center; width: 42px; height: 42px; border: 1px solid var(--line); border-radius: 50%; background: none; color: var(--ink); cursor: pointer; transition: background-color .15s, color .15s, border-color .15s; }
  .so svg { width: 18px; height: 18px; }
  .so:hover { background: var(--ink); color: var(--paper); border-color: var(--ink); }

  .block { padding-block: 64px 8px; }
  .h2 { font-size: clamp(1.9rem, 1.3rem + 2.2vw, 3rem); margin: 0; }
  .note { margin: 10px 0 26px; color: var(--muted); font-size: 15.5px; line-height: 1.55; max-width: 70ch; }
  .note a { color: var(--ink); }
  .series { columns: 3; column-gap: 14px; }
  .box { background: var(--paper); border-radius: 2px; box-shadow: 0 1px 1px rgb(40 30 15 / .12); break-inside: avoid; margin-bottom: 14px; }
  .box h3 { margin: 0; border-radius: 2px 2px 0 0; padding: 9px 16px; font-size: 12.5px; letter-spacing: .07em; }
  .box ul { list-style: none; margin: 0; padding: 4px 16px 10px; }
  .box li { padding: 11px 0; border-top: 1px solid var(--line); }
  .box li:first-child { border-top: 0; }
  .box .q { display: block; font-size: 13.5px; line-height: 1.4; color: var(--muted); text-decoration: none; }
  .box .q:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
  .box .ans { display: block; width: fit-content; margin-top: 3px; color: inherit; font-size: 17px; font-weight: 600; line-height: 1.3; text-decoration: underline; text-decoration-color: var(--line); text-underline-offset: 4px; }
  .box .ans:hover { text-decoration-color: currentColor; }
  .box b.skip { display: block; margin-top: 3px; font-size: 16px; font-weight: 500; color: var(--muted); font-style: italic; }
  .figs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .tallies { display: grid; gap: 10px; margin: 18px 0 28px; }
  .tallies p { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; font-family: var(--font-grot); font-size: 14px; }
  .tallies .who { min-width: 13rem; font-weight: 700; }
  .side { display: inline-block; padding: 3px 9px; border-radius: 2px; font-family: var(--font-grot); font-size: 13px; font-style: normal; line-height: 1.35; white-space: nowrap; cursor: default; }
  .figs .side { padding: 1px 7px; font-size: 12.5px; font-weight: 600; }
  .side.majority { background: var(--blue); color: var(--paper); }
  .side.plurality { background: color-mix(in srgb, var(--blue) 18%, transparent); color: var(--ink); }
  .side.minority { box-shadow: inset 0 0 0 1px var(--line); color: var(--ink); }
  .side.none { color: var(--muted); outline: 1px dashed var(--line); outline-offset: -1px; }
  .tallies .side b { font-weight: 700; }
  .fine { margin: 6px 0 0; max-width: 80ch; color: var(--muted); font-size: 13.5px; line-height: 1.55; }
  .fine a { color: var(--ink); }
  .series + .fine { margin-top: 12px; }


  .char { margin: 14px 0 28px; max-width: 46ch; font-size: clamp(1.25rem, 1.05rem + .8vw, 1.6rem); line-height: 1.45; }
  .cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 10px; }
  .cards .cl { display: flex; flex-direction: column; justify-content: space-between; gap: 18px; height: 100%; min-height: 118px; padding: 14px 16px 16px; border-radius: 2px; background: var(--c); color: #f7f3eb; text-decoration: none; box-shadow: 0 1px 1px rgb(40 30 15 / .15), 0 14px 24px -18px rgb(40 30 15 / .6); transition: transform .15s, box-shadow .15s; }
  .cards .cl:hover { transform: translateY(-2px); box-shadow: 0 1px 1px rgb(40 30 15 / .15), 0 18px 28px -18px rgb(40 30 15 / .7); }
  .cards .tp { font-family: var(--font-grot); font-size: 12px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; opacity: .85; }
  .cards b { font-size: 23px; font-weight: 600; line-height: 1.15; text-wrap: balance; }
  .cards li { position: relative; }
  .cards li.open, .cards li:hover { z-index: 5; }
  .cards .cl { padding-right: 46px; }
  .inf { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 50%; background: rgb(255 255 255 / .14); color: #f7f3eb; cursor: pointer; }
  .inf:hover, .inf[aria-expanded='true'] { background: #f7f3eb; color: var(--c); }
  .pop { position: absolute; z-index: 6; top: calc(100% + 6px); left: 0; width: max(100%, 280px); padding: 14px 16px; border-radius: 2px; background: var(--ink); color: var(--paper); box-shadow: var(--shadow-pop); font-size: 15px; line-height: 1.5; }
  .pop p { margin: 0 0 8px; }
  .pop .lb { font-weight: 600; }
  .pop a { color: inherit; font-family: var(--font-grot); font-size: 14px; font-weight: 650; text-decoration: underline; text-underline-offset: 3px; }
  .pop a:hover { text-decoration-thickness: 2px; }
  .hist { padding-bottom: 72px; }
  .h3 { font-size: 15px; margin: 0 0 12px; }
  .hist ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 2px; max-width: 560px; }
  .hist a { display: flex; justify-content: space-between; gap: 16px; padding: 10px 12px; color: var(--ink); text-decoration: none; font-family: var(--font-grot); font-size: 14.5px; border-radius: 2px; }
  .hist a:hover, .hist a[aria-current] { background: var(--kraft-2); }
  .hist .hn { color: var(--muted); }
  .del { display: flex; flex-wrap: wrap; gap: 0 14px; align-items: center; font-family: var(--font-grot); font-size: 13.5px; color: var(--muted); margin-top: 12px; }
  .del button { background: none; border: 0; padding: 8px 0; color: var(--muted); font: inherit; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
  .del button:hover { color: var(--ink); }

  @media (max-width: 1000px) { .series { columns: 2; } }
  @media (max-width: 900px) {
    .in { padding-block: 36px 36px; }
    .stack { grid-template-columns: 1fr; gap: 28px; }
    .book { max-width: 360px; width: 100%; justify-self: center; scroll-margin-top: 16px; }
    .spine { height: 48px; padding: 0 12px; }
    .yr { display: none; }
    .nm { font-size: 17px; }
  }
  @media (max-width: 640px) {
    .series { columns: 1; }
    /* Phones: the name reads above a thin book whose length is still the agreement. */
    .pile { gap: 8px; }
    .pile li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 0 10px; }
    .spine { display: grid; grid-template-columns: auto auto minmax(0, 1fr); align-items: center; gap: 6px 8px; width: 100%; min-width: 0; height: auto; padding: 6px 8px; background: none; color: var(--ink); animation: none; }
    .spine::after { content: ''; grid-column: 1 / -1; height: 12px; width: calc(100% * var(--p) / var(--max, 100)); background: var(--c); border-radius: 2px; animation: grow .9s cubic-bezier(.16, 1, .3, 1) both; }
    .spine:hover { filter: none; }
    .spine:hover .nm { text-decoration: underline; text-underline-offset: 3px; }
    .spine[aria-pressed='true'] { background: var(--kraft-2); box-shadow: none; }
    .rk { opacity: 1; color: var(--muted); }
    .nm { white-space: normal; font-size: 17px; line-height: 1.2; }
    .pc { font-size: 21px; min-width: 2.9rem; text-align: right; padding-bottom: 4px; }
    .cg-all { columns: 1; }
    .th { width: 28px; height: 34px; }
    .tallies .who { min-width: 0; width: 100%; }
    .cards { grid-template-columns: minmax(0, 1fr); gap: 6px; }
    .cards .cl { min-height: 0; flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 58px 12px 14px; }
    .inf { top: 50%; transform: translateY(-50%); }
    .cards .tp { font-size: 11px; letter-spacing: .05em; }
    .cards b { font-size: 19px; text-align: right; }
    .cmp summary { flex-wrap: wrap; row-gap: 6px; }
    .tally { width: 100%; padding-left: 21px; }
  }
</style>
