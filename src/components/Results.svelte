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
    ui: Record<string, string>;
  }
  let { lang, thinkers, questions, branches, quizUrl, methodUrl, surveyUrl, ui }: Props = $props();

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
    history = [];
    confirmDelete = false;
  }

  const optLabel = (q: ResultQuestion, id: string) => {
    const o = q.options.find((x) => x.id === id);
    return o ? o.term ?? o.label : '';
  };
  const theirView = (q: ResultQuestion, t: ResultThinker) => strongest(t.stances[q.id]).map((o) => optLabel(q, o)).join(' / ');
  const verdict = (s: number) => (s >= 0.99 ? 'agree' : s >= 0.4 ? 'partly' : 'differ');

  // Compass: -1..1 on both axes → SVG 0..400 (y up), with room for the axis labels inside the frame.
  const X = (v: number) => 200 + v * 165;
  const Y = (v: number) => 200 - v * 165;
  /** Name labels for the top five and "You", nudged down when they would overlap. */
  const labels = $derived.by(() => {
    const items = [
      { id: 'me', name: ui.you, x: X(me.x), y: Y(me.y), me: true },
      ...dots.filter((d) => topIds.has(d.t.id)).map((d) => ({ id: d.t.id, name: d.t.short, x: X(d.x), y: Y(d.y), me: false })),
    ];
    const placed: { x: number; y: number; w: number; id: string; name: string; me: boolean; right: boolean }[] = [];
    for (const it of items) {
      const w = it.name.length * 7 + 6;
      const right = it.x + 12 + w < 394;
      let ly = it.y;
      const lx = right ? it.x + 12 : it.x - 12 - w;
      for (let n = 0; n < 8 && placed.some((p) => Math.abs(p.y - ly) < 15 && lx < p.x + p.w && lx + w > p.x); n++) ly += 15;
      placed.push({ ...it, x: lx, y: ly, w, right });
    }
    return placed;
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
            <a class="band bot" href={t.url}>{ui.profile}<span aria-hidden="true"> →</span></a>
          </article>
        {/if}

        <div>
          <ol class="pile" aria-label={ui.pileLabel}>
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
                  <td class="v {v}"><span aria-hidden="true">{v === 'agree' ? '●' : v === 'partly' ? '◐' : '○'}</span><span class="sr">{ui[v]}</span></td>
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
                    <span class="pp">{fill(ui.ppLine, { pct: pctFmt.format(q.pp[a].pct), label: q.pp[a].label })}</span>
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
        <li><i class="me" aria-hidden="true"></i>{ui.you}</li>
        <li><i class="top" aria-hidden="true"></i>{ui.topFive}</li>
        <li><i class="other" aria-hidden="true"></i>{ui.others}</li>
      </ul>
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
      {#each dots.filter((d) => topIds.has(d.t.id)) as d (d.t.id)}
        <circle cx={X(d.x)} cy={Y(d.y)} r="6" fill={d.t.color} class="top"><title>{d.t.name}</title></circle>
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
  .book .bot { display: flex; align-items: center; justify-content: center; height: 58px; font-family: var(--font-grot); font-size: 14px; font-weight: 650; letter-spacing: .02em; text-decoration: none; }
  .book .bot:hover { filter: brightness(1.1); }

  .pile { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
  .pile li { display: flex; align-items: center; gap: 14px; }
  .spine { display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 16px; width: calc((100% - 5.5rem) * var(--p) / 100); min-width: max-content; background: var(--c); color: #f7f3eb; border: 0; border-radius: 2px; cursor: pointer; text-align: left; font: inherit; animation: slide .9s cubic-bezier(.16, 1, .3, 1) both; }
  .spine:hover { filter: brightness(1.1); }
  .spine[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--paper), 0 0 0 4px var(--ink); }
  @keyframes slide { from { width: 0; min-width: 0; } }
  .rk { font-family: var(--font-grot); font-size: 12px; font-weight: 700; opacity: .75; width: 1.3em; font-variant-numeric: tabular-nums; }
  .nm { font-family: var(--font-grot); font-weight: 700; font-stretch: 88%; font-size: 18.5px; white-space: nowrap; }
  .yr { margin-left: auto; padding-left: 10px; font-family: var(--font-grot); font-size: 13px; opacity: .85; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .pc { flex: none; font-size: 25px; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1; min-width: 3.4rem; }
  .pc small { font-size: .6em; font-weight: 500; color: var(--muted); margin-left: 1px; }
  .more { margin-top: 12px; background: none; border: 0; padding: 10px 0; font-family: var(--font-grot); font-size: 14.5px; font-weight: 600; color: var(--ink); cursor: pointer; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--line); }

  .cmp { margin-top: 30px; border-top: 1px solid var(--line); }
  .cmp summary { cursor: pointer; padding: 16px 0; font-family: var(--font-grot); font-weight: 650; font-size: 15.5px; }
  .cmp table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.4; }
  .cmp th, .cmp td { text-align: left; vertical-align: top; padding: 10px 12px 10px 0; border-top: 1px solid var(--line); }
  .cmp thead th { font-family: var(--font-grot); font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); border-top: 0; }
  .cmp tbody th { font-weight: 500; width: 40%; }
  .cmp tbody th a { color: inherit; text-decoration: none; }
  .cmp tbody th a:hover { text-decoration: underline; text-underline-offset: 3px; }
  .cmp .v { width: 2rem; font-size: 18px; text-align: center; }
  .v.agree { color: var(--ink); } .v.partly { color: var(--muted); } .v.differ { color: var(--muted); }

  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 14px; margin-top: 34px; }
  .method { font-family: var(--font-grot); font-size: 14.5px; margin-left: 6px; }

  .block { padding-block: 64px 8px; }
  .h2 { font-size: clamp(1.9rem, 1.3rem + 2.2vw, 3rem); margin: 0; }
  .note { margin: 10px 0 26px; color: var(--muted); font-size: 15.5px; line-height: 1.55; max-width: 70ch; }
  .note a { color: var(--ink); }
  .series { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; align-items: start; }
  .box { background: var(--paper); border-radius: 2px; overflow: hidden; box-shadow: 0 1px 1px rgb(40 30 15 / .12); }
  .box h3 { margin: 0; padding: 9px 16px; font-size: 12.5px; letter-spacing: .07em; }
  .box ul { list-style: none; margin: 0; padding: 4px 16px 10px; }
  .box li { padding: 11px 0; border-top: 1px solid var(--line); }
  .box li:first-child { border-top: 0; }
  .box .q { display: block; font-size: 13.5px; line-height: 1.4; color: var(--muted); text-decoration: none; }
  .box .q:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
  .box b { display: block; margin-top: 4px; font-size: 16.5px; font-weight: 600; line-height: 1.3; }
  .box b.skip { font-weight: 500; color: var(--muted); font-style: italic; }
  .box .pp { display: block; margin-top: 3px; font-family: var(--font-grot); font-size: 13px; color: var(--muted); }

  .compass { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 40px; align-items: center; }
  .compass svg { width: 100%; height: auto; max-width: 560px; justify-self: center; overflow: visible; }
  .frame { fill: var(--paper); stroke: var(--line); }
  .axis { stroke: var(--line); stroke-dasharray: 3 4; }
  .ax { font-family: var(--font-grot); font-size: 11.5px; fill: var(--muted); }
  .lbl { font-family: var(--font-grot); font-size: 12.5px; font-weight: 700; fill: var(--ink); paint-order: stroke; stroke: var(--paper); stroke-width: 3px; }
  .compass circle.other { fill: var(--muted); opacity: .35; }
  .compass circle.top { stroke: var(--paper); stroke-width: 2; }
  .compass circle.me { fill: var(--ink); stroke: var(--paper); stroke-width: 3; }
  .me-l { font-size: 13.5px; }
  .legend { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px 20px; font-family: var(--font-grot); font-size: 14px; color: var(--muted); }
  .legend li { display: flex; align-items: center; gap: 8px; }
  .legend i { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  .legend .me { background: var(--ink); } .legend .top { background: #3f6d9a; } .legend .other { background: var(--muted); opacity: .4; }

  .hist { padding-bottom: 72px; }
  .h3 { font-size: 15px; margin: 0 0 12px; }
  .hist ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 2px; max-width: 560px; }
  .hist a { display: flex; justify-content: space-between; gap: 16px; padding: 10px 12px; color: var(--ink); text-decoration: none; font-family: var(--font-grot); font-size: 14.5px; border-radius: 2px; }
  .hist a:hover, .hist a[aria-current] { background: var(--kraft-2); }
  .hist .hn { color: var(--muted); }
  .del { display: flex; flex-wrap: wrap; gap: 0 14px; align-items: center; font-family: var(--font-grot); font-size: 13.5px; color: var(--muted); margin-top: 12px; }
  .del button { background: none; border: 0; padding: 8px 0; color: var(--muted); font: inherit; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
  .del button:hover { color: var(--ink); }

  @media (max-width: 1000px) { .series { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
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
    .series { grid-template-columns: 1fr; }
    .cmp table, .cmp tbody, .cmp tr { display: block; }
    .cmp thead { display: none; }
    .cmp tr { display: grid; grid-template-columns: 1fr 1fr 2rem; gap: 2px 12px; padding: 10px 0; border-top: 1px solid var(--line); }
    .cmp th, .cmp td { border: 0; padding: 0; }
    .cmp tbody th { grid-column: 1 / -1; color: var(--muted); font-size: 14px; }
    .cmp td[data-l]::before { content: attr(data-l); display: block; font-family: var(--font-grot); font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); }
  }
</style>
