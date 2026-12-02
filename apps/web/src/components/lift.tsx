'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type MouseEvent, type ReactNode, useLayoutEffect, useRef } from 'react';
import { blendField } from '@/components/field';
import { pickWork } from '@/components/home/work-pick';
import { type World, worldOf } from '@/lib/field';

// The ways in and out of a project's world (ADR 0019).
//
// In, the lift: the clicked box's screen lifts off its device as a shape in the project's colour,
// rounds, flies to the middle and grows until it covers the screen, its corners round to the end
// (ADR 0037). The page behind fades and the
// field blends to the project's colours. Under the shape the router changes page; then it fades.
// The film's work index shows its screen large already (ADR 0031): there the screen itself grows,
// a laptop's or a monitor's until it is 70% of the window wide, a phone's until it nearly fits, and
// the shape opens out of it (ADR 0033).
//
// Out, the same move in reverse: the shape covers the project, home comes in under it, and the
// shape shrinks back (ADR 0022). "All work" lands at the work index, on the project's screen. The
// browser's Back button returns to the place the visitor left, and the shape shrinks into what
// they clicked to go in: the work index, the work bar's capsule, or the dock's Work button. If
// that is not on screen, into the capsule; failing that, to the middle. The site never reloads
// between pages, so MoveOut sees the address change and covers at once.
//
// With reduced motion, without JavaScript, or in a new tab, every link here is a plain link.

const MOVE_MS = 1100;
const FADE_MS = 520;
const COVER_MS = 350;
const EASE = 'cubic-bezier(0.7, 0, 0.25, 1)';

type Project = Exclude<World, 'home'>;
type Box = { left: number; top: number; width: number; height: number };
/** Where a lift started: the film's work index, a card in the work bar, or a box in the dock's pop-up. */
type Origin = 'box' | 'bar' | 'pop';

/** The last lift into a world, so the way back can land where it began. */
let lastLift: { project: Project; origin: Origin } | null = null;

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const plain = (e: MouseEvent) =>
  e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced();

const frame = (b: Box, radius: number, opacity: number) => ({
  left: `${b.left}px`,
  top: `${b.top}px`,
  width: `${b.width}px`,
  height: `${b.height}px`,
  borderRadius: `${radius}px`,
  opacity,
});
/** The colour's corners: about 48 px on a laptop, 24 px on a phone (ADR 0037). */
const corner = () => Math.min(64, Math.max(24, Math.min(innerWidth, innerHeight) * 0.055));
/** The shape when it covers the window: round corners, reaching past the edges so that the
 * corners leave the window covered. */
function covering() {
  const radius = corner();
  const past = radius * 0.3;
  const box = {
    left: -past,
    top: -past,
    width: innerWidth + 2 * past,
    height: innerHeight + 2 * past,
  };
  return frame(box, radius, 1);
}
/** Halfway, the shape keeps the screen's proportions (height ÷ width), centred, at any viewport. */
function middle(ratio: number): Box {
  const width = Math.min(innerWidth * 0.6, Math.max(innerWidth * 0.42, 260));
  const height = width * ratio;
  return { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2, width, height };
}

/** The shape, full screen by default (CSS), in the project's colour. */
function shape(project: Project) {
  const s = document.createElement('div');
  s.className = `lift ${project}`;
  s.setAttribute('aria-hidden', 'true');
  document.body.append(s);
  return s;
}

/** Resolves once the project's page is in the document, or after three seconds. */
function arrived(path: string, project: Project) {
  return new Promise<void>((done) => {
    const start = performance.now();
    const check = () =>
      (location.pathname === path && document.querySelector(`[data-theme="${project}"]`)) ||
      performance.now() - start > 3000
        ? done()
        : setTimeout(check, 16);
    check();
  });
}

/** A link into a project's world: the lift. */
export function LiftLink({
  href,
  project,
  className,
  tabIndex,
  children,
}: {
  href: string;
  project: Project;
  className: string;
  tabIndex?: number;
  children: ReactNode;
}) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (plain(e)) return;
    e.preventDefault();
    if (document.querySelector('.lift')) return;

    const link = e.currentTarget;
    // In the work index, a name and its screen both lift from the screen.
    const shot = link
      .closest('.wi')
      ?.querySelector<HTMLElement>(`.wi-shot[data-project="${project}"]`);
    const from = ((shot ?? link).querySelector('.wb-screen') ?? link).getBoundingClientRect();
    lastLift = {
      project,
      origin: link.closest('.wbar') ? 'bar' : link.closest('dialog') ? 'pop' : 'box',
    };
    // From the work pop-up or the work bar's tray: close it, so the shape lifts over the page.
    link.closest('dialog')?.close();
    const tray = link.closest<HTMLElement>('[popover]');
    if (tray?.matches(':popover-open')) tray.hidePopover();
    router.prefetch(href);
    blendField(project);

    // Opacity only: a transform here would move the film's fixed and sticky parts. From the index
    // the screen stays, so the rest of the page fades around it.
    const fading = shot
      ? 'body header, aside, .wbar, .film-rail, .wi-head, .wi-names, .wi-note'
      : 'body header, #main, .wbar';
    const fade = [...document.querySelectorAll<HTMLElement>(fading)].map((el) =>
      el.animate({ opacity: [1, 0] }, { duration: 400, easing: 'ease-in', fill: 'forwards' }),
    );

    const s = shape(project);
    const lift = shot ? grow(shot, from, s) : fly(from, s);
    fade.push(...lift.slice(1));

    void lift[0].finished.then(async () => {
      router.push(href);
      await arrived(href, project);
      // The old page is gone; if it is still here (a slow load), it shows again.
      fade.forEach((a) => a.cancel());
      await s.animate({ opacity: [1, 0] }, { duration: FADE_MS, easing: 'ease-out' }).finished;
      s.remove();
    });
  };

  return (
    <Link href={href} className={className} tabIndex={tabIndex} onClick={onClick}>
      {children}
    </Link>
  );
}

/** The lift from a small screen: the shape lifts off it, rounds, and grows from the middle. */
function fly(from: DOMRect, s: HTMLElement): [Animation] {
  const lifted = {
    left: from.left,
    top: from.top - innerHeight * 0.02,
    width: from.width,
    height: from.height,
  };
  const mid = middle(from.height / from.width);
  return [
    s.animate(
      [
        frame(from, 4, 0),
        { offset: 0.2, ...frame(lifted, from.height * 0.2, 1) },
        { offset: 0.55, ...frame(mid, mid.height * 0.45, 1) },
        covering(),
      ],
      { duration: MOVE_MS, easing: EASE, fill: 'forwards' },
    ),
  ];
}

/**
 * The lift from the work index's large screen: the screen grows, never to the window's edges, and
 * the shape opens out of it to fill the window. The second animation is the screen's, to undo.
 */
function grow(shot: HTMLElement, from: DOMRect, s: HTMLElement): [Animation, Animation] {
  const tall = from.height > from.width;
  const fit = Math.min(innerWidth / from.width, innerHeight / from.height);
  const k = tall ? fit * 0.86 : Math.max(1, Math.min((innerWidth * 0.7) / from.width, fit * 0.8));
  const e = shot.getBoundingClientRect();
  // With its origin at the shot's corner, this puts the screen's middle at the window's middle.
  const dx = innerWidth / 2 - e.left - (from.left + from.width / 2 - e.left) * k;
  const dy = innerHeight / 2 - e.top - (from.top + from.height / 2 - e.top) * k;
  const grown: Box = {
    left: (innerWidth - from.width * k) / 2,
    top: (innerHeight - from.height * k) / 2,
    width: from.width * k,
    height: from.height * k,
  };
  // A phone's screen has its own round corners; a laptop's or a monitor's colour has the lift's.
  const radius = tall ? grown.width * 0.12 : corner();
  return [
    s.animate(
      [
        frame(grown, radius, 0),
        { offset: 0.5, ...frame(grown, radius, 0) },
        { offset: 0.62, ...frame(grown, radius, 1) },
        covering(),
      ],
      { duration: MOVE_MS * 1.15, easing: EASE, fill: 'forwards' },
    ),
    shot.animate(
      [
        { transformOrigin: '0 0', transform: 'none' },
        { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${k})` },
      ],
      { duration: MOVE_MS * 0.6, easing: EASE, fill: 'forwards' },
    ),
  ];
}

/** A link from a project's world back to home: the shape covers the page, then MoveOut takes over. */
export function BackLink({ className, children }: { className: string; children: ReactNode }) {
  const router = useRouter();
  const href = '/#work';

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const world = worldOf(location.pathname);
    if (plain(e) || world === 'home') return;
    e.preventDefault();
    if (document.querySelector('.lift')) return;
    router.prefetch(href);
    blendField('home');
    const s = shape(world);
    s.dataset.cover = '';
    void s
      .animate({ opacity: [0, 1] }, { duration: COVER_MS, easing: 'ease-out', fill: 'forwards' })
      .finished.then(() => router.push(href));
  };

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

const nextFrame = () => new Promise((r) => requestAnimationFrame(r));

/** Resolves once the page has held still for three frames (at most 600 ms). */
async function settled() {
  const start = performance.now();
  let last = -1;
  let still = 0;
  while (still < 3 && performance.now() - start < 600) {
    await nextFrame();
    still = scrollY === last ? still + 1 : 0;
    last = scrollY;
  }
}

/** The box of `selector` if it is laid out and at least partly on screen. */
function onScreen(selector: string): Box | null {
  const r = document.querySelector(selector)?.getBoundingClientRect();
  return r && r.width > 0 && r.bottom > 0 && r.top < innerHeight ? r : null;
}

/**
 * Shrinks the cover back into home: by "All work" into the project's screen in the work index; by
 * the Back button into what the visitor clicked to go in. Then the capsule, then the middle.
 */
async function shrink(s: HTMLElement, project: Project, allWork: boolean) {
  const box = `.wi-shot[data-project="${project}"] .wb-screen`;
  const capsule = '.wbar-pill';
  const origin = !allWork && lastLift?.project === project ? lastLift.origin : 'box';
  // A box moves with the page: wait under the cover while the film jumps to its end and the
  // browser puts the scroll back. The capsule and the dock are fixed, so two frames will do.
  if (origin === 'box') await settled();
  else await nextFrame().then(nextFrame);
  // After the film's own steps have picked: the index shows the project the visitor comes back
  // from, at once, so it is still to land on.
  pickWork(project, true);
  const first = { box, bar: capsule, pop: 'aside button[aria-haspopup="dialog"]' }[origin];
  const firstBox = onScreen(first);
  const capsuleBox = onScreen(capsule);
  const hit = firstBox
    ? { to: firstBox, round: origin !== 'box' }
    : capsuleBox
      ? { to: capsuleBox, round: true }
      : null;
  const to: Box = hit?.to ?? { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const radius = hit?.round ? to.height / 2 : 6;
  const mid = middle(hit && !hit.round ? to.height / to.width : 10 / 16);
  lastLift = null;
  s.getAnimations().forEach((a) => a.cancel());
  await s.animate(
    [
      covering(),
      { offset: 0.45, ...frame(mid, mid.height * 0.45, 1) },
      { offset: 0.85, ...frame(to, radius, 1) },
      frame(to, radius, 0),
    ],
    { duration: MOVE_MS, easing: EASE, fill: 'forwards' },
  ).finished;
  s.remove();
}

/** In the root layout: plays the move-out whenever a project's page gives way to home. */
export function MoveOut() {
  const path = usePathname();
  const last = useRef(path);

  // Before paint, so the Back button never flashes home before the cover is up.
  useLayoutEffect(() => {
    const from = worldOf(last.current);
    last.current = path;
    const cover = document.querySelector<HTMLElement>('.lift[data-cover]');
    if (from === 'home' || path !== '/' || reduced()) {
      cover?.remove();
      return;
    }
    // On Back the browser puts the scroll back where the visitor left. Smooth, that scroll would play
    // the film through to the index under the cover and pick each project on the way (ADR 0037).
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    void shrink(cover ?? shape(from), from, !!cover).finally(() =>
      html.style.removeProperty('scroll-behavior'),
    );
  }, [path]);

  return null;
}
