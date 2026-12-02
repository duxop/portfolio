import type { CSSProperties } from 'react';
import { LiftLink } from '@/components/lift';
import { demo, demoNote, projects } from '@/content/home';

// The work boxes in the dock's pop-up (ADR 0022): each project's real main screen, rebuilt from
// its code with made-up data, on its device in one dark frame. The film's work index (ADR 0031)
// shows the same screens on the same devices (WorkStage), large.
// The screens are sized in em, so they stay sharp at any size, and they move in CSS loops
// (work-boxes.css): a truck is weighed and priced; a clinic's queue moves on.

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** The crusher's Live Board: the truck on the scale is weighed out, priced and sent to checkout. */
export function CrusherScreen() {
  const d = demo.crusher;
  const w = d.words;
  return (
    <span className="wb-ui cr">
      <span className="cr-side">
        <b>{d.site}</b>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <i key={k} className={k === 0 ? 'on' : undefined} />
        ))}
      </span>
      <span className="cr-main">
        <span className="cr-top">
          <span className="cr-date">
            <b>{d.date}</b>
            {d.shift}
          </span>
          {d.chips.map((c, k) => (
            <span key={c} className={k === 0 ? 'cr-chip live' : 'cr-chip'}>
              <i />
              {c}
            </span>
          ))}
          <span className="cr-new">{d.newTrip}</span>
          <span className="cr-user">{d.user}</span>
        </span>
        <span className="cr-head">
          <span>
            <b>{d.title}</b>
            {d.sub}
          </span>
          {d.actions.map((a) => (
            <span key={a} className="cr-btn">
              {a}
            </span>
          ))}
        </span>
        <span className="cr-metrics">
          {d.metrics.map((m) => (
            <span key={m.label} className="cr-metric">
              <span>
                {m.label}
                {'next' in m ? (
                  <b className="wb-swap">
                    <span className="wb-a50">{m.value}</span>
                    <span className="wb-b50">{m.next}</span>
                  </b>
                ) : (
                  <b>{m.value}</b>
                )}
              </span>
              {'sub' in m && (
                <span className="cr-msub">
                  {m.sub[0]}
                  <em>{m.sub[1]}</em>
                </span>
              )}
            </span>
          ))}
        </span>
        <span className="cr-filter">
          <span className="cr-search">{d.search}</span>
          <span className="cr-mix">
            {d.materials.map((m) => (
              <span key={m.name} style={{ '--c': m.color } as Vars}>
                <i />
                {m.name} <em>{m.count}</em>
              </span>
            ))}
          </span>
        </span>
        <span className="cr-grid">
          <span className="cr-card live blue">
            <CardHead
              truck={d.live.truck}
              trip={d.live.trip}
              dwell={d.live.dwell}
              material={d.live.material}
              color={d.live.color}
            />
            <span className="cr-body">
              <span className="cr-s1 wb-a50">
                <span className="cr-pills">
                  <span className="cr-pill">
                    {w.entry}
                    <b>{d.live.entry}</b>
                  </span>
                  <span className="cr-scale">
                    <i />
                    <b className="cr-kg" style={{ '--to': d.live.exitKg } as Vars} />
                    {w.exit}
                  </span>
                </span>
                <span className="cr-two">
                  <span className="cr-btn">{w.capture}</span>
                  <span className="cr-btn primary cr-press">{w.saveExit}</span>
                </span>
              </span>
              <span className="cr-s2 wb-b50">
                <span className="cr-pills">
                  <span className="cr-pill">
                    {w.entry}
                    <b>{d.live.entry}</b>
                  </span>
                  <span className="cr-pill">
                    {w.net}
                    <b>{d.live.net}</b>
                  </span>
                </span>
                <span className="cr-amt">{d.live.amount}</span>
                <span className="cr-btn pay cr-glow">
                  {w.checkout} <em>{d.live.amount}</em>
                </span>
              </span>
            </span>
            <span className="cr-btn">{w.print}</span>
          </span>
          {d.trips.map((t) => (
            <span key={t.trip} className={`cr-card ${t.heat}`}>
              <CardHead
                truck={t.truck}
                trip={t.trip}
                dwell={t.dwell}
                material={t.material}
                color={t.color}
              />
              <span className="cr-pills">
                <span className="cr-pill">
                  {w.entry}
                  <b>{t.entry}</b>
                </span>
                <span className="cr-pill">
                  {w.net}
                  <b>{t.net}</b>
                </span>
              </span>
              {'note' in t ? (
                <span className="cr-note">{t.note}</span>
              ) : (
                <span className="cr-amt">{t.amount}</span>
              )}
              <span className="cr-btn pay">
                {t.action} <em>{t.amount}</em>
              </span>
              <span className="cr-btn">{w.print}</span>
            </span>
          ))}
        </span>
      </span>
      <span className="wb-cursor cr-cursor" />
    </span>
  );
}

function CardHead(t: {
  truck: string;
  trip: string;
  dwell: string;
  material: string;
  color: string;
}) {
  return (
    <span className="cr-ch">
      <span>
        <b>{t.truck}</b>
        {t.trip}
      </span>
      <span className="cr-dwell">
        <em>{t.dwell}</em>
        <span style={{ '--c': t.color } as Vars}>
          <i />
          {t.material}
        </span>
      </span>
    </span>
  );
}

const INITIALS = (name: string) =>
  name
    .replace('Dr. ', '')
    .split(/[ .]+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join('');

/** ClinicXpert's Today: a visit is completed and billed on WhatsApp, and the queue moves on. */
export function ClinicScreen() {
  const d = demo.clinic;
  return (
    <span className="wb-ui cx">
      <span className="cx-side">
        <b>{d.brand}</b>
        <small>{d.clinic}</small>
        {d.nav.map((n, k) => (
          <span key={n} className={k === 0 ? 'on' : undefined}>
            <i />
            {n}
          </span>
        ))}
      </span>
      <span className="cx-main">
        <span className="cx-head">
          <span>
            <small>{d.date}</small>
            <b>{d.title}</b>
          </span>
          <span className="cx-btn outline">{d.actions[0]}</span>
          <span className="cx-btn">{d.actions[1]}</span>
        </span>
        <span className="cx-stats">
          {d.stats.map((s, k) => (
            <span key={s.label} className={`cx-stat ${s.tone}`}>
              <span className="cx-sl">
                <i />
                {s.label}
              </span>
              {'next' in s ? (
                <b className="wb-swap">
                  <span className={k === 1 ? 'wb-gap-a' : 'wb-a12'}>{s.value}</span>
                  <span className={k === 1 ? 'wb-gap-b' : 'wb-b12'}>{s.next}</span>
                </b>
              ) : (
                <b>{s.value}</b>
              )}
              <small>{s.note}</small>
            </span>
          ))}
        </span>
        <span className="cx-card">
          <span className="cx-ct">
            {d.list} <em>{d.stats[0].value}</em>
          </span>
          <span className="cx-tr cx-th">
            {d.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
            <span />
          </span>
          {d.rows.map((r, k) => {
            const swap = ['12', '37', '62'][k];
            return (
              <span key={r.no} className="cx-tr">
                <b>{r.time}</b>
                <span className="cx-pt">
                  <b className={swap === '12' ? 'cx-done' : undefined}>{r.name}</b>
                  {r.no}
                </span>
                <span className="cx-dr">
                  <i className={`s${r.slot}`}>{r.doctor ? INITIALS(r.doctor) : ''}</i>
                  {r.doctor || d.noDoctor}
                </span>
                <span>{r.via}</span>
                <span className="wb-swap">
                  {r.status.map((st, j) => (
                    <span
                      key={st}
                      className={`cx-badge ${st} ${swap && r.status.length > 1 ? (j === 0 ? `wb-a${swap}` : `wb-b${swap}`) : ''}`}
                    >
                      <i />
                      {d.status[st]}
                    </span>
                  ))}
                </span>
                <span className="cx-acts">
                  {'next' in r ? (
                    <span className={`cx-btn sm cx-press p${swap}`}>
                      <span className="wb-swap">
                        <span className={`wb-a${swap}`}>{r.action}</span>
                        <span className={`wb-b${swap}`}>{r.next}</span>
                      </span>
                    </span>
                  ) : (
                    <span className={swap ? `wb-a${swap}` : undefined}>
                      <span className={swap ? `cx-btn sm cx-press p${swap}` : 'cx-btn sm'}>
                        {r.action}
                      </span>
                    </span>
                  )}
                  <span className="cx-btn sm outline">{d.open}</span>
                </span>
              </span>
            );
          })}
        </span>
      </span>
      <span className="cx-toast">
        <i />
        {d.toast}
      </span>
      <span className="wb-cursor cx-cursor" />
    </span>
  );
}

/** A category's icon on its soft round tile: a capsule for supplements, a bottle for skincare. */
function Tile({ kind }: { kind: 'supplement' | 'skincare' }) {
  return (
    <span className={`ss-tile ${kind}`}>
      <svg viewBox="0 0 20 20">
        {kind === 'supplement' ? (
          <>
            <rect
              x="2.5"
              y="7.25"
              width="15"
              height="5.5"
              rx="2.75"
              transform="rotate(-45 10 10)"
            />
            <path d="M7.35 7.35l5.3 5.3" />
          </>
        ) : (
          <path d="M7 8h6v8.5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 7 16.5zM8.5 3.5h3V8h-3z" />
        )}
      </svg>
    </span>
  );
}

// The tab bar's four symbols, after the app's SF Symbols.
const tabIcons = [
  'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM8 12.2l2.7 2.7L16.2 9.4',
  'M4 4h16v16H4zM4 10h16M4 15h16',
  'M3 7h18v11H3zM3 11h18M7 15h3',
  'M5 20V12M10 20V6M15 20v-9M20 20V9',
];

/** Shelfstack's Today: the day's routines, one tap each, around the ring of what's done. */
export function ShelfScreen() {
  const d = demo.shelf;
  const r = 50;
  const arc = 2 * Math.PI * r;
  return (
    <span className="wb-ui ss">
      <span className="ss-status">
        <b>{d.time}</b>
        <i className="ss-island" />
        <i className="ss-battery" />
      </span>
      <span className="ss-head">
        <i className="ss-chev left" />
        <span className="ss-date">
          {d.date} <i className="ss-chev down" />
        </span>
        <span className="ss-pill add">
          <i />
        </span>
        <span className="ss-pill">
          <svg viewBox="0 0 20 20" className="ss-flame">
            <path d="M10 1.5c1.2 3.4 5 5 5 9.6a5 5 0 0 1-10 0c0-2.4 1.2-3.7 2.4-4.8 0 1.8.9 2.8 1.8 3.1C8.4 6.6 9.2 4 10 1.5z" />
          </svg>
          <b>{d.streak}</b>
        </span>
        <span className="ss-pill me">
          <b>{d.initials}</b>
        </span>
      </span>
      <span className="ss-hello">{d.greeting}</span>
      <span className="ss-card ss-ring">
        <span className="ss-dial">
          <svg viewBox="0 0 112 112">
            <circle cx="56" cy="56" r={r} />
            <circle
              cx="56"
              cy="56"
              r={r}
              strokeDasharray={`${(arc * d.ring.done) / d.ring.of} ${arc}`}
            />
          </svg>
          <b>{d.ring.done}</b>
          <small>of {d.ring.of}</small>
        </span>
        <span className="ss-ring-copy">
          <b>{d.ring.lead}</b>
          <span>{d.ring.next}</span>
          <span className="ss-streak">
            {Array.from({ length: d.streakBar.to }, (_, k) => (
              <i key={k} className={k < d.streakBar.days ? 'on' : undefined} />
            ))}
          </span>
          <small>{d.streakBar.note}</small>
        </span>
      </span>
      <span className="ss-card ss-next">
        <span className="ss-next-top">
          <b>{d.upNext.label}</b>
          <span className="ss-badge">{d.upNext.badge}</span>
        </span>
        <span className="ss-routine">{d.upNext.name}</span>
        <span className="ss-left">{d.upNext.left}</span>
        <span className="ss-row lg">
          <Tile kind="supplement" />
          <span className="ss-text">
            <b>{d.upNext.item.name}</b>
            <small>{d.upNext.item.sub}</small>
          </span>
          <i className="ss-check" />
        </span>
      </span>
      <span className="ss-label">{d.earlier.label}</span>
      <span className="ss-card ss-group">
        <span className="ss-group-head">
          <b>{d.earlier.name}</b>
          <small>{d.earlier.meta}</small>
          <em>{d.earlier.action}</em>
        </span>
        <span className="ss-row">
          <Tile kind="skincare" />
          <span className="ss-text">
            <b>{d.earlier.item.name}</b>
            <small>{d.earlier.item.sub}</small>
          </span>
          <i className="ss-check dashed" />
        </span>
      </span>
      <span className="ss-label">{d.later.label}</span>
      <span className="ss-card ss-group">
        <span className="ss-group-head">
          <b>{d.later.name}</b>
          <small>{d.later.meta}</small>
          <i className="ss-chev right" />
        </span>
      </span>
      <span className="ss-tabs">
        {d.tabs.map((t, k) => (
          <span key={t} className={k === 0 ? 'on' : undefined}>
            <svg viewBox="0 0 24 24">
              <path d={tabIcons[k]} />
            </svg>
            {t}
          </span>
        ))}
      </span>
    </span>
  );
}

type ProjectId = (typeof projects)[number]['project'];

/** Each product's main screen and the device it sits on in its work box. */
const products = {
  crusher: { device: 'laptop', Ui: CrusherScreen },
  clinic: { device: 'monitor', Ui: ClinicScreen },
  shelf: { device: 'phone', Ui: ShelfScreen },
} as const;

/** A product's main screen in its bezel. The lift into a world starts from it. */
export function ProductScreen({ project }: { project: ProjectId }) {
  const { device, Ui } = products[project];
  return (
    <span className={device === 'phone' ? 'wb-screen phone' : 'wb-screen'}>
      <Ui />
    </span>
  );
}

/** A product's main screen on its device. */
export function WorkStage({ project }: { project: ProjectId }) {
  const { device } = products[project];
  return (
    <span className="wb-stage" aria-hidden="true">
      <span className={`wb-device ${device}`}>
        <ProductScreen project={project} />
        {device !== 'phone' && <span className="wb-base" />}
      </span>
    </span>
  );
}

/** The boxes, one per project; each one links to its project's world. */
export function WorkBoxes() {
  return (
    <div className="wb-row">
      {projects.map((p, i) => (
        <LiftLink
          key={p.slug}
          href={`/work/${p.slug}`}
          project={p.project}
          className={`wb ${p.project}`}
        >
          <WorkStage project={p.project} />
          <span className="wb-cap">
            <span className="wb-tag">
              {String(i + 1).padStart(2, '0')} · {p.tag}
            </span>
            <span className="wb-name">{p.name}</span>
            <span className="wb-go">Enter →</span>
            <span className="wb-line">{p.line}</span>
            <span className="wb-note">{demoNote}</span>
          </span>
        </LiftLink>
      ))}
    </div>
  );
}
