<script lang="ts">
  /**
   * A closable card that points to the sister quiz, with a live thumbnail of its home page.
   * The frame is sandboxed without same-origin rights: its scripts run (so the page draws itself) but in an
   * opaque origin, which cannot read or write cookies or localStorage.
   * Closing is remembered in localStorage under `storageKey`.
   */
  import { onMount } from 'svelte';

  interface Props {
    url: string;
    storageKey: string;
    title: string;
    text: string;
    cta: string;
    close: string;
    frameTitle: string;
  }
  let { url, storageKey, title, text, cta, close, frameTitle }: Props = $props();

  let open = $state(false);
  onMount(() => {
    let closed = false;
    try { closed = localStorage.getItem(storageKey) === '1'; } catch { /* storage blocked: show it */ }
    if (closed) return;
    const t = setTimeout(() => (open = true), 900);
    return () => clearTimeout(t);
  });
  function dismiss() {
    open = false;
    try { localStorage.setItem(storageKey, '1'); } catch { /* noop */ }
  }
</script>

{#if open}
  <aside class="sn" aria-labelledby="sn-h">
    <button class="x" type="button" onclick={dismiss} aria-label={close} title={close}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9m0-9-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
    </button>
    <a class="thumb" href={url} tabindex="-1" aria-hidden="true">
      <iframe src={url} title={frameTitle} loading="lazy" sandbox="allow-scripts" tabindex="-1" scrolling="no"></iframe>
    </a>
    <div class="bd">
      <h2 id="sn-h">{title}</h2>
      <p>{text}</p>
      <a class="go" href={url}>{cta}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
    </div>
  </aside>
{/if}

<style>
  .sn { position: fixed; z-index: 60; top: 84px; right: 24px; width: 340px; background: var(--paper); color: var(--ink); border-radius: 2px; overflow: hidden; box-shadow: 0 1px 2px rgb(0 0 0 / .12), 0 24px 48px -16px rgb(20 15 10 / .45); }
  @media (prefers-reduced-motion: no-preference) { .sn { animation: in .45s cubic-bezier(.16, 1, .3, 1) both; } }
  @keyframes in { from { opacity: 0; transform: translateY(-12px); } }
  .thumb { display: block; position: relative; height: 170px; overflow: hidden; background: var(--kraft-2); border-bottom: 1px solid var(--line); }
  /* The page is drawn at desktop size and shrunk to a thumbnail; it cannot be clicked into. */
  .thumb iframe { position: absolute; left: 0; top: 0; width: 960px; height: 640px; border: 0; transform: scale(.3541667); transform-origin: 0 0; pointer-events: none; }
  .bd { padding: 16px 18px 18px; }
  h2 { margin: 0 28px 0 0; font-size: 20px; font-weight: 600; line-height: 1.25; }
  p { margin: 8px 0 0; font-size: 15px; line-height: 1.5; }
  .go { display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; min-height: 42px; padding: 0 16px; border-radius: 2px; background: var(--ink); color: var(--paper); font-family: var(--font-grot); font-size: 14.5px; font-weight: 650; text-decoration: none; }
  .go:hover { filter: brightness(1.15); }
  .x { position: absolute; z-index: 2; top: 8px; right: 8px; display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 50%; background: var(--paper); color: var(--ink); cursor: pointer; box-shadow: 0 1px 4px rgb(0 0 0 / .2); }
  .x:hover { background: var(--ink); color: var(--paper); }
  /* Phones: a compact strip at the bottom, the thumbnail on the left, no body text. */
  @media (max-width: 640px) {
    .sn { top: auto; bottom: 10px; right: 10px; left: 10px; width: auto; display: grid; grid-template-columns: 92px minmax(0, 1fr); }
    .thumb { height: auto; min-height: 100%; border-bottom: 0; border-right: 1px solid var(--line); }
    .thumb iframe { width: 800px; height: 1000px; transform: scale(.115); }
    .bd { padding: 12px 44px 12px 14px; }
    h2 { margin: 0; font-size: 16.5px; }
    p { display: none; }
    .go { margin-top: 6px; min-height: 32px; padding: 0; background: none; color: var(--ink); font-size: 14px; text-decoration: underline; text-underline-offset: 3px; }
    .go:hover { filter: none; text-decoration-thickness: 2px; }
    /* Inline, so the arrow follows the last word when the label wraps. */
    .go { display: block; }
    .go svg { display: inline; margin-left: 4px; vertical-align: -3px; }
    .x { top: 6px; right: 6px; width: 32px; height: 32px; }
  }
</style>
