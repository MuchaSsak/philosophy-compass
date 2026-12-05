<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { loadProgress, saveProgress, clearProgress, pushHistory, encodeAnswers } from '../lib/storage';
  import type { Answers } from '../lib/scoring';
  import type { QuizQuestion, QuizBranch } from '../lib/view-types';

  interface Props {
    questions: QuizQuestion[];
    branches: QuizBranch[];
    resultsUrl: string;
    ui: Record<string, string>;
  }
  let { questions, branches, resultsUrl, ui }: Props = $props();

  const KEYS = 'ABCDEFGH';
  const branchOf = Object.fromEntries(branches.map((b) => [b.id, b]));
  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));

  let index = $state(0);
  let answers = $state<Answers>({});
  let pending = $state(false);
  let showAsks = $state(false);
  let openInfo = $state<string | null>(null);
  /** The option whose "Who holds this?" names are shown (inside its open info box). */
  let openWho = $state<string | null>(null);
  let resumed = $state(false);
  let confirmReset = $state(false);
  let heading: HTMLHeadingElement | undefined = $state();

  const q = $derived(questions[index]);
  const branch = $derived(branchOf[q.branch]);
  const answeredCount = $derived(questions.filter((x) => answers[x.id]).length);

  onMount(() => {
    const p = loadProgress();
    if (p && Object.keys(p.answers ?? {}).length) {
      answers = p.answers;
      index = Math.min(Math.max(0, p.index), questions.length - 1);
      resumed = true;
    }
  });

  function persist() {
    saveProgress({ answers: $state.snapshot(answers), index, updatedAt: Date.now() });
  }

  async function go(to: number) {
    index = to;
    showAsks = false;
    openInfo = null;
    openWho = null;
    confirmReset = false;
    persist();
    await tick();
    heading?.focus();
  }

  function finish() {
    const code = encodeAnswers($state.snapshot(answers), questions);
    pushHistory({ code, finishedAt: Date.now() });
    clearProgress();
    location.href = `${resultsUrl}#a=${code}`;
  }

  function choose(optionId: string) {
    if (pending) return;
    answers[q.id] = optionId;
    persist();
    pending = true;
    // Short pause so the pressed answer is seen before the next cover slides in.
    setTimeout(() => {
      pending = false;
      if (index < questions.length - 1) go(index + 1);
      else finish();
    }, 260);
  }

  function reset() {
    answers = {};
    resumed = false;
    clearProgress();
    go(0);
  }

  function onKey(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target as HTMLElement;
    if (el?.closest('input, textarea, select, [contenteditable]')) return;
    const k = e.key.toLowerCase();
    const byLetter = KEYS.toLowerCase().indexOf(k);
    const byDigit = /^[1-8]$/.test(k) ? Number(k) - 1 : -1;
    const i = byLetter >= 0 ? byLetter : byDigit;
    if (i >= 0 && i < q.options.length) { e.preventDefault(); choose(q.options[i].id); return; }
    if (k === 'n' || k === '0') { e.preventDefault(); choose('skip'); return; }
    if (e.key === 'ArrowLeft' && index > 0) { e.preventDefault(); go(index - 1); return; }
    if (e.key === 'ArrowRight' && answers[q.id] && index < questions.length - 1) { e.preventDefault(); go(index + 1); }
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="shelf wrap">
  <div
    class="spines"
    role="progressbar"
    aria-label={ui.progress}
    aria-valuemin="0"
    aria-valuemax={questions.length}
    aria-valuenow={answeredCount}
    aria-valuetext={fill(ui.of, { n: index + 1, total: questions.length })}
  >
    {#each questions as x, j (x.id)}
      <i
        class="spine"
        class:done={!!answers[x.id] && j !== index}
        class:skipped={answers[x.id] === 'skip' && j !== index}
        class:here={j === index}
        style:--c={branchOf[x.branch].color}
      ></i>
    {/each}
  </div>
  <div class="legend">
    <span>{fill(ui.series, { name: branch.name })}</span>
    <span>{fill(ui.of, { n: index + 1, total: questions.length })}</span>
  </div>
</div>

<section class="quiz wrap" aria-label={ui.quiz}>
  <div class="left">
    <div class="cover" style:--c={branch.color}>
      <div class="band caps top"><span>{branch.name}</span><span>{fill(ui.no, { n: index + 1 })}</span></div>
      <div class="mid">
        <h1 bind:this={heading} tabindex="-1">{q.text}</h1>
        {#if q.hint}<p>{q.hint}</p>{/if}
      </div>
      <div class="band bot" aria-hidden="true"></div>
    </div>

    {#if showAsks}
      <div class="asks" id="asks">
        <p>{q.explain}</p>
        <a class="link" href={q.more}>{ui.readMore}</a>
      </div>
    {/if}
  </div>

  <div class="right">
    <ul class="opts" style:--c={branch.color}>
      {#each q.options as o, k (o.id)}
        <li>
          <button class="opt" aria-pressed={answers[q.id] === o.id} onclick={() => choose(o.id)} disabled={pending && answers[q.id] !== o.id}>
            <span class="k" aria-hidden="true">{KEYS[k]}</span>
            <span class="tx"><b>{o.label}</b>{#if o.term}<small>{o.term}</small>{/if}</span>
          </button>
          {#if o.detail}
            <button
              class="info"
              aria-expanded={openInfo === o.id}
              aria-controls={`def-${o.id}`}
              aria-label={fill(ui.whatIs, { term: o.term ?? o.label })}
              onclick={() => { openInfo = openInfo === o.id ? null : o.id; openWho = null; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M12 11v6M12 7.5v.01" /></svg>
            </button>
            {#if openInfo === o.id}
              <div class="def" id={`def-${o.id}`}>
                <p>{o.detail}</p>
                {#if o.analogy}<p class="an">{o.analogy}</p>{/if}
                {#if o.who?.length}
                  <button
                    type="button"
                    class="who-t"
                    aria-expanded={openWho === o.id}
                    aria-controls={`who-${o.id}`}
                    onclick={() => (openWho = openWho === o.id ? null : o.id)}
                  >{ui.heldBy}<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
                  {#if openWho === o.id}<p class="who" id={`who-${o.id}`}>{o.who.join(', ')}</p>{/if}
                {/if}
              </div>
            {/if}
          {/if}
        </li>
      {/each}
      <li>
        <button class="skip" aria-pressed={answers[q.id] === 'skip'} onclick={() => choose('skip')} disabled={pending && answers[q.id] !== 'skip'}>{ui.notSure}</button>
      </li>
    </ul>

    <div class="row">
      <button onclick={() => go(index - 1)} disabled={index === 0}>{ui.previous}</button>
      <button aria-expanded={showAsks} aria-controls="asks" onclick={() => (showAsks = !showAsks)}>{ui.whatAsks}</button>
    </div>

    <p class="foot">
      {#if resumed}<span>{ui.resumed}</span>{/if}
      {#if answeredCount > 0}
        {#if confirmReset}
          <span>{ui.resetSure}</span>
          <button onclick={reset}>{ui.resetYes}</button>
          <button onclick={() => (confirmReset = false)}>{ui.resetNo}</button>
        {:else}
          <button onclick={() => (confirmReset = true)}>{ui.startOver}</button>
        {/if}
      {/if}
    </p>
  </div>
</section>

<style>
  .shelf { padding-top: 22px; }
  .spines { display: flex; align-items: flex-end; gap: 3px; height: 54px; border-bottom: 3px solid var(--ink); }
  .spine { flex: 1; height: 32px; background: var(--c); opacity: .26; border-radius: 1px 1px 0 0; transition: height .35s cubic-bezier(.16, 1, .3, 1), opacity .35s; }
  .spine.done { opacity: .9; height: 42px; }
  .spine.skipped { opacity: .5; height: 36px; }
  .spine.here { opacity: 1; height: 54px; box-shadow: 0 0 0 2px var(--kraft), 0 0 0 3px var(--ink); }
  :global(.dark) .spine:not(.done):not(.here):not(.skipped) { opacity: .42; }
  .legend { display: flex; justify-content: space-between; margin-top: 8px; font-family: var(--font-grot); font-size: 13px; color: var(--muted); font-variant-numeric: tabular-nums; }

  .quiz { padding-top: 30px; padding-bottom: 72px; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 48px; align-items: start; }
  .cover .top { display: flex; justify-content: space-between; gap: 12px; padding: 14px 22px; font-size: 14px; }
  .cover .mid { padding: 40px 30px 44px; min-height: 280px; display: flex; flex-direction: column; justify-content: center; }
  .cover h1 { margin: 0; font-weight: 500; font-size: clamp(1.85rem, 1.2rem + 2.4vw, 3.2rem); line-height: 1.1; letter-spacing: -.015em; outline: none; }
  .cover .mid p { margin: 18px 0 0; color: var(--muted); font-size: 17px; line-height: 1.55; max-width: 46ch; }
  .cover .bot { height: 14px; }

  .asks { margin-top: 14px; background: var(--paper); border: 1px solid var(--line); border-radius: 2px; padding: 16px 20px; font-size: 16px; line-height: 1.6; }
  .asks p { margin: 0 0 8px; }
  .asks a { font-family: var(--font-grot); font-size: 14.5px; font-weight: 600; }

  .opts { list-style: none; margin: 0; padding: 6px 0 0; display: flex; flex-direction: column; gap: 10px; }
  .opts li { position: relative; }
  .opt { width: 100%; text-align: left; display: flex; gap: 14px; background: var(--paper); border: 1px solid var(--line); border-radius: 2px; padding: 15px 52px 15px 18px; cursor: pointer; color: var(--ink); font: inherit; transition: border-color .15s, transform .15s, background-color .15s; }
  .opt:hover:not(:disabled) { border-color: var(--ink); transform: translateX(3px); }
  .opt:disabled { cursor: default; }
  .opt .k { font-family: var(--font-grot); font-weight: 700; font-size: 13px; color: var(--c); width: 16px; flex: none; padding-top: 3px; }
  :global(.dark) .opt .k { color: color-mix(in oklab, var(--c) 45%, var(--ink)); }
  .opt b { display: block; font-weight: 600; font-size: 17px; line-height: 1.32; }
  .opt small { display: block; margin-top: 4px; font-family: var(--font-grot); font-size: 13.5px; color: var(--muted); }
  .opt[aria-pressed='true'] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
  .opt[aria-pressed='true'] small, .opt[aria-pressed='true'] .k { color: color-mix(in oklab, var(--paper) 78%, transparent); }
  .info { position: absolute; right: 6px; top: 8px; width: 40px; height: 40px; display: grid; place-items: center; border: 0; background: none; color: var(--muted); border-radius: 2px; cursor: pointer; }
  .info:hover, .info[aria-expanded='true'] { color: var(--ink); background: var(--kraft-2); }
  .opt[aria-pressed='true'] + .info { color: var(--paper); background: none; }
  .def { margin: 4px 0 2px; padding: 12px 16px; background: var(--kraft-2); border-radius: 2px; font-size: 15px; line-height: 1.55; }
  .def p { margin: 0; }
  .def .an { margin-top: 6px; color: var(--muted); font-style: italic; }
  .who-t { display: inline-flex; align-items: center; gap: 5px; min-height: 36px; margin: 4px 0 -6px; padding: 0; border: 0; background: none; color: var(--muted); font-family: var(--font-grot); font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; text-underline-offset: 3px; cursor: pointer; }
  .who-t:hover, .who-t[aria-expanded='true'] { color: var(--ink); }
  .who-t:hover { text-decoration: underline; }
  .who-t svg { flex: none; transition: transform .15s; }
  .who-t[aria-expanded='true'] svg { transform: rotate(180deg); }
  .def .who { margin-top: 6px; }
  .skip { width: 100%; background: none; border: 1px dashed var(--muted); border-radius: 2px; padding: 13px; font-family: var(--font-grot); font-weight: 600; font-size: 15px; cursor: pointer; color: var(--ink); }
  .skip:hover:not(:disabled) { border-style: solid; }
  .skip[aria-pressed='true'] { background: var(--ink); color: var(--paper); border: 1px solid var(--ink); }

  .row { display: flex; justify-content: space-between; margin-top: 6px; font-family: var(--font-grot); font-size: 14px; }
  .row button, .foot button { background: none; border: 0; color: var(--muted); cursor: pointer; padding: 10px 0; font: inherit; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 4px; }
  .row button:hover:not(:disabled), .foot button:hover { color: var(--ink); text-decoration-color: currentColor; }
  .row button:disabled { opacity: .4; cursor: default; }
  .row button[aria-expanded='true'] { color: var(--ink); }
  .foot { display: flex; flex-wrap: wrap; gap: 0 14px; align-items: center; margin: 18px 0 0; font-family: var(--font-grot); font-size: 13.5px; color: var(--muted); min-height: 40px; }
  .foot button { padding: 8px 0; }

  @media (max-width: 900px) {
    .quiz { grid-template-columns: 1fr; gap: 18px; padding-top: 18px; }
    .cover .mid { min-height: 0; padding: 26px 20px 28px; }
    .cover .mid p { font-size: 16px; }
    .spines { gap: 2px; height: 46px; }
    .spine { height: 26px; } .spine.done { height: 34px; } .spine.skipped { height: 30px; } .spine.here { height: 46px; }
    .opt { padding: 14px 50px 14px 14px; gap: 10px; }
    .opt b { font-size: 16.5px; }
  }
  /* Phones: all answers and "Not sure" inside the first screen (390 x 844). */
  @media (max-width: 480px) {
    .shelf { padding-top: 14px; }
    .legend { margin-top: 6px; }
    .quiz { gap: 12px; padding-top: 12px; }
    .cover .top { padding: 10px 16px; font-size: 13px; }
    .cover .mid { padding: 18px 16px 18px; }
    .cover .mid p { margin-top: 10px; font-size: 15.5px; line-height: 1.5; }
    .cover .bot { height: 8px; }
    .opts { padding-top: 0; gap: 7px; }
    .opt { padding: 10px 46px 10px 12px; }
    .info { top: 4px; right: 3px; }
    .skip { padding: 11px; }
  }
</style>
