import type { CSSProperties } from 'react';
import { HeroStill } from '@/components/hero-stills';
import { LiftLink } from '@/components/lift';
import { demo, demoNote, projects } from '@/content/home';

// The two work boxes at the end of the home film (homepage concepts round 5, option B in D): each
// project's real main screen, rebuilt from its code with made-up data, on a device in its world.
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

/** A product's main screen on a device in its world. */
function WorkStage({ project }: { project: 'crusher' | 'clinic' }) {
  return (
    <span className="wb-stage" aria-hidden="true">
      <span className="wb-world">
        <HeroStill project={project} />
      </span>
      <span className="wb-desk" />
      <span className={`wb-device ${project === 'crusher' ? 'laptop' : 'monitor'}`}>
        <span className="wb-screen">
          {project === 'crusher' ? <CrusherScreen /> : <ClinicScreen />}
        </span>
        <span className="wb-base" />
      </span>
    </span>
  );
}

/** The two boxes; each one links to its project's world. */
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
            <span className="wb-note">{demoNote}</span>
          </span>
        </LiftLink>
      ))}
    </div>
  );
}
