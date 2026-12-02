import { WorkStage } from '@/components/home/work-boxes';
import { WorkPick } from '@/components/home/work-pick';
import { LiftLink } from '@/components/lift';
import { demoNote, homeFilm, projects } from '@/content/home';

// The film's last screen (ADR 0031): the projects' names on the left, and the picked one's real
// screen, large, on the right. A name is a button that picks its project; in the film each name also
// has a step of the scroll (work-pick.tsx). The picked project's link goes into its world, and so
// does its screen, for the pointer.

/** The work index: a name per project, and the screen of the one picked. `steps` are the film
 * progress at which each project's step of the scroll begins. */
export function WorkIndex({ steps }: { steps?: number[] }) {
  const { label, hint, enter } = homeFilm.work;
  return (
    <div className="wi">
      <div className="wi-head">
        <h2 className="wi-h">{label}</h2>
        <p className="wi-hint">{hint}</p>
      </div>
      <ol className="wi-names">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className={`wi-item ${p.project}`}
            data-project={p.project}
            data-pick={i === 0 ? '' : undefined}
            data-at={steps?.[i]}
          >
            <button type="button" className="wi-name" aria-pressed={i === 0}>
              <span className="wi-tag">
                {String(i + 1).padStart(2, '0')} · {p.tag}
              </span>
              <span className="wi-nm">{p.name}</span>
            </button>
            <div className="wi-more">
              <div className="wi-in">
                <p className="wi-line">{p.line}</p>
                <LiftLink href={`/work/${p.slug}`} project={p.project} className="wi-enter">
                  {enter} {p.name} <span aria-hidden="true">→</span>
                </LiftLink>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="wi-shots" aria-hidden="true">
        {projects.map((p, i) => (
          <div
            key={p.slug}
            className={`wi-shot ${p.project}`}
            data-project={p.project}
            data-pick={i === 0 ? '' : undefined}
          >
            <LiftLink href={`/work/${p.slug}`} project={p.project} className="wi-go" tabIndex={-1}>
              <WorkStage project={p.project} />
            </LiftLink>
          </div>
        ))}
        <span className="wi-note">{demoNote}</span>
      </div>
      <WorkPick />
    </div>
  );
}
