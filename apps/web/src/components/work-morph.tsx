'use client';

import { useEffect } from 'react';

// The work bar's capsule grows into the film's work boxes when they come up, and the boxes shrink
// back into it when they leave (ADR 0022). Each box gets a glass shape like the capsule, which
// flies between the capsule and the box; the box itself flies the same path inside it, scaled to
// fit, so its screen grows (or shrinks) with the shape and shows from halfway. The glass fades as
// the screen takes over, so the screen is sharp before it lands.
//
// The boxes are up while the film's work is on (data-on on .hf-works, from 30.4 s; it scrubs both
// ways) and at least a third of their row is on screen. While they are, <html> has data-boxes; the
// CSS hides the capsule and shows the row. data-morph says this is running: without it the boxes
// show as the film fades them in. With reduced motion the two swap without moving. The boxes come
// up only once the visitor's scroll stops there: a page that scrolls past them (to Contact, say)
// leaves the capsule as it is. Autoplay's own scrolling doesn't count, so they come up on time.
//
// On the way back the page is often scrolling (the visitor scrolls on below the film), so copies
// of the boxes, fixed to the screen, shrink into the capsule; the real row hides at once.

const MOVE_MS = 750;
const FADE_MS = 250;
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
/** Up already when the page opens (a reload, the Back button): no flight, it would clash. */
const SETTLE_MS = 800;
/** The page counts as stopped when it has not scrolled for this long. */
const STILL_MS = 200;

type Box = { left: number; top: number; width: number; height: number };

const frame = (b: Box, radius: number) => ({
  left: `${b.left}px`,
  top: `${b.top}px`,
  width: `${b.width}px`,
  height: `${b.height}px`,
  borderRadius: `${radius}px`,
});

/** The transform that puts box `b` inside capsule `c`, centred and scaled to fit. */
const into = (b: Box, c: Box) => {
  const dx = c.left + c.width / 2 - (b.left + b.width / 2);
  const dy = c.top + c.height / 2 - (b.top + b.height / 2);
  const s = Math.min(c.width / b.width, c.height / b.height);
  return `translate(${dx}px, ${dy}px) scale(${s})`;
};

/** Moves the work between the bar's capsule and the film's boxes. Renders nothing. */
export function WorkMorph() {
  useEffect(() => {
    const works = document.querySelector<HTMLElement>('.hf-works');
    const row = works?.querySelector<HTMLElement>('.wb-row');
    const pill = document.querySelector<HTMLElement>('.wbar-pill');
    if (!works || !row || !pill) return;
    const root = document.documentElement;
    const born = performance.now();
    const boxes = Array.from(row.children) as HTMLElement[];
    let inView = false;
    let up = false;
    let flying: HTMLElement[] = [];
    let scrolling = 0;
    root.setAttribute('data-morph', '');

    /** A fixed element on the page for the length of one flight. */
    const fly = (el: HTMLElement) => {
      el.setAttribute('aria-hidden', 'true');
      el.inert = true;
      document.body.append(el);
      flying.push(el);
      return el;
    };
    const land = (el: HTMLElement) => {
      el.remove();
      flying = flying.filter((f) => f !== el);
    };

    const update = () => {
      const next = works.hasAttribute('data-on') && inView;
      if (next === up || (next && scrolling)) return;
      up = next;
      flying.forEach((f) => f.remove());
      flying = [];
      boxes.forEach((b) => b.getAnimations().forEach((a) => a.cancel()));

      const tray = document.getElementById('work-bar');
      if (up && tray?.matches(':popover-open')) tray.hidePopover();
      const capsule = pill.getBoundingClientRect();
      const rects = boxes.map((b) => b.getBoundingClientRect());
      root.toggleAttribute('data-boxes', up);
      if (
        performance.now() - born < SETTLE_MS ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        return;

      const timing = { duration: MOVE_MS, easing: EASE };
      const small = frame(capsule, capsule.height / 2);
      boxes.forEach((box, i) => {
        const rect = rects[i]!;
        const big = frame(rect, 14);
        const shape = fly(document.createElement('div'));
        shape.className = 'wbar-shape';

        if (up) {
          // The glass carries the screen out of the capsule, then fades as the screen takes over.
          shape
            .animate(
              [
                { ...small, opacity: 1 },
                { opacity: 1, offset: 0.35 },
                { opacity: 0, offset: 0.75 },
                { ...big, opacity: 0 },
              ],
              timing,
            )
            .finished.then(
              () => land(shape),
              () => land(shape),
            );
          box.animate(
            [
              { transform: into(rect, capsule), opacity: 0 },
              { opacity: 0, offset: 0.15 },
              { opacity: 1, offset: 0.55 },
              { transform: 'none', opacity: 1 },
            ],
            timing,
          );
        } else {
          // A copy of the box shrinks into the capsule; the glass gathers around it on the way.
          const copy = fly(box.cloneNode(true) as HTMLElement);
          copy.classList.add('wbar-copy');
          Object.assign(copy.style, frame(rect, 14));
          copy
            .animate(
              [
                { transform: 'none', opacity: 1 },
                { opacity: 1, offset: 0.45 },
                { opacity: 0, offset: 0.85 },
                { transform: into(rect, capsule), opacity: 0 },
              ],
              timing,
            )
            .finished.then(
              () => land(copy),
              () => land(copy),
            );
          shape.animate(
            [
              { ...big, opacity: 0 },
              { opacity: 0, offset: 0.25 },
              { opacity: 1, offset: 0.6 },
              { ...small, opacity: 1 },
            ],
            { ...timing, fill: 'forwards' },
          );
          shape
            .animate({ opacity: [1, 0] }, { duration: FADE_MS, delay: MOVE_MS, fill: 'forwards' })
            .finished.then(
              () => land(shape),
              () => land(shape),
            );
        }
      });
    };

    const film = new MutationObserver(update);
    film.observe(works, { attributeFilter: ['data-on'] });
    const screen = new IntersectionObserver(
      ([entry]) => {
        inView = !!entry && entry.intersectionRatio >= 0.34;
        update();
      },
      { threshold: [0, 0.34] },
    );
    screen.observe(row);
    // Autoplay moving the page is the film reaching its work, not the visitor passing it.
    const section = works.closest('.film');
    const onScroll = () => {
      if (section?.hasAttribute('data-autoplay')) return;
      clearTimeout(scrolling);
      scrolling = window.setTimeout(() => {
        scrolling = 0;
        update();
      }, STILL_MS);
    };
    addEventListener('scroll', onScroll, { passive: true });

    return () => {
      film.disconnect();
      screen.disconnect();
      removeEventListener('scroll', onScroll);
      clearTimeout(scrolling);
      flying.forEach((f) => f.remove());
      boxes.forEach((b) => b.getAnimations().forEach((a) => a.cancel()));
      root.removeAttribute('data-morph');
      root.removeAttribute('data-boxes');
    };
  }, []);

  return null;
}
