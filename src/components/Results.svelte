<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { rankAll, strongest, compassFromAnswers, compassFor, type Answers, type MatchResult } from '../lib/scoring';
  import { decodeAnswers, encodeAnswers, loadHistory, latestResult, clearHistory, clearProgress, type HistoryEntry } from '../lib/storage';
  import type { ResultThinker, ResultQuestion, QuizBranch } from '../lib/view-types';
  import type { Question } from '../data/questions';

  interface Props {
    lang: string;
    thinkers: ResultThinker[];
    questions: ResultQuestion[];
    branches: QuizBranch[];
    quizUrl: string;
    methodUrl: string;
    surveyUrl: string;
    pubSources: { label: string; url: string }[];
    ui: Record<string, string>;
  }
  let { lang, thinkers, questions, branches, quizUrl, methodUrl, surveyUrl, pubSources, ui }: Props = $props();

  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
  const pctFmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  const dateFmt = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' });
  const byId = Object.fromEntries(thinkers.map((t) => [t.id, t]));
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
  const dots = $derived(thinkers.map((t) => ({ t, ...compassFor(t, qs) })));
  const topIds = $derived(new Set(ranking.slice(0, 5).map((r) => r.id)));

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

  async function share() {
    const link = `${location.origin}${location.pathname}#a=${code}`;
    try {
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      // Clipboard blocked: the address bar already holds the share link.
      copyFailed = true;
    }
    setTimeout(() => { copied = false; copyFailed = false; }, 3500);
  }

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

  // Compass: -1..1 on both axes → SVG 0..400 (y up), with room for the axis labels inside the frame.
  const X = (v: number) => 200 + v * 165;
  const Y = (v: number) => 200 - v * 165;
  /** The top five in SVG units, nudged apart (and off "You") where their numbered rings would cover each other. */
  const topDots = $derived.by(() => {
    const placed: { x: number; y: number }[] = [{ x: X(me.x), y: Y(me.y) }];
    return ranking.slice(0, 5).map((r, i) => {
      const d = dots.find((x) => x.t.id === r.id)!;
      let x = X(d.x);
      let y = Y(d.y);
      for (let n = 0; n < 12; n++) {
        const near = placed.find((o) => Math.hypot(o.x - x, o.y - y) < 19);
        if (!near) break;
        const dx = x - near.x || 1;
        const dy = y - near.y;
        const len = Math.hypot(dx, dy) || 1;
        x += (dx / len) * 6;
        y += (dy / len) * 6;
      }
      placed.push({ x, y });
      return { t: d.t, rank: i + 1, x, y };
    });
  });
  let fontsReady = $state(false);
  $effect(() => { document.fonts?.ready.then(() => (fontsReady = true)); });
  let ctx: CanvasRenderingContext2D | null = null;
  /** Rendered text width in SVG units (the viewBox is drawn at roughly 1:1). */
  function textW(s: string, size: number, weight = 700) {
    ctx ??= typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
    if (!ctx) return s.length * size * 0.56;
    ctx.font = `${weight} ${size}px "Archivo Variable", "Archivo", sans-serif`;
    return ctx.measureText(s).width;
  }
  type Box = { x: number; y: number; w: number; h: number };
  /** The "You" label: the first free spot around your dot, with a leader line when it had to move away. The top five carry their pile rank instead, named in the legend. */
  const labels = $derived.by(() => {
    void fontsReady;
    const items = [
      { id: 'me', name: ui.you, x: X(me.x), y: Y(me.y), me: true },
    ];
    const marks = [...items, ...topDots].map((it) => ({ x: it.x, y: it.y, r: 11 }));
    // The axis captions are obstacles too.
    const boxes: Box[] = [
      { x: 204, y: 6, w: textW(ui.axTop, 11.5, 400) + 6, h: 16 },
      { x: 204, y: 378, w: textW(ui.axBottom, 11.5, 400) + 6, h: 16 },
      { x: 4, y: 170, w: Math.max(textW(ui.axLeft1, 11.5, 400), textW(ui.axLeft2, 11.5, 400)) + 8, h: 30 },
      { x: 396 - Math.max(textW(ui.axRight1, 11.5, 400), textW(ui.axRight2, 11.5, 400)) - 8, y: 170, w: 400, h: 30 },
    ];
    const hits = (b: Box) =>
      marks.some((m) => m.x + m.r > b.x && m.x - m.r < b.x + b.w && m.y + m.r > b.y && m.y - m.r < b.y + b.h) ||
      boxes.some((o) => o.x < b.x + b.w && b.x < o.x + o.w && o.y < b.y + b.h && b.y < o.y + o.h);
    const inside = (b: Box) => b.x >= 4 && b.x + b.w <= 396 && b.y >= 4 && b.y + b.h <= 396;
    return items.map((it) => {
      const w = textW(it.name, it.me ? 13.5 : 12.5) + 4;
      const h = 15;
      const gap = 13;
      const cands: Box[] = [
        { x: it.x + gap, y: it.y - h / 2, w, h },
        { x: it.x - gap - w, y: it.y - h / 2, w, h },
        { x: it.x - w / 2, y: it.y - gap - h, w, h },
        { x: it.x - w / 2, y: it.y + gap, w, h },
      ];
      for (const dy of [18, -18, 34, -34, 50, -50]) cands.push({ x: it.x + gap, y: it.y + dy - h / 2, w, h }, { x: it.x - gap - w, y: it.y + dy - h / 2, w, h });
      const b = cands.find((c) => inside(c) && !hits(c)) ?? cands[0];
      boxes.push(b);
      const cx = Math.max(b.x, Math.min(it.x, b.x + b.w));
      const cy = Math.max(b.y, Math.min(it.y, b.y + b.h));
      const dist = Math.hypot(cx - it.x, cy - it.y);
      const lead = dist > 17 ? { x1: it.x + ((cx - it.x) / dist) * 10, y1: it.y + ((cy - it.y) / dist) * 10, x2: cx, y2: cy } : null;
      return { id: it.id, name: it.name, me: it.me, x: b.x + 2, y: b.y + h / 2, lead };
    });
  });
</script>

{#if !ready}
  <div class="wrap loading" aria-busy="true"></div>
{:else if !answers || answeredCount === 0}
  <section class="wrap empty">
    <h1 class="display">{ui.emptyTitle}</h1>
    <p>{ui.emptyText}</p>
    <a class="btn btn-primary" href={quizUrl}>{ui.start}</a>
  </section>
{:else}
  <section class="res">
    <div class="wrap in">
      <h1 class="display">{ui.title}</h1>
      <p class="sub">{fill(ui.sub, { n: answeredCount, total: questions.length })}</p>

      <div class="stack">
        {#if current}
          {@const t = byId[current.id]}
          <article class="book" bind:this={book} style:--c={t.color} aria-live="polite">
            <div class="band caps top"><span>{t.era}</span><span>{fill(ui.no, { n: currentRank })}</span></div>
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
          <summary>{fill(ui.compare, { name: t.short })}</summary>
          <table>
            <thead><tr><th scope="col">{ui.question}</th><th scope="col">{ui.you}</th><th scope="col">{t.short}</th><th scope="col"><span class="sr">{ui.match}</span></th></tr></thead>
            <tbody>
              {#each current.breakdown as b (b.questionId)}
                {@const q = questions.find((x) => x.id === b.questionId)!}
                {@const v = verdict(b.score)}
                <tr>
                  <th scope="row"><a href={q.more}>{q.text}</a></th>
                  <td data-l={ui.you}>{optLabel(q, b.answer)}</td>
                  <td data-l={t.short}>{theirView(q, t)}</td>
                  <td class="v {v}"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill={v === 'agree' ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="1.5" />{#if v === 'partly'}<path d="M8 2a6 6 0 0 1 0 12z" fill="currentColor" />{/if}</svg><span class="sr">{ui[v]}</span></td>
                </tr>
              {/each}
            </tbody>
          </table>
        </details>
      {/if}

      <div class="actions">
        <button class="btn btn-primary" onclick={share}>{copied ? ui.copied : copyFailed ? ui.copyFail : ui.share}</button>
        <a class="btn btn-ghost" href={quizUrl}>{ui.retake}</a>
        <a class="link method" href={methodUrl}>{ui.method}</a>
      </div>
      <p class="sr" aria-live="polite">{copied ? ui.copied : copyFailed ? ui.copyFail : ''}</p>
    </div>
  </section>

  <section class="wrap block" aria-labelledby="by-series">
    <h2 id="by-series" class="display h2">{ui.bySeries}</h2>
    <p class="note">{ui.ppNote} <a class="link" href={surveyUrl}>{ui.ppMore}</a></p>
    {#if ppSides.total}
      <p class="sides">
        <span class="lead">{fill(ui.sidesLead, { n: String(ppSides.total) })}</span>
        <span class="side majority">{ui.sideMajority}: <b>{ppSides.majority}</b></span>
        <span class="side plurality">{ui.sidePlurality}: <b>{ppSides.plurality}</b></span>
        <span class="side minority">{ui.sideMinority}: <b>{ppSides.minority}</b></span>
      </p>
    {/if}
    {#if pubSides.total}
      <p class="sides">
        <span class="lead">{fill(ui.pubLead, { n: String(pubSides.total) })}</span>
        <span class="side majority">{ui.sideMajority}: <b>{pubSides.majority}</b></span>
        {#if pubSides.plurality}<span class="side plurality">{ui.sidePlurality}: <b>{pubSides.plurality}</b></span>{/if}
        <span class="side minority">{ui.sideMinority}: <b>{pubSides.minority}</b></span>
      </p>
      <p class="note src">{ui.pubNote} {#each pubSources as s, i (s.url)}<a class="link" href={s.url} rel="noopener" target="_blank">{s.label}</a>{i < pubSources.length - 1 ? '; ' : '.'} {/each}</p>
    {/if}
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
                  <b>{optLabel(q, a)}</b>
                  {#if q.pp?.[a]}
                    {@const sd = sideOf(q.pp, a)}
                    <span class="pp">{fill(ui.ppLine, { pct: pctFmt.format(q.pp[a].pct), label: q.pp[a].label })}{#if sd} <i class="side {sd}">{sideName(sd)}</i>{/if}</span>
                  {/if}
                  {@const pf = pubFor(q.pub, a)}
                  {#if pf && q.pub}
                    <span class="pp pub">{fill(ui.pubLine, { pct: pctFmt.format(pf.pct), who: q.pub.who, label: pf.label })}{#if pf.side} <i class="side {pf.side}">{sideName(pf.side)}</i>{/if}</span>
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
  </section>

  <section class="wrap block compass" aria-labelledby="compass-h">
    <div>
      <h2 id="compass-h" class="display h2">{ui.compass}</h2>
      <p class="note">{ui.compassNote}</p>
      <ul class="legend">
        <li><svg class="sw" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" class="me" /></svg>{ui.you}</li>
        <li><svg class="sw" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4.5" class="other" /></svg>{ui.others}</li>
      </ul>
      <h3 class="caps top5-h">{ui.topFive}</h3>
      <ol class="legend top5">
        {#each topDots as d (d.t.id)}
          <li><svg class="sw" viewBox="0 0 20 20" aria-hidden="true"><g class="top"><circle cx="10" cy="10" r="8.5" /><text x="10" y="10" text-anchor="middle" dominant-baseline="central">{d.rank}</text></g></svg>{d.t.short}</li>
        {/each}
      </ol>
    </div>
    <svg viewBox="0 0 400 400" role="img" aria-labelledby="compass-h compass-desc">
      <desc id="compass-desc">{fill(ui.compassDesc, { x: Math.round(me.x * 100), y: Math.round(me.y * 100) })}</desc>
      <rect x="1" y="1" width="398" height="398" class="frame" />
      <line x1="200" y1="1" x2="200" y2="399" class="axis" />
      <line x1="1" y1="200" x2="399" y2="200" class="axis" />
      <text x="208" y="18" class="ax">{ui.axTop}</text>
      <text x="208" y="390" class="ax">{ui.axBottom}</text>
      <text x="8" y="182" class="ax"><tspan x="8">{ui.axLeft1}</tspan><tspan x="8" dy="13">{ui.axLeft2}</tspan></text>
      <text x="392" y="182" class="ax" text-anchor="end"><tspan x="392">{ui.axRight1}</tspan><tspan x="392" dy="13">{ui.axRight2}</tspan></text>
      {#each dots.filter((d) => !topIds.has(d.t.id)) as d (d.t.id)}
        <circle cx={X(d.x)} cy={Y(d.y)} r="4" class="other"><title>{d.t.name}</title></circle>
      {/each}
      {#each labels as l (l.id)}
        {#if l.lead}<line x1={l.lead.x1} y1={l.lead.y1} x2={l.lead.x2} y2={l.lead.y2} class="lead" />{/if}
      {/each}
      {#each topDots.slice().reverse() as d (d.t.id)}
        <g class="top"><title>{d.t.name}</title><circle cx={d.x} cy={d.y} r="9" /><text x={d.x} y={d.y} text-anchor="middle" dominant-baseline="central">{d.rank}</text></g>
      {/each}
      <circle cx={X(me.x)} cy={Y(me.y)} r="8" class="me" />
      {#each labels as l (l.id)}
        <text x={l.x} y={l.y} class="lbl" class:me-l={l.me} dominant-baseline="middle">{l.name}</text>
      {/each}
    </svg>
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
  .book .mid { background: var(--paper); padding: 30px 22px 26px; text-align: center; }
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
  .cmp table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.4; }
  .cmp th, .cmp td { text-align: left; vertical-align: top; padding: 10px 12px 10px 0; border-top: 1px solid var(--line); }
  .cmp thead th { font-family: var(--font-grot); font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); border-top: 0; }
  .cmp tbody th { font-weight: 500; width: 40%; }
  .cmp tbody th a { color: inherit; text-decoration: none; }
  .cmp tbody th a:hover { text-decoration: underline; text-underline-offset: 3px; }
  .cmp .v { width: 2rem; text-align: center; }
  .cmp .v svg { display: inline-block; vertical-align: -3px; }
  .v.agree { color: var(--ink); } .v.partly { color: var(--muted); } .v.differ { color: var(--muted); }

  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 14px; margin-top: 34px; }
  .method { font-family: var(--font-grot); font-size: 14.5px; margin-left: 6px; }

  .block { padding-block: 64px 8px; }
  .h2 { font-size: clamp(1.9rem, 1.3rem + 2.2vw, 3rem); margin: 0; }
  .note { margin: 10px 0 26px; color: var(--muted); font-size: 15.5px; line-height: 1.55; max-width: 70ch; }
  .note a { color: var(--ink); }
  .series { columns: 3; column-gap: 14px; }
  .box { background: var(--paper); border-radius: 2px; overflow: hidden; box-shadow: 0 1px 1px rgb(40 30 15 / .12); break-inside: avoid; margin-bottom: 14px; }
  .box h3 { margin: 0; padding: 9px 16px; font-size: 12.5px; letter-spacing: .07em; }
  .box ul { list-style: none; margin: 0; padding: 4px 16px 10px; }
  .box li { padding: 11px 0; border-top: 1px solid var(--line); }
  .box li:first-child { border-top: 0; }
  .box .q { display: block; font-size: 13.5px; line-height: 1.4; color: var(--muted); text-decoration: none; }
  .box .q:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
  .box b { display: block; margin-top: 4px; font-size: 16.5px; font-weight: 600; line-height: 1.3; }
  .box b.skip { font-weight: 500; color: var(--muted); font-style: italic; }
  .box .pp { display: block; margin-top: 3px; font-family: var(--font-grot); font-size: 13px; color: var(--muted); }
  .sides { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; margin: -12px 0 22px; font-family: var(--font-grot); font-size: 14.5px; }
  .sides .lead { color: var(--muted); }
  .side { display: inline-block; padding: 2px 8px; border-radius: 2px; font-style: normal; white-space: nowrap; }
  .box .side { margin-left: 4px; padding: 0 6px; font-size: 12px; }
  .side.majority { background: var(--blue); color: var(--paper); }
  .side.plurality { background: color-mix(in srgb, var(--blue) 18%, transparent); color: var(--ink); }
  .side.minority { border: 1px solid var(--line); color: var(--ink); }
  .sides .side b { font-weight: 700; }
  .note.src { margin: -12px 0 22px; font-size: 13.5px; }
  .box .pp.pub { margin-top: 2px; }

  .compass { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 40px; align-items: center; }
  .compass svg { width: 100%; height: auto; max-width: 560px; justify-self: center; overflow: visible; }
  .frame { fill: var(--paper); stroke: var(--line); }
  .axis { stroke: var(--line); stroke-dasharray: 3 4; }
  .ax { font-family: var(--font-grot); font-size: 11.5px; fill: var(--muted); }
  .lbl { font-family: var(--font-grot); font-size: 12.5px; font-weight: 700; fill: var(--ink); paint-order: stroke; stroke: var(--paper); stroke-width: 3px; }
  .lead { stroke: var(--muted); stroke-width: 1; }
  .compass circle.other { fill: var(--muted); opacity: .35; }
  .compass .top circle { fill: var(--paper); stroke: var(--ink); stroke-width: 1.5; }
  .compass .top text { font-family: var(--font-grot); font-size: 10.5px; font-weight: 700; fill: var(--ink); }
  .compass circle.me { fill: var(--ink); stroke: var(--paper); stroke-width: 3; }
  .me-l { font-size: 13.5px; }
  .legend { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px 20px; font-family: var(--font-grot); font-size: 14px; color: var(--muted); }
  .legend li { display: flex; align-items: center; gap: 8px; }
  .legend .sw { width: 20px; height: 20px; flex: none; overflow: visible; }
  .legend .sw .me { stroke-width: 0; }
  .top5-h { margin: 20px 0 10px; font-size: 12.5px; color: var(--muted); }
  .top5 { color: var(--ink); font-weight: 600; }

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
    .compass { grid-template-columns: 1fr; gap: 20px; }
    .cmp tbody th { width: auto; }
  }
  @media (max-width: 640px) {
    .series { columns: 1; }
    /* Phones: the name reads above a thin book whose length is still the agreement. */
    .pile { gap: 8px; }
    .pile li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end; gap: 0 10px; }
    .spine { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; gap: 6px 8px; width: 100%; min-width: 0; height: auto; padding: 6px 8px; background: none; color: var(--ink); animation: none; }
    .spine::after { content: ''; grid-column: 1 / -1; height: 12px; width: calc(100% * var(--p) / var(--max, 100)); background: var(--c); border-radius: 2px; animation: grow .9s cubic-bezier(.16, 1, .3, 1) both; }
    .spine:hover { filter: none; }
    .spine:hover .nm { text-decoration: underline; text-underline-offset: 3px; }
    .spine[aria-pressed='true'] { background: var(--kraft-2); box-shadow: none; }
    .rk { opacity: 1; color: var(--muted); }
    .nm { white-space: normal; font-size: 17px; line-height: 1.2; }
    .pc { font-size: 21px; min-width: 2.9rem; text-align: right; padding-bottom: 4px; }
    .cmp table, .cmp tbody, .cmp tr { display: block; }
    .cmp thead { display: none; }
    .cmp tr { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 2rem; gap: 2px 12px; padding: 10px 0; border-top: 1px solid var(--line); }
    .cmp td { overflow-wrap: break-word; hyphens: auto; }
    .cmp th, .cmp td { border: 0; padding: 0; }
    .cmp tbody th { grid-column: 1 / -1; color: var(--muted); font-size: 14px; }
    .cmp td[data-l]::before { content: attr(data-l); display: block; font-family: var(--font-grot); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); }
  }
</style>
