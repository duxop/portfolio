'use client';

import { useEffect } from 'react';

// The work index's pick (ADR 0031). It changes only when the visitor asks: a click or a tap on a
// name, or the scroll. In the film each name has a step of the scroll: the film marks the names it
// has passed (data-on, from data-at), and scrolling into a step picks that step's name. A click on
// a name also takes the page to its step, so the next scroll goes on from there; the steps passed
// on the way don't pick.

/** Shows `project`'s name, screen and still in the work index; `instant` skips the swap's move. */
export function pickWork(project: string, instant = false) {
  const index = document.querySelector<HTMLElement>('.wi');
  if (!index) return;
  index.toggleAttribute('data-instant', instant);
  for (const el of document.querySelectorAll<HTMLElement>(
    '.wi [data-project], .hf-bg [data-project]',
  )) {
    const on = el.dataset.project === project;
    el.toggleAttribute('data-pick', on);
    el.querySelector(':scope > .wi-name')?.setAttribute('aria-pressed', String(on));
  }
}

/** Moves the work index's pick. Renders nothing. */
export function WorkPick() {
  useEffect(() => {
    const index = document.querySelector<HTMLElement>('.wi');
    if (!index) return;
    const names = [...index.querySelectorAll<HTMLElement>('li[data-project]')];
    const stepNow = () => names.filter((n) => n.hasAttribute('data-on')).pop();
    /** The project a click picked, while the page goes to its step. */
    let goal: string | null = null;

    const onStep = () => {
      const step = stepNow();
      if (goal) {
        if (step?.dataset.project === goal) goal = null;
        return;
      }
      if (step && !step.hasAttribute('data-pick')) pickWork(step.dataset.project!);
    };
    const onClick = (e: MouseEvent) => {
      const name = (e.target as Element)
        .closest('.wi-name')
        ?.closest<HTMLElement>('li[data-project]');
      if (!name) return;
      pickWork(name.dataset.project!);
      // Only in the film: with reduced motion the index is part of the page, with no steps.
      const film = index.closest<HTMLElement>('.film');
      const reduced = !matchMedia('(prefers-reduced-motion: no-preference)').matches;
      if (!film || !name.dataset.at || reduced || stepNow() === name) return;
      goal = name.dataset.project!;
      const top = film.getBoundingClientRect().top + scrollY;
      const range = film.offsetHeight - innerHeight;
      scrollTo({ top: top + Number(name.dataset.at) * range + 2, behavior: 'smooth' });
    };
    // The visitor scrolls on their own: the steps pick again.
    const drop = () => {
      goal = null;
    };
    const steps = new MutationObserver(onStep);
    for (const n of names) steps.observe(n, { attributeFilter: ['data-on'] });
    index.addEventListener('click', onClick);
    const inputs = ['wheel', 'touchstart', 'keydown'] as const;
    for (const t of inputs) addEventListener(t, drop, { passive: true });
    return () => {
      steps.disconnect();
      index.removeEventListener('click', onClick);
      for (const t of inputs) removeEventListener(t, drop);
    };
  }, []);

  return null;
}
