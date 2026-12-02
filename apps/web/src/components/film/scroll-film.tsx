'use client';

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { chapterAt, clamp01 } from '@/lib/film';
import { smoothstep } from '@/lib/keyframes';
import { useReducedMotion } from '@/lib/client-state';

// A film whose clock is the scroll position (ADR 0013, after safeworld.ai). A one-screen stage
// sticks inside a tall section. Autoplay plays it by scrolling the page; the visitor's own scroll
// fast-forwards or rewinds it. With reduced motion, or without JavaScript, the CSS shows a static
// layout and nothing here runs.
//
// Autoplay is for the first time through (ADR 0017). A click on the film holds it for 10 s so it
// can be read, and a second click lets it go on; a click on a paused or ended film plays it. While
// it stands still, a sign in the middle says so (.film-resume).
//
// A pause or a hold shows at once, but the film stops between moves, never in one (ADR 0029). The
// film's moves are short beats (data-tl windows of 0.7 s at most, with still gaps between them), so
// the move under way finishes at its own pace and the film stops after it. If no still gap comes
// within FINISH_S (a stretch not yet cut into beats), it stops at once. Changes from data-at and
// chapter starts are CSS transitions: they finish by themselves, so they never hold a stop back.
//
// Once the film has reached its end, by autoplay or by scrolling, it stays where the visitor puts
// it; it plays again from the very top, or from where it is on a click.
//
// The engine writes state onto the <section> for the CSS to use:
//   data-ch      the chapter playing          data-end     the film has reached its end
//   data-paused  the visitor paused it        data-held    a click is holding it
//   data-autoplay  autoplay is moving the page (work-morph.tsx ignores those scrolls)
//   --p          progress, 0 to 1             --r          the rail's scale, chapter by chapter
//   [data-chapter] children get data-active on their chapter
//   [data-at]      children get data-on once progress passes their value (scrubs both ways)
//   [data-tl]      children get eased time windows as CSS variables: data-tl="--in 0.1 0.2" writes
//                  --in, 0 before 0.1, 1 after 0.2, smoothstep between. Several are split by `;`.

/** After the visitor scrolls or presses a key, autoplay waits this long before it takes over. */
const INPUT_HOLD_MS = 1600;
/** A click on the film holds it this long; a second click lets it go on at once. */
const CLICK_HOLD_MS = 10_000;
/** Back at the very top after the film has played: a short beat, then it plays again. */
const REPLAY_HOLD_MS = 1200;
/** A stop lets the move under way finish if it ends within this many film seconds. */
const FINISH_S = 0.8;
/** Clicks on these do their own job and don't hold the film. */
const INTERACTIVE = 'a, button, input, select, textarea, label, summary, dialog, [role="button"]';

type Mode = 'playing' | 'paused' | 'done';
type Stop = 'pause' | 'hold';
type Vars = CSSProperties & Record<`--${string}`, number>;

type Props = {
  labelledBy: string;
  rail: string[];
  /** Where each chapter starts, as progress (0 to 1). */
  starts: number[];
  /** Seconds for autoplay to play the whole film. */
  duration: number;
  /** Progress from which the film counts as ended (data-end). */
  endAt?: number;
  skip?: { href: string; label: string };
  /** In-page links to `#endId` land on the film's last screen instead of the element itself. */
  endId?: string;
  className?: string;
  /** Autoplay waits this long (ms) on the opening before it starts. */
  firstHold?: number;
  /** The number the rail gives its first chapter: 0 when it is an opening, 1 when it isn't. */
  firstNumber?: number;
  children: ReactNode;
};

/** Rounded play, pause and replay marks, drawn in the text colour. */
function PlayIcon({ shape }: { shape: 'play' | 'pause' | 'replay' }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
      {shape === 'pause' ? (
        <path d="M3 1.5h1.5a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5zm4.5 0H9a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5H7.5A.5.5 0 0 1 7 10V2a.5.5 0 0 1 .5-.5z" />
      ) : shape === 'replay' ? (
        <path d="M6 1.5a4.5 4.5 0 1 1-4.3 3.2l1.4.5A3 3 0 1 0 6 3v1.8L3 2.3 6 0z" />
      ) : (
        <path d="M3.5 1.9a.6.6 0 0 1 .9-.5l6.1 4.1a.6.6 0 0 1 0 1l-6.1 4.1a.6.6 0 0 1-.9-.5z" />
      )}
    </svg>
  );
}

export function ScrollFilm({
  labelledBy,
  rail,
  starts,
  duration,
  endAt = 1,
  skip,
  endId,
  className = '',
  firstHold = 2500,
  firstNumber = 0,
  children,
}: Props) {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const modeRef = useRef<Mode>('playing');
  const hold = useRef(0);
  /** A hold asked for from an event handler, in ms; the frame loop turns it into a deadline. */
  const holdRequest = useRef(0);
  /** A stop asked for from an event handler; the frame loop finds its still moment. */
  const stopRequest = useRef<Stop | null>(null);
  const target = useRef<number | null>(null);

  const [chapter, setChapter] = useState(0);
  const [mode, setMode] = useState<Mode>('playing');
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const el = section.current;
    if (reduced || !el) return;
    const timed = Array.from(el.querySelectorAll<HTMLElement>('[data-at]')).map((node) => ({
      node,
      at: Number(node.dataset.at),
    }));
    const chapters = Array.from(el.querySelectorAll<HTMLElement>('[data-chapter]'));
    const spans = Array.from(el.querySelectorAll<HTMLElement>('[data-tl]')).flatMap((node) =>
      node.dataset.tl!.split(';').map((span) => {
        const [name = '', a, b] = span.trim().split(/\s+/);
        return { node, name, a: Number(a), b: Number(b), v: -1 };
      }),
    );
    let top = 0;
    let range = 1;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let lastP = -1;
    let current = -1;
    let wasEnded = false;
    let held = false;
    let touching = false;
    let auto = false;
    /** Where a stop asked for lets the film come to rest. */
    let stop: number | null = null;
    /** The next still moment from p: outside every move, before the next chapter, within FINISH_S. */
    const nextStill = (p: number) => {
      let q = p;
      for (let moved = true; moved;) {
        moved = false;
        for (const { a, b } of spans) {
          if (a < q && q < b) {
            q = b;
            moved = true;
          }
        }
      }
      // chapterAt counts 0.001 before a chapter's start as inside it; stay clear of that.
      const next = (starts.find((s) => s > p) ?? 1.002) - 0.002;
      q = Math.min(q, next);
      return (q - p) * duration <= FINISH_S ? q : p;
    };
    hold.current = last + firstHold;

    const setModeNow = (m: Mode) => {
      modeRef.current = m;
      setMode(m);
    };
    const release = () => {
      held = false;
      el.removeAttribute('data-held');
    };
    /** Pause the film, or hold it for CLICK_HOLD_MS from now. */
    const halt = (then: Stop, now: number) => {
      if (then === 'pause') {
        setModeNow('paused');
        return;
      }
      held = true;
      hold.current = now + CLICK_HOLD_MS;
      el.setAttribute('data-held', '');
    };
    const measure = () => {
      top = el.getBoundingClientRect().top + scrollY;
      range = Math.max(1, el.offsetHeight - innerHeight);
    };
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(now - last, 100);
      last = now;
      if (holdRequest.current) {
        hold.current = now + holdRequest.current;
        holdRequest.current = 0;
      }
      // A dialog over the film (the résumé, the work) holds it until it closes.
      if (document.querySelector('dialog[open]')) hold.current = Math.max(hold.current, now + 400);
      let p = clamp01((scrollY - top) / range);
      const pinned = scrollY >= top - 1;
      // The stop shows at once; the move under way plays on to its end.
      if (stopRequest.current) {
        halt(stopRequest.current, now);
        stop = nextStill(p);
        stopRequest.current = null;
      }
      // Only once the stage is pinned: a film lower on the page waits for the visitor to reach it.
      // Never under a finger: a phone drops the visitor's drag if the page moves beneath it. A move
      // finishing before a stop plays on through the pause or the hold.
      const plays =
        !touching &&
        pinned &&
        p < 1 &&
        (stop !== null || (modeRef.current === 'playing' && now > hold.current));
      if (plays !== auto) el.toggleAttribute('data-autoplay', (auto = plays));
      if (plays) {
        target.current = (target.current ?? scrollY) + (range * dt) / (duration * 1000);
        if (stop !== null) target.current = Math.min(target.current, top + stop * range);
        scrollTo({ top: target.current, behavior: 'instant' });
        p = clamp01((target.current - top) / range);
      }
      if (stop !== null && (p >= stop - 1e-4 || !pinned)) stop = null;
      // However the visitor got there, the film has been seen: it rests until the very top.
      if (p >= 1 && modeRef.current !== 'done') setModeNow('done');
      if (modeRef.current === 'done' && scrollY <= top + 1) {
        setModeNow('playing');
        hold.current = now + REPLAY_HOLD_MS;
        target.current = null;
      }
      if (held && (now > hold.current || modeRef.current !== 'playing')) release();

      const idx = chapterAt(starts, p);
      if (p !== lastP) {
        const from = starts[idx] ?? 0;
        const to = starts[idx + 1] ?? 1;
        const r = (idx + clamp01(to > from ? (p - from) / (to - from) : 0)) / starts.length;
        el.style.setProperty('--p', p.toFixed(4));
        el.style.setProperty('--r', r.toFixed(4));
        for (const t of timed) t.node.toggleAttribute('data-on', p >= t.at);
        for (const t of spans) {
          const v = Math.round(smoothstep(p, t.a, t.b) * 1000) / 1000;
          // Most windows sit at 0 or 1; writing only changes keeps style work small.
          if (v !== t.v) t.node.style.setProperty(t.name, String((t.v = v)));
        }
      }
      if (idx !== current) {
        current = idx;
        setChapter(idx);
        chapters.forEach((c) =>
          c.toggleAttribute('data-active', Number(c.dataset.chapter) === idx),
        );
      }
      const isEnded = p >= endAt;
      if (isEnded !== wasEnded) {
        wasEnded = isEnded;
        setEnded(isEnded);
      }
      lastP = p;
      if (visible) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    // Any input from the visitor hands them the wheel for a moment, never cutting a longer hold.
    // A move finishing before a stop stops where it is.
    const onInput = () => {
      stop = null;
      hold.current = Math.max(hold.current, performance.now() + INPUT_HOLD_MS);
      target.current = null;
    };
    const onTouch = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      onInput();
    };
    // The page moved and autoplay didn't move it: a flick still gliding after the finger has
    // lifted, or the scrollbar. The visitor still has the wheel.
    const onScroll = () => {
      if (target.current === null || Math.abs(scrollY - target.current) > 2) onInput();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) start();
    });
    const ro = new ResizeObserver(measure);
    const inputs = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;
    const touches = ['touchstart', 'touchend', 'touchcancel'] as const;

    // The last screen lives inside a sticky stage, so the browser can't scroll to it by itself.
    const toEnd = (smooth: boolean) => {
      hold.current = performance.now() + INPUT_HOLD_MS + 800;
      target.current = null;
      scrollTo({ top: top + range + 1, behavior: smooth ? 'smooth' : 'instant' });
    };
    const onClick = (e: MouseEvent) => {
      const hit = e.target as Element | null;
      const a = hit?.closest?.('a');
      if (endId && a && a.getAttribute('href')?.split('#')[1] === endId) {
        if (new URL(a.href).pathname !== location.pathname) return;
        e.preventDefault();
        toEnd(true);
        return;
      }
      // A click on the film itself holds it to be read; a second click lets it go on.
      if (!hit || !el.contains(hit) || hit.closest(INTERACTIVE)) return;
      // A paused film plays on; so does one that has ended, from wherever the visitor scrolled it.
      if (modeRef.current !== 'playing') {
        setModeNow('playing');
        hold.current = 0;
        target.current = null;
        return;
      }
      if (held) {
        release();
        hold.current = 0;
        return;
      }
      stopRequest.current = 'hold';
    };

    measure();
    // Opened at #endId: go to the end, then drop the anchor, so that coming back to this page
    // (the Back button) restores the place the visitor left, not the anchor (ADR 0022).
    if (endId && location.hash === `#${endId}`) {
      toEnd(false);
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    document.addEventListener('click', onClick);
    io.observe(el);
    ro.observe(el);
    addEventListener('resize', measure);
    for (const t of inputs) addEventListener(t, onInput, { passive: true });
    for (const t of touches) addEventListener(t, onTouch, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener('resize', measure);
      document.removeEventListener('click', onClick);
      for (const t of inputs) removeEventListener(t, onInput);
      for (const t of touches) removeEventListener(t, onTouch);
      removeEventListener('scroll', onScroll);
    };
  }, [reduced, starts, duration, endAt, endId, firstHold]);

  const bounds = () => {
    const el = section.current!;
    return { top: el.getBoundingClientRect().top + scrollY, len: el.offsetHeight - innerHeight };
  };
  const jumpTo = (i: number) => {
    const { top, len } = bounds();
    holdRequest.current = INPUT_HOLD_MS + 800;
    target.current = null;
    scrollTo({ top: top + (starts[i] ?? 0) * len + 2, behavior: 'smooth' });
  };
  const replay = mode === 'done' && ended;
  const togglePlay = () => {
    target.current = null;
    if (mode === 'playing') {
      stopRequest.current = 'pause';
      return;
    }
    if (replay) {
      scrollTo({ top: bounds().top, behavior: 'instant' });
      holdRequest.current = 600;
    }
    setMode('playing');
  };
  const playing = mode === 'playing';
  const playLabel = playing ? 'Pause the story' : replay ? 'Replay the story' : 'Play the story';
  const playWord = playing ? 'Pause' : replay ? 'Replay' : 'Play';

  return (
    <section
      ref={section}
      aria-labelledby={labelledBy}
      data-ch={chapter}
      data-end={ended ? '' : undefined}
      data-paused={mode === 'paused' ? '' : undefined}
      className={`film ${className}`}
    >
      <div className="film-stage">
        <nav aria-label="Story chapters" className="film-rail">
          {/* --n on the scale itself: its ticks are counted from the chapters, not in rem. */}
          <div className="film-scale" style={{ '--n': rail.length } as Vars}>
            <span className="film-needle" aria-hidden="true" />
            <ol>
              {rail.map((name, i) => (
                <li
                  key={name}
                  style={{ '--k': i } as Vars}
                  data-past={i <= chapter ? '' : undefined}
                >
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-current={chapter === i ? 'step' : undefined}
                  >
                    <span>{String(i + firstNumber).padStart(2, '0')}</span>
                    <span className="film-rail-name">{name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="film-rail-controls">
            <button type="button" onClick={togglePlay} aria-label={playLabel} className="film-play">
              <PlayIcon shape={playing ? 'pause' : replay ? 'replay' : 'play'} />
              <span aria-hidden="true">{playWord}</span>
            </button>
            {skip && (
              <a href={skip.href} className="film-skip">
                {skip.label}
              </a>
            )}
          </div>
        </nav>
        {/* The film stands still: a click anywhere on it plays it again (the rail's button is
            the control for keyboards and screen readers). */}
        <p className="film-resume" aria-hidden="true">
          <span className="film-resume-mark">
            <PlayIcon shape="play" />
          </span>
          <span className="film-resume-fine">Click to play</span>
          <span className="film-resume-touch">Tap to play</span>
        </p>
        {children}
      </div>
    </section>
  );
}
