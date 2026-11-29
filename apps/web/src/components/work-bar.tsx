import { ProductScreen } from '@/components/home/work-boxes';
import { LiftLink } from '@/components/lift';
import { WorkMorph } from '@/components/work-morph';
import { projects, workBar } from '@/content/home';

// The work bar (ADR 0022): the projects, always in reach at the foot of the screen. A hover or
// keyboard focus opens it on a desktop; a tap opens it as a native popover, which closes on a tap
// outside or Escape. When the film's work boxes come up, its capsule grows into them, and they
// shrink back into it when they leave (work-morph.tsx), so the work never shows twice.

/** The work bar: a pill with each project's name that opens into a card per project. */
export function WorkBar() {
  return (
    <nav aria-label={workBar.label} className="wbar">
      <div id="work-bar" popover="auto" className="wbar-tray">
        <p className="wbar-h">
          <b>{workBar.title}</b> · {projects.length} {workBar.count}
        </p>
        <ul className="wbar-cards">
          {projects.map((p) => (
            <li key={p.slug}>
              <LiftLink
                href={`/work/${p.slug}`}
                project={p.project}
                className={`wbar-card ${p.project}`}
              >
                <span className="wbar-thumb" aria-hidden="true">
                  <ProductScreen project={p.project} />
                </span>
                <span className="wbar-tag">
                  <i />
                  {p.tag}
                </span>
                <span className="wbar-name">{p.name}</span>
                <span className="wbar-line">{p.line}</span>
              </LiftLink>
            </li>
          ))}
        </ul>
      </div>
      <WorkMorph />
      <button type="button" popoverTarget="work-bar" className="wbar-pill">
        <span className="wbar-label">{workBar.label}</span>
        {projects.map((p) => (
          <span key={p.slug} className={`wbar-item ${p.project}`}>
            <i />
            {p.name}
          </span>
        ))}
        <span className="wbar-count">
          {projects.length} {workBar.count}
        </span>
        <svg viewBox="0 0 12 8" className="wbar-chev" aria-hidden="true">
          <path d="M1 7l5-5 5 5" />
        </svg>
      </button>
    </nav>
  );
}
