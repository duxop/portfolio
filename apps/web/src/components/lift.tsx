'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type MouseEvent, type ReactNode, useLayoutEffect, useRef } from 'react';
import { blendField } from '@/components/field';
import { type World, worldOf } from '@/lib/field';

// The ways in and out of a project's world (ADR 0019).
//
// In, the lift: the clicked box's screen lifts off its device as a shape in the project's colour,
// rounds, flies to the middle and grows until it covers the screen. The page behind fades and the
// field blends to the project's colours. Under the shape the router changes page; then it fades.
//
// Out, the same move in reverse: the shape covers the project, home comes in under it, and the
// shape shrinks back (ADR 0022). "All work" lands at the boxes at the film's end and shrinks into
// the project's box. The browser's Back button returns to the place the visitor left, and the
// shape shrinks into what they clicked to go in: a film box, the work bar's capsule, or the dock's
// Work button. If that is not on screen, into the capsule; failing that, to the middle. The site
// never reloads between pages, so MoveOut sees the address change and covers at once.
//
// With reduced motion, without JavaScript, or in a new tab, every link here is a plain link.

const MOVE_MS = 1100;
const FADE_MS = 520;
const COVER_MS = 350;
const EASE = 'cubic-bezier(0.7, 0, 0.25, 1)';

type Project = Exclude<World, 'home'>;
type Box = { left: number; top: number; width: number; height: number };
/** Where a lift started: a film box, a card in the work bar, or a box in the dock's pop-up. */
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
const screenBox = (): Box => ({ left: 0, top: 0, width: innerWidth, height: innerHeight });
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
  children,
}: {
  href: string;
  project: Project;
  className: string;
  children: ReactNode;
}) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (plain(e)) return;
    e.preventDefault();
    if (document.querySelector('.lift')) return;

    const link = e.currentTarget;
    const from = (link.querySelector('.wb-screen') ?? link).getBoundingClientRect();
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

    // Opacity only: a transform here would move the film's fixed and sticky parts.
    const fade = [...document.querySelectorAll<HTMLElement>('body header, #main, .wbar')].map(
      (el) =>
        el.animate({ opacity: [1, 0] }, { duration: 400, easing: 'ease-in', fill: 'forwards' }),
    );

    const s = shape(project);
    const lifted = {
      left: from.left,
      top: from.top - innerHeight * 0.02,
      width: from.width,
      height: from.height,
    };
    const mid = middle(from.height / from.width);
    const lift = s.animate(
      [
        frame(from, 4, 0),
        { offset: 0.2, ...frame(lifted, from.height * 0.2, 1) },
        { offset: 0.55, ...frame(mid, mid.height * 0.45, 1) },
        frame(screenBox(), 0, 1),
      ],
      { duration: MOVE_MS, easing: EASE, fill: 'forwards' },
    );

    void lift.finished.then(async () => {
      router.push(href);
      await arrived(href, project);
      // The old page is gone; if it is still here (a slow load), it shows again.
      fade.forEach((a) => a.cancel());
      await s.animate({ opacity: [1, 0] }, { duration: FADE_MS, easing: 'ease-out' }).finished;
      s.remove();
    });
  };

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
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
 * Shrinks the cover back into home: by "All work" into the project's box at the film's end; by
 * the Back button into what the visitor clicked to go in. Then the capsule, then the middle.
 */
async function shrink(s: HTMLElement, project: Project, allWork: boolean) {
  const box = `.hf-works .wb.${project} .wb-screen`;
  const capsule = '.wbar-pill';
  const origin = !allWork && lastLift?.project === project ? lastLift.origin : 'box';
  // A box moves with the page: wait under the cover while the film jumps to its end and the
  // browser puts the scroll back. The capsule and the dock are fixed, so two frames will do.
  if (origin === 'box') await settled();
  else await nextFrame().then(nextFrame);
  const first = { box, bar: capsule, pop: 'aside button[aria-haspopup="dialog"]' }[origin];
  const firstBox = onScreen(first);
  const capsuleBox = document.documentElement.hasAttribute('data-boxes') ? null : onScreen(capsule);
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
      frame(screenBox(), 0, 1),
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
    void shrink(cover ?? shape(from), from, !!cover);
  }, [path]);

  return null;
}
