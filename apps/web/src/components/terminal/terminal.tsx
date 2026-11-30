'use client';

import { useRouter } from 'next/navigation';
import type { KeyboardEvent } from 'react';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import type { Cwd, Line, TerminalData } from '@/lib/terminal';
import { complete, promptPath, run } from '@/lib/terminal';

type Entry = { id: number; path?: string; typed?: string; line?: Line };

export type TerminalCopy = {
  windowTitle: string;
  inputLabel: string;
  quick: string;
  welcome: string[];
};

/** The commands under the screen, for phones and for anyone who would rather tap. */
const QUICK = ['help', 'fastfetch', 'whoami', 'show work', 'show lines', 'show stack', 'contact'];
/** The screen keeps this many lines; older ones leave the top. */
const KEEP = 600;
/** The opening types `whoami` by itself, this fast per character. */
const TYPE_MS = 85;

function Prompt({ path }: { path: string }) {
  return (
    <span className="tm-prompt">
      {path} <b>$</b>{' '}
    </span>
  );
}

/** A line that starts with spaces keeps them as its indent when it wraps. */
function hang(line?: Line) {
  const n = line?.[0]?.t.match(/^ +/)?.[0].length ?? 0;
  return n ? { paddingLeft: `${n}ch`, textIndent: `-${n}ch` } : undefined;
}

function Pieces({ line }: { line: Line }) {
  if (!line.length) return ' ';
  return line.map((x, i) => {
    const cls = x.tone ? `tm-${x.tone}` : undefined;
    if (!x.href)
      return (
        <span key={i} className={cls}>
          {x.t}
        </span>
      );
    const away = !x.href.startsWith('/');
    return (
      <a
        key={i}
        href={x.href}
        className={cls}
        {...(away ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {x.t}
      </a>
    );
  });
}

/**
 * A terminal people can type in (ADR 0027). The commands run in the browser (lib/terminal.ts) on
 * facts the page hands over. It opens by typing `fastfetch`, or runs `?run=<command>` from the URL;
 * a key press stops the opening. Enter runs, Tab completes, ↑ and ↓ walk the history, Ctrl+L
 * clears and Ctrl+C drops the line.
 */
export function Terminal({ data, copy }: { data: TerminalData; copy: TerminalCopy }) {
  const router = useRouter();
  const ids = useRef(copy.welcome.length);
  const [entries, setEntries] = useState<Entry[]>(() =>
    copy.welcome.map((t, id) => ({ id, line: [{ t, tone: 'dim' }] })),
  );
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState<Cwd>([]);
  const [history, setHistory] = useState<string[]>([]);
  const walk = useRef<number | null>(null);
  const draft = useRef('');
  const opening = useRef(true);
  const field = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const path = promptPath(cwd);

  const add = (more: Omit<Entry, 'id'>[], fresh = false) => {
    const made = more.map((e) => ({ ...e, id: ids.current++ }));
    setEntries((prev) => [...(fresh ? [] : prev), ...made].slice(-KEEP));
  };

  const submit = (typed: string) => {
    // How many characters fit on a line, so the fetch card can stack on a narrow screen.
    const s = screen.current;
    const cols = s
      ? Math.floor((s.clientWidth - 32) / (parseFloat(getComputedStyle(s).fontSize) * 0.6))
      : 100;
    const res = run(typed, data, cwd, history, { cols });
    const said = typed.trim() === '!!' ? (history.at(-1) ?? '') : typed.trim();
    if (said && said !== history.at(-1)) setHistory((h) => [...h, said]);
    walk.current = null;
    setInput('');
    setCwd(res.cwd);
    if (res.clear) {
      add([], true);
      return;
    }
    add([{ path, typed }, ...res.lines.map((line) => ({ line }))]);
    if (res.open) window.open(res.open, '_blank', 'noopener,noreferrer');
    if (res.go) {
      const to = res.go;
      window.setTimeout(() => router.push(to), 450);
    }
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    opening.current = false;
    if (e.key === 'Enter') {
      e.preventDefault();
      submit(input);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const c = complete(input, data, cwd);
      setInput(c.value);
      if (c.options.length)
        add([{ path, typed: input }, { line: [{ t: c.options.join('   '), tone: 'dim' }] }]);
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      if (walk.current === null) draft.current = input;
      walk.current = Math.max(0, (walk.current ?? history.length) - 1);
      setInput(history[walk.current] ?? '');
    } else if (e.key === 'ArrowDown' && walk.current !== null) {
      e.preventDefault();
      const next = walk.current + 1;
      walk.current = next < history.length ? next : null;
      setInput(walk.current === null ? draft.current : (history[next] ?? ''));
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      add([], true);
    } else if (e.ctrlKey && e.key.toLowerCase() === 'c' && !window.getSelection()?.toString()) {
      e.preventDefault();
      add([{ path, typed: `${input}^C` }]);
      setInput('');
    } else if (e.key === 'Escape') {
      setInput('');
    }
  };

  // The opening: type `whoami` (or run ?run=), unless the visitor starts first.
  const boot = useEffectEvent((step: 'type' | 'run', text: string) => {
    if (!opening.current) return;
    if (step === 'type') setInput(text);
    else {
      opening.current = false;
      submit(text);
    }
  });
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('run')?.slice(0, 200).trim();
    const cmd = asked || 'fastfetch';
    const fast = !!asked || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = fast
      ? [window.setTimeout(() => boot('run', cmd), 0)]
      : [
          ...[...cmd].map((_, i) =>
            window.setTimeout(() => boot('type', cmd.slice(0, i + 1)), 600 + i * TYPE_MS),
          ),
          window.setTimeout(() => boot('run', cmd), 600 + cmd.length * TYPE_MS + 400),
        ];
    if (matchMedia('(pointer: fine)').matches) field.current?.focus({ preventScroll: true });
    return () => timers.forEach(clearTimeout);
  }, []);

  // A terminal keeps its newest line in view.
  useEffect(() => {
    const s = screen.current;
    if (s) s.scrollTop = s.scrollHeight;
  }, [entries]);

  // With a mouse, a click anywhere puts the cursor back in the line. On a touch screen only a tap on
  // the line does, so scrolling and tapping the output never pops the keyboard up.
  const focusField = () => {
    if (!matchMedia('(pointer: fine)').matches || window.getSelection()?.toString()) return;
    field.current?.focus({ preventScroll: true });
  };

  return (
    <section className="tm" aria-label={copy.windowTitle}>
      <p className="tm-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>
          {copy.windowTitle}: {path}
        </span>
      </p>
      <div className="tm-screen" ref={screen} onClick={focusField}>
        <div role="log" aria-live="polite" aria-relevant="additions">
          {entries.map((e) => (
            <div key={e.id} className="tm-line" style={hang(e.line)}>
              {e.typed !== undefined ? (
                <>
                  <Prompt path={e.path ?? '~'} />
                  {e.typed}
                </>
              ) : (
                <Pieces line={e.line ?? []} />
              )}
            </div>
          ))}
        </div>
        <label className="tm-line tm-row">
          <Prompt path={path} />
          <span className="sr-only">{copy.inputLabel}</span>
          <input
            ref={field}
            className="tm-input"
            value={input}
            onChange={(e) => {
              opening.current = false;
              setInput(e.target.value);
            }}
            onKeyDown={onKey}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            maxLength={200}
          />
        </label>
      </div>
      <div className="tm-quick">
        <span>{copy.quick}</span>
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              opening.current = false;
              submit(q);
            }}
          >
            {q}
          </button>
        ))}
      </div>
    </section>
  );
}
