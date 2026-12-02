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
// The film rests only between moves, never in one (ADR 0029, ADR 0032). Its moves are its data-tl
// windows; where they overlap they make one move, and the still gaps between moves are the
// checkpoints. A pause or a hold shows at once, and the move under way plays on to its end. When
// the visitor's scroll comes to rest inside a move, the film goes on to the move's end in the
// direction they were scrolling, or back to its start. Either way it takes SETTLE_MAX_MS at most,
// except in a stretch (ADR 0036): a long move with more scroll, where it goes at autoplay's pace.
// The sign that the film stands still waits until it does (data-moving). A stop in the last move
// before restAt is no stop: the film comes to rest there, and a click at rest does nothing.
// Changes from data-at and chapter starts are CSS transitions: they finish by themselves.
//
// The picture follows the scroll over about EASE_MS, so a flick plays its moves instead of jumping
// over them. A jump (a link, the Back button) shows at once.
//
// Once the film has reached its end, by autoplay or by scrolling, it stays where the visitor puts
// it; it plays again from the very top, or from where it is on a click. A film may end before its
// last scroll: autoplay rests at restAt, and the rest is the visitor's to scroll through.
//
// The engine writes state onto the <section> for the CSS to use:
//   data-ch      the chapter playing          data-end     the film has reached its end
//   data-paused  the visitor paused it        data-held    a click is holding it
//   data-moving  a move is finishing on its way to a rest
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
/** After the visitor's scroll comes to rest, the film waits this long before it leaves a move. */
const SETTLE_MS = 150;
/** A move left half-way finishes at autoplay's pace, or within this long if that is quicker. */
const SETTLE_MAX_MS = 900;
/** The picture's lag behind the scroll (a time constant): it has caught up after about 3×. */
const EASE_MS = 100;
/** A change of progress this big in one frame is a jump, and shows at once. */
const JUMP = 0.05;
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
  /** Seconds of scroll in the whole film: autoplay plays it in these, but a stretch faster. */
  duration: number;
  /** A long move with `by` times the scroll for its time, from `from` to `to` (progress): autoplay,
   * and a move finishing there, go `by` times as fast through it (ADR 0036). */
  stretch?: { from: number; to: number; by: number };
  /** Progress from which the film counts as ended (data-end). */
  endAt?: number;
  /** Progress where autoplay comes to rest, and where `#endId` lands. */
  restAt?: number;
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
  restAt = 1,
  stretch,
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
  /** A chapter jump is on its way: if it comes to rest in a move, the film goes on into the chapter. */
  const ahead = useRef(false);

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
    /** The progress the picture shows: it follows p over about EASE_MS. */
    let shown = -1;
    /** The visitor scrolled; once the scroll rests, the film leaves any move it is in. */
    let scrolled = false;
    let scrolledAt = 0;
    let lastY = scrollY;
    /** The way the visitor last scrolled: 1 down, -1 up. */
    let dir = 1;
    /** Where the film is going to come to rest, and how fast, in px per ms. */
    let settle: { at: number; speed: number } | null = null;
    /** The end of the move p is in, in the direction `way`; p itself between moves. */
    const edge = (p: number, way: number) => {
      let q = p;
      for (let moved = true; moved;) {
        moved = false;
        for (const { a, b } of spans) {
          if (a < q && q < b) {
            q = way < 0 ? a : b;
            moved = true;
          }
        }
      }
      return q;
    };
    /** How many times as fast as its base pace autoplay plays at `p`. */
    const rate = (p: number) =>
      stretch && p >= stretch.from - 1e-4 && p < stretch.to - 1e-4 ? stretch.by : 1;
    /** Rest at `at`: at autoplay's pace, or within SETTLE_MAX_MS if that is quicker; in a stretch,
     * always at autoplay's pace. */
    const settleAt = (p: number, at: number) => {
      const pace = (range * rate(Math.min(p, at))) / (duration * 1000);
      const quick = rate(Math.min(p, at)) > 1 ? 0 : (Math.abs(at - p) * range) / SETTLE_MAX_MS;
      settle = at === p ? null : { at, speed: Math.max(pace, quick) };
    };
    /** The end of the last move before restAt: from there on the film only comes to rest. */
    const lastMove = Math.max(0, ...spans.map((s) => s.b).filter((b) => b <= restAt + 1e-6));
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
      // The stop shows at once; the move under way plays on to its end, inside its chapter.
      // (chapterAt counts 0.001 before a chapter's start as inside it; stay clear of that.)
      if (stopRequest.current) {
        const next = (starts.find((s) => s > p) ?? 1.002) - 0.002;
        const stop = Math.min(edge(p, 1), Math.max(p, next));
        // The last move ends where the film rests: let it get there instead of stopping short.
        if (stop < lastMove - 1e-6 || stop >= restAt) {
          halt(stopRequest.current, now);
          settleAt(p, stop);
        } else settleAt(p, restAt);
        stopRequest.current = null;
      }
      // The visitor's scroll has come to rest: never inside a move.
      if (scrolled && !touching && now - scrolledAt > SETTLE_MS) {
        scrolled = false;
        if (pinned && !settle) settleAt(p, edge(p, ahead.current ? 1 : dir));
        ahead.current = false;
      }
      // Only once the stage is pinned: a film lower on the page waits for the visitor to reach it.
      // Never under a finger: a phone drops the visitor's drag if the page moves beneath it. A move
      // finishing before a rest plays on through a pause or a hold.
      const autoplay = pinned && p < restAt && modeRef.current === 'playing' && now > hold.current;
      if (!touching && pinned && (settle || autoplay)) {
        const from = target.current ?? scrollY;
        let to = from + (range * dt * rate(p)) / (duration * 1000);
        if (settle) {
          const goal = top + settle.at * range;
          const step = settle.speed * dt;
          to = goal > from ? Math.min(from + step, goal) : Math.max(from - step, goal);
        }
        target.current = to;
        scrollTo({ top: to, behavior: 'instant' });
        p = clamp01((to - top) / range);
      }
      if (settle && (Math.abs(p - settle.at) < 1e-4 || !pinned)) settle = null;
      // However the visitor got there, the film has been seen: it rests until the very top.
      if (p >= restAt && modeRef.current !== 'done') setModeNow('done');
      if (modeRef.current === 'done' && scrollY <= top + 1) {
        setModeNow('playing');
        hold.current = now + REPLAY_HOLD_MS;
        target.current = null;
      }
      if (held && (now > hold.current || modeRef.current !== 'playing')) release();

      // The picture follows the clock; a jump shows at once.
      shown =
        Math.abs(p - shown) > JUMP || Math.abs(p - shown) < 1e-5
          ? p
          : shown + (p - shown) * (1 - Math.exp(-dt / EASE_MS));
      const q = shown;
      // Moving until the picture, which trails the scroll, has caught up with the rest.
      const moving = !!settle || Math.abs(p - q) > 1e-3;
      if (moving !== el.hasAttribute('data-moving')) el.toggleAttribute('data-moving', moving);
      const idx = chapterAt(starts, q);
      if (q !== lastP) {
        const from = starts[idx] ?? 0;
        const to = starts[idx + 1] ?? 1;
        const r = (idx + clamp01(to > from ? (q - from) / (to - from) : 0)) / starts.length;
        el.style.setProperty('--p', q.toFixed(4));
        el.style.setProperty('--r', r.toFixed(4));
        for (const t of timed) t.node.toggleAttribute('data-on', q >= t.at);
        for (const t of spans) {
          const v = Math.round(smoothstep(q, t.a, t.b) * 1000) / 1000;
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
      const isEnded = q >= endAt;
      if (isEnded !== wasEnded) {
        wasEnded = isEnded;
        setEnded(isEnded);
      }
      lastP = q;
      if (visible) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    // Any input from the visitor hands them the wheel for a moment, never cutting a longer hold.
    // A move on its way to a rest goes on (under a finger it waits for the finger to lift).
    const onInput = () => {
      hold.current = Math.max(hold.current, performance.now() + INPUT_HOLD_MS);
      target.current = null;
    };
    // The visitor steers by themselves, so a chapter jump no longer decides the way.
    const onSteer = () => {
      ahead.current = false;
    };
    const onTouch = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      onInput();
    };
    // The page moved and the film didn't move it: the wheel, a drag, a flick still gliding after the
    // finger has lifted, the keys or the scrollbar. The visitor has the wheel, and once their scroll
    // rests, the film finds its rest from there.
    const onScroll = () => {
      const y = scrollY;
      if (target.current === null || Math.abs(y - target.current) > 2) {
        onInput();
        settle = null;
        scrolled = true;
        scrolledAt = performance.now();
        if (y !== lastY) dir = Math.sign(y - lastY);
      }
      lastY = y;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) start();
    });
    const ro = new ResizeObserver(measure);
    const inputs = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;
    const steers = ['wheel', 'touchmove', 'keydown'] as const;
    const touches = ['touchstart', 'touchend', 'touchcancel'] as const;

    // The last screen lives inside a sticky stage, so the browser can't scroll to it by itself.
    const toEnd = (smooth: boolean) => {
      hold.current = performance.now() + INPUT_HOLD_MS + 800;
      target.current = null;
      scrollTo({ top: top + range * restAt + 1, behavior: smooth ? 'smooth' : 'instant' });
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
      // A paused film plays on; so does one that has ended, from wherever the visitor scrolled it,
      // unless it is at rest at its end, with nothing left to play.
      if (modeRef.current !== 'playing') {
        if (modeRef.current === 'done' && (scrollY - top) / range >= restAt - 1e-4) return;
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
    for (const t of steers) addEventListener(t, onSteer, { passive: true });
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
      for (const t of steers) removeEventListener(t, onSteer);
      for (const t of touches) removeEventListener(t, onTouch);
      removeEventListener('scroll', onScroll);
    };
  }, [reduced, starts, duration, stretch, endAt, restAt, endId, firstHold]);

  const bounds = () => {
    const el = section.current!;
    return { top: el.getBoundingClientRect().top + scrollY, len: el.offsetHeight - innerHeight };
  };
  // A chapter jump lands just before the chapter's start, which chapterAt counts as inside it, so
  // the chapter's first move is still to come.
  const jumpTo = (i: number) => {
    const { top, len } = bounds();
    holdRequest.current = INPUT_HOLD_MS + 800;
    target.current = null;
    ahead.current = true;
    scrollTo({ top: top + Math.max(0, (starts[i] ?? 0) - 0.0005) * len, behavior: 'smooth' });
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
