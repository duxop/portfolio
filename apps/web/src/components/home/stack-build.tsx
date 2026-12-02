'use client';

import { useLayoutEffect } from 'react';

// The stack becomes the app (ADR 0035): each tool's card flies into the first project's laptop and
// lands on a part of its screen, and the part shows as the card lands. The cards and their times
// are in the home film; this finds the parts, gives each part the time it shows, and tells each
// card where its part is. It runs before the film reads its time windows.

/** The parts of the Crusher ERP screen the cards land on, in the order they show. */
const PARTS =
  '.cr-side, .cr-top > span, .cr-head > span, .cr-metric, .cr-search, .cr-mix, .cr-card';

/** Lands the home film's tool cards on the work index's first screen. Renders nothing. */
export function StackBuild() {
  useLayoutEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const board = document.querySelector<HTMLElement>('.hf-board');
    const parts = [
      ...document.querySelectorAll<HTMLElement>(`.hf-works .wi-shot:first-child :is(${PARTS})`),
    ];
    if (!board || parts.length === 0) return;
    const cards = [...board.querySelectorAll<HTMLElement>('.hf-tile[data-rank]')]
      .map((node) => ({ node, rank: Number(node.dataset.rank) }))
      .sort((a, b) => a.rank - b.rank)
      .map(({ node, rank }) => ({ node, part: parts[Math.round(rank * (parts.length - 1))]! }));
    // A part shows when the first of its cards lands.
    for (const { node, part } of cards) part.dataset.tl ??= `--part ${node.dataset.reveal}`;

    const place = () => {
      const o = board.getBoundingClientRect();
      for (const { node, part } of cards) {
        const r = part.getBoundingClientRect();
        node.style.setProperty('--tx', `${r.left - o.left + r.width / 2}px`);
        node.style.setProperty('--ty', `${r.top - o.top + r.height / 2}px`);
        node.style.setProperty('--tw', `${r.width}px`);
        node.style.setProperty('--th', `${r.height}px`);
      }
    };
    // ponytail: measured with transforms; a hovered laptop (2.5% larger) skews it until the next resize.
    const sizes = new ResizeObserver(place);
    sizes.observe(board);
    sizes.observe(parts[0]!.closest('.wb-ui')!);
    return () => sizes.disconnect();
  }, []);

  return null;
}
