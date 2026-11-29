import type { CSSProperties } from 'react';
import { ScrollFilm } from '@/components/film/scroll-film';
import { WorkBoxes } from '@/components/home/work-boxes';
import { ResumeLink } from '@/components/resume-link';
import { homeFilm, projects, stack } from '@/content/home';
import { type TechSlug, techIcons } from '@/content/tech-icons';
import { seeded } from '@/lib/keyframes';

// The home film (ADR 0015, homepage concepts round 5): a business process is read, modelled,
// built, shipped and run, and the film ends on the stack, its data pouring into the projects.
//
// One clock. Every object has its own windows of time (data-tl, written below in seconds of
// autoplay), so something changes about every second and scrolling plays it both ways. Where
// things are is CSS: each object holds fractions of a region, and the region itself moves
// between three layouts (film.css). Server-rendered: ScrollFilm only moves the clock.

/** Seconds for autoplay to play the whole film. Every time below is in these seconds. */
const DURATION = 34;
const at = (sec: number) => Math.round((sec / DURATION) * 1e4) / 1e4;
/** A data-tl value: each named window runs from `a` to `b` seconds. */
const tl = (windows: Record<string, readonly [number, number]>) =>
  Object.entries(windows)
    .map(([name, [a, b]]) => `--${name} ${at(a)} ${at(b)}`)
    .join(';');

const STARTS = [0, 4, 9, 15, 20, 26].map(at);
/** From here the film counts as ended: the stack lifts and the work boxes come in. */
const END_AT = at(31);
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
/** The pipeline's beats, one per log line, in seconds. */
const PIPE = [20.3, 21, 22, 23, 24, 25, 25.6];

/** Brand colours too dark to read on the dark tiles are lifted to near-white. */
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 70 ? '#e8eaf2' : `#${hex}`;
}

type Vars = CSSProperties & Record<`--${string}`, string | number>;
const f3 = (n: number) => Math.round(n * 1000) / 1000;

function tiles() {
  const rand = seeded(7);
  const lit = new Map<TechSlug, number>();
  homeFilm.pipeline.forEach((step, i) => {
    for (const slug of step.lights) lit.set(slug, PIPE[i]!);
  });
  const layers = stack.map((layer) => {
    const [first, gap] = LAND[layer.id];
    const items = layer.items.map(([slug, name], i) => {
      // Integrations sit apart from the rest of the backend row, after a gap.
      const slot = layer.id === 'api' && i >= 6 ? i + 1 : i;
      const start = first + i * gap;
      const r = rand();
      // Loose, the tools float anywhere; DevOps waits low, then rises into the bottom row.
      const low = layer.id === 'ops';
      const loose = {
        x: -0.02 + rand() * 1.02,
        y: low ? 0.8 + rand() * 0.25 : 0.02 + rand() * 0.8,
        mx: 0.04 + rand() * 0.92,
        my: low ? 0.84 + rand() * 0.18 : 0.04 + rand() * 0.76,
      };
      const icon = techIcons[slug];
      const style: Vars = {
        '--fx': f3(deskX(slot)),
        '--fy': ROW[layer.id],
        '--mfx': f3(phoneX(i % 5)),
        '--mfy': PHONE_ROWS[layer.id][Math.floor(i / 5)] ?? 0,
        '--lx': f3(loose.x),
        '--ly': f3(loose.y),
        '--mlx': f3(loose.mx),
        '--mly': f3(loose.my),
        '--f': f3(28 + rand() * 18),
        '--ph': f3(rand() * 6.28),
        '--r': `${f3((rand() - 0.5) * 50)}deg`,
        '--glow': `${readable(icon.hex)}66`,
      };
      const timeline = tl({ o: [r * 0.5, 3.2 + r * 0.6], in: [start, start + 0.85] });
      return { slug, name, icon, style, timeline, lit: lit.get(slug), loose };
    });
    return { layer, items, first };
  });

  // Every fourth tool reaches toward its nearest neighbour in the opening, trying to connect.
  const flat = layers.flatMap((l) => l.items);
  const nearest = (i: number, key: 'desk' | 'phone') => {
    const a = flat[i]!.loose;
    let best = { dx: 0, dy: 0, d: Infinity };
    flat.forEach((b, j) => {
      if (j === i) return;
      const dx = key === 'desk' ? b.loose.x - a.x : b.loose.mx - a.mx;
      const dy = key === 'desk' ? b.loose.y - a.y : b.loose.my - a.my;
      const d = Math.hypot(dx, dy);
      if (d < best.d) best = { dx, dy, d };
    });
    return best;
  };
  const lines = new Map<number, { style: Vars; timeline: string }>();
  for (let i = 1, j = 0; i < flat.length; i += 4, j++) {
    const desk = nearest(i, 'desk');
    const phone = nearest(i, 'phone');
    lines.set(i, {
      style: {
        '--ldx': f3(desk.dx),
        '--ldy': f3(desk.dy),
        '--mldx': f3(phone.dx),
        '--mldy': f3(phone.dy),
      },
      timeline: tl({ la: [2 + j * 0.25, 2.8 + j * 0.25], lb: [4.4, 5.2] }),
    });
  }
  let n = 0;
  return layers.map((l) => ({ ...l, items: l.items.map((t) => ({ ...t, line: lines.get(n++) })) }));
}

const MESSAGES = [
  { desk: [0.7, 0.17], phone: [0.58, 0.1] },
  { desk: [0.76, 0.42], phone: [0.5, 0.44] },
  { desk: [0.3, 0.8], phone: [0.44, 0.83] },
];

export function HomeFilm() {
  const { opening, chapters, messages, business, sheet, schema, api, pipeline, work } = homeFilm;
  const stepIndex = (name: string) => business.findIndex((b) => b.name === name);
  const fed = messages.map((m) => stepIndex(m.step));
  let later = 0;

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
        <li data-chapter="0" className="film-ch gap-6">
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

      <div className="hf-board" data-tl={tl({ run: [26, 27.4], end: [31, 32.4] })}>
        <div className="hf-biz" aria-hidden="true">
          <span
            className="hf-flow"
            data-tl={tl({ in: [11.4, 12.2], gone: [31, 31.8] })}
            style={{ '--fx': chipX(0).desk, '--fw': f3(chipX(4).desk - chipX(0).desk) } as Vars}
          />
          {business.map((b, i) => {
            const from = fed.indexOf(i);
            const t = from >= 0 ? 9.6 + from * 0.5 : 10.9 + later++ * 0.25;
            return (
              <span
                key={b.name}
                className="hf-chip"
                data-tl={tl({ in: [t, t + 0.5], cnt: [27.2, 31], gone: [31, 31.8] })}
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
          data-tl={tl({ in: [13.6, 14.3], out: [15, 15.4] })}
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
                  fly: [9 + i * 0.5, 10 + i * 0.5],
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
          data-tl={tl({ in: [4, 4.8], m: [10.6, 11.6], drop: [15, 15.9], fade: [15.55, 15.95] })}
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
            data-tl={tl({ in: [18.4 + i * 0.4, 19.4 + i * 0.4], pk: [26, 26.8] })}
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
              {items.map(({ slug, name, icon, style, timeline, lit, line }) => (
                <li
                  key={slug}
                  className="hf-tile"
                  data-layer={layer.id}
                  data-tl={timeline}
                  data-at={lit === undefined ? undefined : at(lit)}
                  style={style}
                >
                  <span className="hf-t">
                    <span className="hf-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill={readable(icon.hex)} d={icon.path} />
                      </svg>
                    </span>
                    <span className="hf-nm">{name}</span>
                  </span>
                  {line && <i className="hf-ln" data-tl={line.timeline} style={line.style} />}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <pre
        className="hf-code"
        aria-hidden="true"
        data-tl={tl({ in: [16.8, 17.4], out: [19.7, 20.1] })}
      >
        <b>{api.call.split(' ')[0]}</b> {api.call.split(' ')[1]}
        {api.checks.map((line, i) => (
          <span key={line} className="hf-line" data-at={at(17.6 + i * 0.4)}>
            {'  '}
            <em>✓</em> {line}
          </span>
        ))}
        <span className="hf-line" data-at={at(18.9)}>
          <em>{api.done.split(' ')[0]}</em> {api.done.split(' ').slice(1).join(' ')}
        </span>
      </pre>
      <div
        className="hf-term"
        aria-hidden="true"
        data-tl={tl({ in: [20, 20.5], out: [25.9, 26.4] })}
      >
        {pipeline.map(({ line }, i) => (
          <span key={line} className="hf-line" data-at={at(PIPE[i]!)}>
            {line.startsWith('✓') || line.startsWith('●') ? (
              <>
                <em>{line[0]}</em>
                {line.slice(1)}
              </>
            ) : (
              line
            )}
          </span>
        ))}
      </div>

      <div
        className="hf-works"
        data-at={at(31.8)}
        data-tl={tl({ in: [31.8, 33], pour: [31.3, 32.3] })}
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
