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
// shape shrinks back into the project's own box. The site never reloads between pages, so the
// browser's Back button gets the move-out too: MoveOut sees the address change and covers at once.
//
// With reduced motion, without JavaScript, or in a new tab, every link here is a plain link.

const MOVE_MS = 1100;
const FADE_MS = 520;
const COVER_MS = 350;
const EASE = 'cubic-bezier(0.7, 0, 0.25, 1)';

type Project = Exclude<World, 'home'>;
type Box = { left: number; top: number; width: number; height: number };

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
    // From the work pop-up: close it, so the shape lifts over the page itself.
    link.closest('dialog')?.close();
    router.prefetch(href);
    blendField(project);

    // Opacity only: a transform here would move the film's fixed and sticky parts.
    const fade = [...document.querySelectorAll<HTMLElement>('body header, #main')].map((el) =>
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

/** Shrinks the cover into the project's box on home, or to nothing if the box is out of sight. */
async function shrink(s: HTMLElement, project: Project) {
  // Two frames: the home film moves to its end and sets its boxes in place.
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const screen = document.querySelector(`.hf-works .wb.${project} .wb-screen`);
  const r = screen?.getBoundingClientRect();
  const seen =
    r && screen?.checkVisibility({ opacityProperty: true }) && r.bottom > 0 && r.top < innerHeight;
  const to: Box = seen ? r : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const mid = middle(seen ? r.height / r.width : 10 / 16);
  s.getAnimations().forEach((a) => a.cancel());
  await s.animate(
    [
      frame(screenBox(), 0, 1),
      { offset: 0.45, ...frame(mid, mid.height * 0.45, 1) },
      { offset: 0.85, ...frame(to, 6, 1) },
      frame(to, 4, 0),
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
    void shrink(cover ?? shape(from), from);
  }, [path]);

  return null;
}
