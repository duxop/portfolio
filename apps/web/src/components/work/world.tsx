import type { CSSProperties } from 'react';
import { ScrollFilm } from '@/components/film/scroll-film';
import { ClinicScreen, CrusherScreen, ShelfScreen } from '@/components/home/work-boxes';
import { BackLink, LiftLink } from '@/components/lift';
import { CaseVisual } from '@/components/case-visual';
import { BackgroundVideo } from '@/components/work/background-video';
import { demoNote } from '@/content/home';
import { type CaseStudy as Study, type Project, chapters, worldUi, worlds } from '@/content/site';

// A project's world (ADR 0019), one layout for both: footage plays full screen behind the page
// (a light stand-in plate until a world has its clip) and stays put while the name, the
// statement and the chapters scroll over it. The chapters are the case study: each carries its
// step's paragraph and picture, and at "Build" the product's real screen takes over while the
// footage pulls out of focus. Then the numbers, "Under the hood", and a band into the next world.
// Server-rendered; the CSS is world.css.

type Vars = CSSProperties & Record<`--${string}`, number | string>;

const CHAPTER_STARTS = [0, 0.25, 0.5, 0.75];

/** Each product's real main screen, shown at "Build". */
const screens: Record<Project, () => React.JSX.Element> = {
  crusher: CrusherScreen,
  clinic: ClinicScreen,
  shelf: ShelfScreen,
};

/** A stand-in for a picture: a plate in the world's colours, labelled with the shot it waits for. */
function Shot({ kind, shot }: { kind: string; shot: string }) {
  return (
    <span className={`wp-shot ${kind}`} aria-hidden="true">
      <span className="wp-shot-tag">
        {worldUi.standIn} · {shot}
      </span>
    </span>
  );
}

/** A project's page, below the header. */
export function World({ study, next }: { study: Study; next: Study }) {
  const w = worlds[study.project];
  const story = chapters[study.project];
  const id = study.id;
  const Screen = screens[study.project];

  const name = (
    <h1 id={`${id}-name`} className="wp-name">
      <span className="sr-only">{w.name}</span>
      <span aria-hidden="true">
        {[...w.name].map((ch, i) => (
          <span key={i} style={{ '--i': i } as Vars}>
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        ))}
      </span>
    </h1>
  );
  const hero = (
    <section aria-labelledby={`${id}-name`} className="wp-hero">
      <div className="wp-hero-in">
        {name}
        <p className="wp-meta type-label">
          <span>{study.eyebrow}</span>
          <span className="wp-status">{w.label}</span>
        </p>
        <div className="wp-hero-foot">
          <p>{w.intro}</p>
          {study.live ? (
            <a href={study.live.href} target="_blank" rel="noopener" className="wp-pill type-label">
              {study.live.label} ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <a href={`#${id}-story`} className="wp-pill type-label">
              {worldUi.toStory}
            </a>
          )}
        </div>
      </div>
      {w.video && <p className="wv-credit">{w.video.credit}</p>}
    </section>
  );
  const statement = (
    <section aria-label={worldUi.statement} className="wp-statement">
      <p>
        {w.statement.split(' ').map((word, k) => (
          <span key={k} className="wp-word" style={{ '--k': k } as Vars}>
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  );
  const storyBlock = (
    <div className="wv">
      <div className="wv-media">
        {w.video ? (
          <BackgroundVideo src={w.video.src} portrait={w.video.portrait} poster={w.video.poster} />
        ) : (
          <Shot kind={`${study.project} hero`} shot={w.shots.hero} />
        )}
      </div>
      {hero}
      {statement}
      {/* The chapters hold still while the footage plays behind them, on the same film engine as
          home: the ruler on the left, autoplay once pinned, a click to hold. They are the case
          study too: each carries its step's paragraph and picture. */}
      <span id={`${id}-story`} />
      <ScrollFilm
        labelledBy={`${id}-story-h`}
        rail={story.map((c) => c.rail)}
        starts={CHAPTER_STARTS}
        duration={28}
        skip={{ href: `#${id}-numbers`, label: worldUi.skipStory }}
        className="wf"
        firstNumber={1}
      >
        <h2 id={`${id}-story-h`} className="sr-only">
          {worldUi.story}
        </h2>
        <ol className="film-chapters">
          {story.map((c, i) => {
            const step = study.steps[i]!;
            return (
              <li
                key={c.rail}
                data-chapter={i}
                className={c.rail === 'Build' ? 'film-ch wf-ch wf-build' : 'film-ch wf-ch'}
              >
                <div className="wf-copy">
                  <p className="wf-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="type-label text-[0.75rem] text-link">{c.label}</p>
                  <h3 className="type-display text-[2.25rem] leading-[1.02] text-balance md:text-[3.25rem]">
                    {c.heading}
                  </h3>
                  <p className="wf-body">{step.body}</p>
                  {step.flow && (
                    <ol aria-label="The workflow" className="wf-flow type-label">
                      {step.flow.map((f, j) => (
                        <li key={f}>
                          {j > 0 && <span aria-hidden="true">→</span>}
                          <span className="wf-chip">{f}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
                {/* At "Build", the real product, and the footage pulls out of focus behind it.
                    Elsewhere, the case study's picture for the step, on a frosted card. */}
                {c.rail === 'Build' ? (
                  <figure
                    id={`${id}-product`}
                    className={
                      study.project === 'shelf' ? 'wf-media wf-screen phone' : 'wf-media wf-screen'
                    }
                  >
                    <span className={study.project === 'shelf' ? 'wb-screen phone' : 'wb-screen'}>
                      <Screen />
                    </span>
                    <figcaption>
                      <span className="text-link">
                        {worldUi.product} · {demoNote}
                      </span>
                      <span>{w.product}</span>
                    </figcaption>
                  </figure>
                ) : (
                  step.visual && (
                    <figure className="wf-media wf-pic">
                      <CaseVisual visual={step.visual} />
                      <figcaption>{step.caption}</figcaption>
                    </figure>
                  )
                )}
              </li>
            );
          })}
        </ol>
      </ScrollFilm>
    </div>
  );

  return (
    <>
      {storyBlock}

      <section id={`${id}-numbers`} aria-labelledby={`${id}-numbers-h`} className="wp-numbers">
        <h2 id={`${id}-numbers-h`} className="sr-only">
          {worldUi.numbers}
        </h2>
        <dl>
          {w.numbers.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>{n.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby={`${id}-hood-h`} className="wp-hood">
        <details className="group">
          <summary>
            <span aria-hidden="true" className="wp-hood-mark">
              ▸
            </span>
            <span id={`${id}-hood-h`} className="type-title text-[1.5rem]">
              {worldUi.hood}
            </span>
            <span className="type-label text-[0.6875rem] text-muted">{worldUi.hoodFor}</span>
          </summary>
          <ul>
            {study.underTheHood.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </details>
      </section>

      <nav aria-label="More work" className="wp-more">
        <LiftLink
          href={`/work/${next.slug}`}
          project={next.project}
          className={`wp-next ${next.project}`}
        >
          {worlds[next.project].video ? (
            // Below the fold: a plain image so it loads lazily, at the clip's full resolution.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={worlds[next.project].video!.still}
              alt=""
              loading="lazy"
              decoding="async"
              className="wp-shot wp-still"
            />
          ) : (
            <Shot kind={`${next.project} hero`} shot={worlds[next.project].shots.hero} />
          )}
          <span className="wp-next-tag">{worldUi.next}</span>
          <span className="wp-next-name">
            <span>{worlds[next.project].name}</span>
          </span>
        </LiftLink>
        <div className="wp-back">
          <BackLink className="type-label text-sm text-muted hover:text-foreground">
            {worldUi.back}
          </BackLink>
        </div>
      </nav>
    </>
  );
}
