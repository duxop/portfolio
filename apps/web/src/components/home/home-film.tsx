import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ScrollFilm } from '@/components/film/scroll-film';
import { WorkBoxes } from '@/components/home/work-boxes';
import { ResumeLink } from '@/components/resume-link';
import { homeFilm, projects, stack } from '@/content/home';
import { type TechSlug, techIcons } from '@/content/tech-icons';
import { seeded } from '@/lib/keyframes';

// The home film (ADR 0015, homepage concepts round 5): a business process is read, modelled,
// built, shipped and run, and the film ends on the stack, its data pouring into the projects.
// A terminal types the command behind each change, and at Run the stack powers on (ADR 0023).
//
// One clock. Every object has its own windows of time (data-tl, written below in seconds of
// autoplay), so something changes about every second and scrolling plays it both ways. The windows
// are short beats, 0.7 s at most, with still gaps between them, so a pause can always stop between
// two moves (ADR 0029). Where
// things are is CSS: each object holds fractions of a region, and the region itself moves
// between three layouts (film.css). Server-rendered: ScrollFilm only moves the clock.

/** Seconds for autoplay to play the whole film. Every time below is in these seconds. */
const DURATION = 32.6;
const at = (sec: number) => Math.round((sec / DURATION) * 1e4) / 1e4;
/** A data-tl value: each named window runs from `a` to `b` seconds. */
const tl = (windows: Record<string, readonly [number, number]>) =>
  Object.entries(windows)
    .map(([name, [a, b]]) => `--${name} ${at(a)} ${at(b)}`)
    .join(';');

const STARTS = [0, 4, 9, 15, 20, 26].map(at);
/** From here the film counts as ended: the stack lifts and the work boxes come in. */
const END_AT = at(29.6);
const RAIL = [homeFilm.opening.rail, ...homeFilm.chapters.map((c) => c.rail)];

/** Rows as fractions of the region: one per layer on a desktop, five tiles a row on a phone. */
const ROW = { ui: 0.3, api: 0.49, data: 0.68, ops: 0.87 };
const PHONE_ROWS = { ui: [0.17, 0.29], api: [0.42, 0.54], data: [0.67], ops: [0.8, 0.92] };
const deskX = (slot: number) => 0.17 + slot * 0.1;
const phoneX = (col: number) => 0.2 + col * 0.18;
const chipX = (i: number) => ({ desk: 0.19 + i * 0.185, phone: 0.1 + i * 0.2 });
/** When each layer lands: the first tile's start and the gap to the next, in seconds. */
const LAND: Record<'ui' | 'api' | 'data' | 'ops', [number, number]> = {
  data: [15.5, 0.35],
  api: [16.5, 0.28],
  ui: [17.7, 0.25],
  ops: [20.2, 0.12],
};
/** The power-on: the board flickers here, then the tools light in these groups, in seconds. */
const STRIKE = 26.8;
const POWER = [27.35, 27.65, 27.95, 28.25];

/** Brand colours too dark to read on the dark page are lifted to near-white. */
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 70 ? '#e8eaf2' : `#${hex}`;
}

type Vars = CSSProperties & Record<`--${string}`, string | number>;
const f3 = (n: number) => Math.round(n * 1000) / 1000;

function tiles() {
  const rand = seeded(7);
  const checked = new Map<TechSlug, number>();
  for (const { at: t, checks } of homeFilm.terminal.lines) {
    for (const slug of checks ?? []) checked.set(slug, t);
  }
  // The power-on lights the tools in random groups, not row by row.
  const power = new Map(
    stack
      .flatMap((l) => l.items.map(([slug]) => ({ slug, key: rand() })))
      .sort((a, b) => a.key - b.key)
      .map(({ slug }, k, all) => {
        const group = POWER[Math.floor((k * POWER.length) / all.length)]!;
        return [slug, group + rand() * 0.1] as const;
      }),
  );
  return stack.map((layer) => {
    const [first, gap] = LAND[layer.id];
    const items = layer.items.map(([slug, name], i) => {
      // Integrations sit apart from the rest of the backend row, after a gap.
      const slot = layer.id === 'api' && i >= 6 ? i + 1 : i;
      const start = first + i * gap;
      const icon = techIcons[slug];
      const colour = readable(icon.hex);
      const style: Vars = {
        '--fx': f3(deskX(slot)),
        '--fy': ROW[layer.id],
        '--mfx': f3(phoneX(i % 5)),
        '--mfy': PHONE_ROWS[layer.id][Math.floor(i / 5)] ?? 0,
        '--glow': `${colour}66`,
      };
      const timeline = tl({ in: [start, start + 0.85] });
      return {
        slug,
        name,
        icon,
        colour,
        style,
        timeline,
        checked: checked.get(slug),
        power: power.get(slug)!,
      };
    });
    return { layer, items, first };
  });
}

/** A terminal line: a command types itself out; a check gets its mark; the rest is output. */
function shellLine(line: string) {
  if (line.startsWith('$ ')) {
    return (
      <>
        <b>$</b>{' '}
        <span className="hf-ty" style={{ '--len': line.length - 2 } as Vars}>
          {line.slice(2)}
        </span>
      </>
    );
  }
  if (line.startsWith('✓') || line.startsWith('●')) {
    return (
      <>
        <em>{line[0]}</em>
        {line.slice(1)}
      </>
    );
  }
  return <i>{line}</i>;
}

const MESSAGES = [
  { desk: [0.7, 0.17], phone: [0.58, 0.1] },
  { desk: [0.76, 0.42], phone: [0.5, 0.44] },
  { desk: [0.3, 0.8], phone: [0.44, 0.83] },
];

export function HomeFilm() {
  const { opening, chapters, messages, business, sheet, schema, terminal, work } = homeFilm;
  const stepIndex = (name: string) => business.findIndex((b) => b.name === name);
  const fed = messages.map((m) => stepIndex(m.step));

  return (
    <ScrollFilm
      labelledBy="home-h"
      rail={RAIL}
      starts={STARTS}
      duration={DURATION}
      endAt={END_AT}
      endId="work"
      firstHold={400}
      skip={{ href: '#work', label: 'Skip to the work ↓' }}
      className="hf"
    >
      <ol className="hf-copy film-chapters">
        <li data-chapter="0" className="film-ch gap-6" data-tl={tl({ shrink: [3, 3.6] })}>
          <p className="type-label text-[0.8125rem] text-pulse">{opening.eyebrow}</p>
          <h1
            id="home-h"
            className="type-display text-[2.5rem] leading-[1.02] text-balance md:text-[3.5rem] xl:text-[4.25rem]"
          >
            {opening.heading.lead} <em>{opening.heading.emphasis}</em>
          </h1>
          <p className="max-w-[34em] text-muted md:text-lg">{opening.note}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="type-label inline-flex h-11 items-center rounded-full bg-accent px-6 text-[0.8125rem] font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              See the work
            </a>
            <ResumeLink className="type-label inline-flex h-11 items-center rounded-full border border-field px-6 text-[0.8125rem] transition-colors hover:border-foreground">
              Résumé (PDF)
            </ResumeLink>
          </div>
        </li>
        {chapters.map((c, i) => (
          <li key={c.rail} data-chapter={i + 1} className="film-ch gap-4">
            <p className="type-label text-[0.75rem] text-muted">
              <span className="text-pulse">{String(i + 1).padStart(2, '0')}</span> / {c.eyebrow}
            </p>
            <h2 className="type-display text-[2rem] leading-[1.06] text-balance md:text-[3rem]">
              {c.heading}
            </h2>
            <p className="hf-note max-w-[30em] text-muted md:text-lg">{c.note}</p>
          </li>
        ))}
      </ol>

      <div
        className="hf-board"
        data-at={at(STRIKE)}
        data-tl={tl({ run: [26, 26.8], end: [29.6, 31] })}
      >
        <div className="hf-biz" aria-hidden="true">
          <span
            className="hf-flow"
            data-tl={tl({ in: [11.6, 12.2], gone: [29.6, 30.4] })}
            style={{ '--fx': chipX(0).desk, '--fw': f3(chipX(4).desk - chipX(0).desk) } as Vars}
          />
          {business.map((b, i) => {
            const from = fed.indexOf(i);
            // A step fed by a message grows as the message lands in it; the others follow.
            const grow: [number, number] = from >= 0 ? [9.25, 9.6] : [9.9, 10.4];
            return (
              <span
                key={b.name}
                className="hf-chip"
                data-tl={tl({ in: grow, cnt: [28.4, 29.6], gone: [29.6, 30.4] })}
                style={{ '--fx': f3(chipX(i).desk), '--mfx': f3(chipX(i).phone) } as Vars}
              >
                {b.name}
                <b className="hf-cnt" style={{ '--n': b.count } as Vars} />
              </span>
            );
          })}
        </div>
        <span
          className="hf-link"
          aria-hidden="true"
          data-tl={tl({ in: [13.6, 14.2], out: [15, 15.4] })}
          style={{ '--fx': f3(chipX(stepIndex('Orders')).desk) } as Vars}
        />

        <div className="hf-mess" aria-hidden="true">
          {messages.map((m, i) => {
            const target = chipX(fed[i]!);
            return (
              <div
                key={m.text}
                className="hf-msg"
                data-at={at(5.4 + i * 1.2)}
                data-tl={tl({
                  in: [4.8 + i * 1.2, 5.3 + i * 1.2],
                  fly: [9, 9.6],
                })}
                style={
                  {
                    '--dx': MESSAGES[i]!.desk[0],
                    '--dy': MESSAGES[i]!.desk[1],
                    '--mx': MESSAGES[i]!.phone[0],
                    '--my': MESSAGES[i]!.phone[1],
                    '--tx': f3(target.desk),
                    '--mtx': f3(target.phone),
                  } as Vars
                }
              >
                <small>{m.who}</small>
                <span className="hf-txt">{m.text}</span>
                <span className="hf-dots">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            );
          })}
        </div>

        <div
          className="hf-doc"
          aria-hidden="true"
          data-tl={tl({ in: [4.6, 5.2], m: [10.7, 11.3], drop: [15, 15.9], fade: [15.55, 15.95] })}
          style={
            {
              '--tx': f3(deskX(0)),
              '--ty': ROW.data,
              '--mtx': f3(phoneX(0)),
              '--mty': PHONE_ROWS.data[0],
            } as Vars
          }
        >
          <div className="hf-sheet">
            {[sheet.head, ...sheet.rows].map((row, k) => (
              <div key={row[0]} className={k === 0 ? 'hd' : undefined} data-at={at(10.6 + k * 0.3)}>
                {row.map((cell, c) => (
                  <span
                    key={c}
                    className={cell === '#REF!' || cell === 'call him' ? 'bad' : undefined}
                    data-at={cell === '#REF!' || cell === 'call him' ? at(8.2) : undefined}
                  >
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <pre className="hf-schema">
            {schema.map((line, k) => (
              <span key={line} className="hf-line" data-at={at(11 + k * 0.42)}>
                {line.startsWith('model') ? (
                  <>
                    <b>model</b>
                    {line.slice(5)}
                  </>
                ) : line.includes('//') ? (
                  <>
                    {line.slice(0, line.indexOf('//'))}
                    <i>{line.slice(line.indexOf('//'))}</i>
                  </>
                ) : (
                  line
                )}
              </span>
            ))}
          </pre>
        </div>

        {[
          { desk: (deskX(1) + deskX(2)) / 2, phone: (phoneX(0) + phoneX(1)) / 2 },
          { desk: (deskX(5) + deskX(6)) / 2, phone: (phoneX(3) + phoneX(4)) / 2 },
        ].map((x, i) => (
          <span
            key={x.desk}
            className="hf-wire"
            aria-hidden="true"
            data-tl={tl({ in: [18.4 + i * 0.4, 19.4 + i * 0.4], pk: [28.6, 29.2] })}
            style={{ '--fx': f3(x.desk), '--mfx': f3(x.phone), '--k': i } as Vars}
          >
            <i />
            <i />
          </span>
        ))}

        {tiles().map(({ layer, items, first }) => (
          <div key={layer.id} className="hf-row">
            <span
              className="hf-lane"
              aria-hidden="true"
              data-tl={tl({ in: [first, first + 0.8] })}
              style={{ '--fy': ROW[layer.id], '--mfy': PHONE_ROWS[layer.id][0]! } as Vars}
            >
              <span className="long">{layer.name}</span>
              <span className="short">{layer.short}</span>
            </span>
            <ul className="hf-layer" aria-label={layer.name}>
              {items.map(({ slug, name, icon, colour, style, timeline, checked, power }) => (
                <li
                  key={slug}
                  className="hf-tile"
                  data-tl={timeline}
                  data-at={at(power)}
                  style={style}
                >
                  <span className="hf-t">
                    <span
                      className="hf-ic"
                      data-at={checked === undefined ? undefined : at(checked)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill={colour} d={icon.path} />
                      </svg>
                    </span>
                    <span className="hf-nm">{name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="hf-sh" data-tl={tl({ dock: [3, 3.6], gone: [29.6, 30.4] })}>
        {/* The bar holds "Play in terminal" (ADR 0027); only the link is for screen readers. */}
        <p className="hf-sh-bar">
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <span aria-hidden="true">{terminal.title}</span>
          <Link href="/terminal" className="hf-sh-play">
            {terminal.play}
          </Link>
        </p>
        <div className="hf-sh-out" aria-hidden="true">
          {terminal.lines.map(({ at: t, line }) => (
            <span key={t} className="hf-sl" data-at={at(t)}>
              {shellLine(line)}
            </span>
          ))}
        </div>
      </div>

      <div
        className="hf-works"
        data-at={at(30.4)}
        data-tl={tl({ in: [30.4, 31.6], pour: [29.9, 30.9] })}
      >
        <span id="work" className="film-end" />
        <span className="hf-pour" aria-hidden="true" style={{ '--n': projects.length } as Vars}>
          {projects.map((p, k) => (
            <i key={p.slug} style={{ '--k': k } as Vars} />
          ))}
        </span>
        <p className="hf-works-label">
          <span>{work.label}</span>
          <span className="hf-hint">{work.hint}</span>
        </p>
        <WorkBoxes />
      </div>
    </ScrollFilm>
  );
}
